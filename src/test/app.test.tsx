import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { AppRoutes } from "@/App";
import ClientSetupFlow from "@/components/client/ClientSetupFlow";

const renderAt = (path: string) =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>,
  );

describe("public pages", () => {
  it("shows the landing page headline", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { name: /Compliance-Heavy Client Work/ })).toBeInTheDocument();
  });

  it("loads the demo workspace and filters the audit log", async () => {
    renderAt("/demo");
    expect(await screen.findByText("EnterprisePro Demo Workspace")).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Compliance Audit" }));
    const search = await screen.findByPlaceholderText("Search users, actions, or resources...");
    fireEvent.change(search, { target: { value: "invoice" } });
    expect(screen.getByText("INV-2024-003")).toBeInTheDocument();
    expect(screen.queryByText("Quality Manual v2.3")).not.toBeInTheDocument();
  });

  it("sends signed-out visitors from the dashboard to sign-in", async () => {
    renderAt("/dashboard");
    expect(await screen.findByText(/running without a backend/)).toBeInTheDocument();
  });

  it("redirects the old /login route to /auth", async () => {
    renderAt("/login");
    expect(await screen.findByRole("tab", { name: "Sign In" })).toBeInTheDocument();
  });
});

describe("client setup", () => {
  const renderSetup = () =>
    render(
      <MemoryRouter initialEntries={["/client-setup/tok-123"]}>
        <Routes>
          <Route path="/client-setup/:token" element={<ClientSetupFlow />} />
        </Routes>
      </MemoryRouter>,
    );

  it("explains when the backend isn't configured", async () => {
    renderSetup();
    expect(await screen.findByText(/no backend configured/)).toBeInTheDocument();
  });
});

describe("setup components call the secure functions", () => {
  it("no setup component queries tables directly", async () => {
    const files = import.meta.glob("../components/client/*.tsx", { query: "?raw", import: "default", eager: true });
    const offenders = Object.entries(files)
      .filter(([, src]) => /supabase\s*\.\s*from\(/.test(src as string))
      .map(([name]) => name);
    expect(offenders).toEqual([]);
  });

  it("every RPC the client calls exists in a migration", async () => {
    const files = import.meta.glob("../components/client/*.tsx", { query: "?raw", import: "default", eager: true });
    const migrations = import.meta.glob("../../supabase/migrations/*.sql", { query: "?raw", import: "default", eager: true });
    const sql = Object.values(migrations).join("\n");
    const called = new Set<string>();
    for (const src of Object.values(files)) {
      for (const m of (src as string).matchAll(/rpc\("([a-z_]+)"/g)) called.add(m[1]);
    }
    expect(called.size).toBeGreaterThanOrEqual(5);
    for (const fn of called) expect(sql).toMatch(new RegExp(`FUNCTION public\\.${fn}\\(`));
  });
});
