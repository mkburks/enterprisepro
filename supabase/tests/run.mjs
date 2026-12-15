// Database tests for the row-level security and setup functions.
// Runs both migrations on PGlite (real Postgres compiled to WASM) with a minimal
// stand-in for Supabase's auth schema and roles. Run: npm run test:db
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { PGlite } from "@electric-sql/pglite";

const here = dirname(fileURLToPath(import.meta.url));
const migrationsDir = join(here, "..", "migrations");
const migrations = readdirSync(migrationsDir).filter((f) => f.endsWith(".sql")).sort();

const PROVIDER_A = "aaaaaaaa-0000-4000-8000-000000000001";
const PROVIDER_B = "bbbbbbbb-0000-4000-8000-000000000002";

// What Supabase provides before any project migration runs.
const SUPABASE_STUB = `
  CREATE ROLE anon NOLOGIN;
  CREATE ROLE authenticated NOLOGIN;
  CREATE SCHEMA auth;
  CREATE TABLE auth.users (id uuid PRIMARY KEY);
  CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS
    $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  GRANT USAGE ON SCHEMA auth TO anon, authenticated;
  GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated;
  GRANT USAGE ON SCHEMA public TO anon, authenticated;
  ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated;
  INSERT INTO auth.users VALUES ('${PROVIDER_A}'), ('${PROVIDER_B}');
`;

async function freshDb({ upTo = migrations.length } = {}) {
  const db = new PGlite();
  await db.exec(SUPABASE_STUB);
  for (const file of migrations.slice(0, upTo)) {
    await db.exec(readFileSync(join(migrationsDir, file), "utf8"));
  }
  return db;
}

async function applyRemaining(db, from) {
  for (const file of migrations.slice(from)) {
    await db.exec(readFileSync(join(migrationsDir, file), "utf8"));
  }
}

// Run fn as a Supabase role, optionally signed in as a user id.
async function as(db, role, userId, fn) {
  return db.transaction(async (tx) => {
    await tx.exec(`SET LOCAL ROLE ${role}`);
    await tx.query(`SELECT set_config('request.jwt.claim.sub', $1, true)`, [userId ?? ""]);
    return fn(tx);
  });
}

const anon = (db, fn) => as(db, "anon", null, fn);
const provider = (db, id, fn) => as(db, "authenticated", id, fn);

async function invite(db, providerId, token, { days = 7, email = "client@example.com" } = {}) {
  await provider(db, providerId, (tx) =>
    tx.query(
      `INSERT INTO client_invitations (provider_id, client_email, client_company_name, invitation_token, expires_at)
       VALUES ($1, $2, 'Client Co', $3, now() + make_interval(days => $4))`,
      [providerId, email, token, days],
    ),
  );
}

const rpc = (tx, sql, params) => tx.query(sql, params);

async function completeDetails(db, token) {
  await anon(db, (tx) =>
    rpc(tx, `SELECT save_company_details($1, 'Client Co', 'Pat Lee', 'pat@example.com')`, [token]),
  );
}

test("anonymous visitors cannot read or write the tables directly", async () => {
  const db = await freshDb();
  await invite(db, PROVIDER_A, "tok-a");
  await invite(db, PROVIDER_B, "tok-b");

  const rows = await anon(db, (tx) => tx.query("SELECT * FROM client_invitations"));
  assert.equal(rows.rows.length, 0, "anon must not list invitations");

  await assert.rejects(
    anon(db, (tx) =>
      tx.query(
        `INSERT INTO client_profiles (invitation_id, company_name, contact_name, contact_email)
         SELECT gen_random_uuid(), 'x', 'x', 'x'`,
      ),
    ),
    /row-level security/,
  );

  const profiles = await anon(db, (tx) => tx.query("SELECT * FROM client_onboarding"));
  assert.equal(profiles.rows.length, 0);
});

test("the original policies leaked every invitation (regression guard)", async () => {
  const db = await freshDb({ upTo: 1 });
  await invite(db, PROVIDER_A, "tok-a");
  const rows = await anon(db, (tx) => tx.query("SELECT invitation_token FROM client_invitations"));
  assert.equal(rows.rows.length, 1, "first migration alone exposes invitations to anon");
});

test("providers only see their own invitations and cannot invite as someone else", async () => {
  const db = await freshDb();
  await invite(db, PROVIDER_A, "tok-a");
  await invite(db, PROVIDER_B, "tok-b");

  const mine = await provider(db, PROVIDER_A, (tx) => tx.query("SELECT invitation_token FROM client_invitations"));
  assert.deepEqual(mine.rows.map((r) => r.invitation_token), ["tok-a"]);

  await assert.rejects(
    provider(db, PROVIDER_B, (tx) =>
      tx.query(
        `INSERT INTO client_invitations (provider_id, client_email, invitation_token, expires_at)
         VALUES ($1, 'x@example.com', 'tok-forged', now() + interval '1 day')`,
        [PROVIDER_A],
      ),
    ),
    /row-level security/,
  );
});

test("full client setup flow works through the token-checked functions", async () => {
  const db = await freshDb();
  await invite(db, PROVIDER_A, "tok-a");

  const start = await anon(db, (tx) => rpc(tx, "SELECT * FROM start_client_setup($1)", ["tok-a"]));
  assert.equal(start.rows.length, 1);
  assert.equal(start.rows[0].status, "in_progress");
  assert.equal(start.rows[0].client_email, "client@example.com");
  assert.ok(!("provider_id" in start.rows[0]), "provider id is not exposed");

  await completeDetails(db, "tok-a");
  await completeDetails(db, "tok-a"); // saving twice updates, never duplicates

  await assert.rejects(
    anon(db, (tx) => rpc(tx, "SELECT save_portal_customization($1, 'red')", ["tok-a"])),
    /hex color/,
  );
  await assert.rejects(
    anon(db, (tx) => rpc(tx, "SELECT save_portal_customization($1, '#10b981', 'javascript:alert(1)')", ["tok-a"])),
    /Logo must be/,
  );
  await anon(db, (tx) => rpc(tx, "SELECT save_portal_customization($1, '#10b981')", ["tok-a"]));

  await assert.rejects(
    anon(db, (tx) => rpc(tx, "SELECT complete_setup_step($1, 5)", ["tok-a"])),
    /earlier setup steps/,
    "initial setup cannot be completed before agreements",
  );
  await anon(db, (tx) => rpc(tx, "SELECT complete_setup_step($1, 4)", ["tok-a"]));
  await anon(db, (tx) => rpc(tx, "SELECT complete_setup_step($1, 5)", ["tok-a"]));

  const done = await anon(db, (tx) => rpc(tx, "SELECT * FROM finish_client_setup($1)", ["tok-a"]));
  assert.deepEqual(done.rows[0], {
    company_name: "Client Co",
    industry: null,
    contact_name: "Pat Lee",
    contact_email: "pat@example.com",
    brand_color: "#10b981",
  });

  // Finishing again (e.g. a page refresh) returns the same summary.
  const again = await anon(db, (tx) => rpc(tx, "SELECT * FROM finish_client_setup($1)", ["tok-a"]));
  assert.equal(again.rows.length, 1);

  // The provider sees exactly one profile and a completed onboarding record.
  const view = await provider(db, PROVIDER_A, async (tx) => ({
    profiles: (await tx.query("SELECT company_name FROM client_profiles")).rows,
    onboarding: (await tx.query("SELECT current_step, completed_steps, completion_date FROM client_onboarding")).rows,
    invitation: (await tx.query("SELECT status FROM client_invitations")).rows,
  }));
  assert.equal(view.profiles.length, 1);
  assert.equal(view.onboarding[0].current_step, 6);
  assert.deepEqual(view.onboarding[0].completed_steps, [1, 2, 3, 4, 5]);
  assert.ok(view.onboarding[0].completion_date);
  assert.equal(view.invitation[0].status, "completed");

  // Another provider sees nothing.
  const other = await provider(db, PROVIDER_B, (tx) => tx.query("SELECT * FROM client_profiles"));
  assert.equal(other.rows.length, 0);

  // A completed link can no longer change the profile.
  await assert.rejects(completeDetails(db, "tok-a"), /invalid or has expired/);
});

test("bad, expired and missing tokens are refused", async () => {
  const db = await freshDb();
  await invite(db, PROVIDER_A, "tok-old", { days: -1 });

  const bogus = await anon(db, (tx) => rpc(tx, "SELECT * FROM start_client_setup($1)", ["nope"]));
  assert.equal(bogus.rows.length, 0);

  const old = await anon(db, (tx) => rpc(tx, "SELECT * FROM start_client_setup($1)", ["tok-old"]));
  assert.equal(old.rows[0].status, "pending", "expired links are not moved to in_progress");

  await assert.rejects(completeDetails(db, "tok-old"), /invalid or has expired/);
  await assert.rejects(completeDetails(db, "nope"), /invalid or has expired/);
  await assert.rejects(
    anon(db, (tx) => rpc(tx, "SELECT * FROM finish_client_setup($1)", ["tok-old"])),
    /earlier setup steps/,
  );
});

test("required fields and length limits are enforced", async () => {
  const db = await freshDb();
  await invite(db, PROVIDER_A, "tok-a");
  await assert.rejects(
    anon(db, (tx) => rpc(tx, "SELECT save_company_details($1, '  ', 'Pat', 'pat@example.com')", ["tok-a"])),
    /required/,
  );
  await assert.rejects(
    anon(db, (tx) =>
      rpc(tx, "SELECT save_company_details($1, repeat('x', 201), 'Pat', 'pat@example.com')", ["tok-a"]),
    ),
    /too long/,
  );
});

test("the internal token helper is not callable from the browser", async () => {
  const db = await freshDb();
  await assert.rejects(
    anon(db, (tx) => tx.query("SELECT setup_invitation_id('x')")),
    /permission denied/,
  );
});

test("the security migration de-duplicates rows left by the old client code", async () => {
  const db = await freshDb({ upTo: 1 });
  await invite(db, PROVIDER_A, "tok-a");
  const { rows } = await db.query("SELECT id FROM client_invitations");
  const id = rows[0].id;
  await db.query(
    `INSERT INTO client_profiles (invitation_id, company_name, contact_name, contact_email, updated_at)
     VALUES ($1, 'Old', 'A', 'a@example.com', now() - interval '1 hour'),
            ($1, 'New', 'A', 'a@example.com', now())`,
    [id],
  );
  await applyRemaining(db, 1);
  const left = await db.query("SELECT company_name FROM client_profiles");
  assert.deepEqual(left.rows, [{ company_name: "New" }]);
});
