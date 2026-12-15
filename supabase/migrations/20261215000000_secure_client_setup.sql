-- Secure the client setup flow.
--
-- Problem in the original schema: four policies used USING (true) / WITH CHECK (true).
-- Anyone holding the public (anon) key could list every invitation (client emails and
-- setup tokens) and create or overwrite any client's profile and onboarding record.
--
-- Fix: anonymous clients get no direct table access. They call the SECURITY DEFINER
-- functions below, and every function checks the setup token itself. Providers keep
-- the owner-scoped policies from the first migration.

-- 1. Close the open policies --------------------------------------------------------
DROP POLICY IF EXISTS "Allow access by invitation token" ON public.client_invitations;
DROP POLICY IF EXISTS "Allow client profile creation during setup" ON public.client_profiles;
DROP POLICY IF EXISTS "Allow client profile updates during setup" ON public.client_profiles;
DROP POLICY IF EXISTS "Allow onboarding updates during setup" ON public.client_onboarding;

-- Providers may only create invitations in their own name.
DROP POLICY IF EXISTS "Providers can manage their own invitations" ON public.client_invitations;
CREATE POLICY "Providers can manage their own invitations"
  ON public.client_invitations
  FOR ALL
  TO authenticated
  USING (auth.uid() = provider_id)
  WITH CHECK (auth.uid() = provider_id);

-- 2. One profile and one onboarding record per invitation ---------------------------
-- The old client code upserted without a conflict target, which could insert duplicates.
-- Keep the newest row for each invitation, then enforce uniqueness.
DELETE FROM public.client_profiles a
  USING public.client_profiles b
  WHERE a.invitation_id = b.invitation_id
    AND (a.updated_at, a.id) < (b.updated_at, b.id);

DELETE FROM public.client_onboarding a
  USING public.client_onboarding b
  WHERE a.invitation_id = b.invitation_id
    AND (a.updated_at, a.id) < (b.updated_at, b.id);

ALTER TABLE public.client_profiles
  ADD CONSTRAINT client_profiles_invitation_id_key UNIQUE (invitation_id);
ALTER TABLE public.client_onboarding
  ADD CONSTRAINT client_onboarding_invitation_id_key UNIQUE (invitation_id);

-- 3. Token check (internal) ---------------------------------------------------------
-- Returns the invitation id for a live token: not expired and not yet completed.
CREATE OR REPLACE FUNCTION public.setup_invitation_id(p_token text)
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT i.id
  FROM public.client_invitations i
  WHERE i.invitation_token = p_token
    AND i.expires_at > now()
    AND i.status IN ('pending', 'in_progress');
$$;

REVOKE ALL ON FUNCTION public.setup_invitation_id(text) FROM PUBLIC, anon, authenticated;

-- 4. Step 1: open the setup link ----------------------------------------------------
-- Returns only what the welcome screen shows. Never the provider id or other invitations.
CREATE OR REPLACE FUNCTION public.start_client_setup(p_token text)
RETURNS TABLE (client_email text, client_company_name text, expires_at timestamptz, status text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
#variable_conflict use_column
BEGIN
  UPDATE public.client_invitations i
     SET status = 'in_progress', updated_at = now()
   WHERE i.invitation_token = p_token
     AND i.status = 'pending'
     AND i.expires_at > now();

  RETURN QUERY
    SELECT i.client_email, i.client_company_name, i.expires_at, i.status
    FROM public.client_invitations i
    WHERE i.invitation_token = p_token;
END;
$$;

-- 5. Step 2: company details --------------------------------------------------------
CREATE OR REPLACE FUNCTION public.save_company_details(
  p_token text,
  p_company_name text,
  p_contact_name text,
  p_contact_email text,
  p_contact_phone text DEFAULT NULL,
  p_company_address text DEFAULT NULL,
  p_industry text DEFAULT NULL,
  p_company_size text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id uuid := public.setup_invitation_id(p_token);
BEGIN
  IF v_id IS NULL THEN
    RAISE EXCEPTION 'This setup link is invalid or has expired.' USING ERRCODE = 'P0001';
  END IF;

  IF coalesce(btrim(p_company_name), '') = '' OR coalesce(btrim(p_contact_name), '') = ''
     OR coalesce(btrim(p_contact_email), '') = '' THEN
    RAISE EXCEPTION 'Company name, contact name and contact email are required.' USING ERRCODE = '22023';
  END IF;

  IF length(p_company_name) > 200 OR length(p_contact_name) > 200 OR length(p_contact_email) > 320
     OR length(coalesce(p_contact_phone, '')) > 50 OR length(coalesce(p_company_address, '')) > 1000
     OR length(coalesce(p_industry, '')) > 100 OR length(coalesce(p_company_size, '')) > 50 THEN
    RAISE EXCEPTION 'One of the fields is too long.' USING ERRCODE = '22001';
  END IF;

  INSERT INTO public.client_profiles AS p (
    invitation_id, company_name, contact_name, contact_email,
    contact_phone, company_address, industry, company_size
  ) VALUES (
    v_id, btrim(p_company_name), btrim(p_contact_name), btrim(p_contact_email),
    p_contact_phone, p_company_address, p_industry, p_company_size
  )
  ON CONFLICT (invitation_id) DO UPDATE SET
    company_name = EXCLUDED.company_name,
    contact_name = EXCLUDED.contact_name,
    contact_email = EXCLUDED.contact_email,
    contact_phone = EXCLUDED.contact_phone,
    company_address = EXCLUDED.company_address,
    industry = EXCLUDED.industry,
    company_size = EXCLUDED.company_size,
    updated_at = now();

  INSERT INTO public.client_onboarding AS o (invitation_id, current_step, completed_steps, company_details_completed)
  VALUES (v_id, 2, ARRAY[1], true)
  ON CONFLICT (invitation_id) DO UPDATE SET
    current_step = GREATEST(o.current_step, 2),
    completed_steps = ARRAY(SELECT DISTINCT unnest(o.completed_steps || ARRAY[1]) ORDER BY 1),
    company_details_completed = true,
    updated_at = now();
END;
$$;

-- 6. Step 3: portal branding --------------------------------------------------------
CREATE OR REPLACE FUNCTION public.save_portal_customization(
  p_token text,
  p_brand_color text,
  p_logo_url text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id uuid := public.setup_invitation_id(p_token);
BEGIN
  IF v_id IS NULL THEN
    RAISE EXCEPTION 'This setup link is invalid or has expired.' USING ERRCODE = 'P0001';
  END IF;

  IF p_brand_color !~ '^#[0-9A-Fa-f]{6}$' THEN
    RAISE EXCEPTION 'Brand color must be a hex color like #3B82F6.' USING ERRCODE = '22023';
  END IF;

  -- Logos arrive as data URLs from the browser. ~2 MB image => ~2.8M characters.
  IF p_logo_url IS NOT NULL AND p_logo_url <> '' AND (
       length(p_logo_url) > 2800000
       OR p_logo_url !~ '^(data:image/(png|jpe?g|gif|webp|svg\+xml);base64,|https://)'
     ) THEN
    RAISE EXCEPTION 'Logo must be a PNG, JPG, GIF, WebP or SVG image up to 2 MB.' USING ERRCODE = '22023';
  END IF;

  UPDATE public.client_profiles
     SET brand_color = p_brand_color,
         logo_url = nullif(p_logo_url, ''),
         updated_at = now()
   WHERE invitation_id = v_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Please complete your company details first.' USING ERRCODE = 'P0002';
  END IF;

  UPDATE public.client_onboarding o
     SET current_step = GREATEST(o.current_step, 3),
         completed_steps = ARRAY(SELECT DISTINCT unnest(o.completed_steps || ARRAY[1, 2]) ORDER BY 1),
         customization_completed = true,
         updated_at = now()
   WHERE o.invitation_id = v_id;
END;
$$;

-- 7. Steps 4 and 5: agreements and initial setup ------------------------------------
-- p_step 4 = agreements accepted, p_step 5 = initial setup done.
CREATE OR REPLACE FUNCTION public.complete_setup_step(p_token text, p_step integer)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id uuid := public.setup_invitation_id(p_token);
BEGIN
  IF v_id IS NULL THEN
    RAISE EXCEPTION 'This setup link is invalid or has expired.' USING ERRCODE = 'P0001';
  END IF;

  IF p_step NOT IN (4, 5) THEN
    RAISE EXCEPTION 'Unknown setup step %.', p_step USING ERRCODE = '22023';
  END IF;

  UPDATE public.client_onboarding o
     SET current_step = GREATEST(o.current_step, p_step),
         completed_steps = ARRAY(
           SELECT DISTINCT unnest(o.completed_steps || ARRAY(SELECT generate_series(1, p_step - 1))) ORDER BY 1
         ),
         agreement_accepted = o.agreement_accepted OR p_step = 4,
         initial_setup_completed = o.initial_setup_completed OR p_step = 5,
         updated_at = now()
   WHERE o.invitation_id = v_id
     AND o.company_details_completed
     AND (p_step = 4 OR o.agreement_accepted);

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Please complete the earlier setup steps first.' USING ERRCODE = 'P0002';
  END IF;
END;
$$;

-- 8. Step 6: finish -----------------------------------------------------------------
-- Marks the invitation completed and returns the summary the completion screen shows.
-- Safe to call twice: a completed, unexpired invitation returns the same summary.
CREATE OR REPLACE FUNCTION public.finish_client_setup(p_token text)
RETURNS TABLE (company_name text, industry text, contact_name text, contact_email text, brand_color text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
#variable_conflict use_column
DECLARE
  v_id uuid;
BEGIN
  SELECT i.id INTO v_id
  FROM public.client_invitations i
  JOIN public.client_onboarding o ON o.invitation_id = i.id
  WHERE i.invitation_token = p_token
    AND i.expires_at > now()
    AND i.status IN ('in_progress', 'completed')
    AND o.initial_setup_completed;

  IF v_id IS NULL THEN
    RAISE EXCEPTION 'Please complete the earlier setup steps first.' USING ERRCODE = 'P0002';
  END IF;

  UPDATE public.client_invitations SET status = 'completed', updated_at = now()
   WHERE id = v_id AND status <> 'completed';

  UPDATE public.client_onboarding o
     SET current_step = 6,
         completed_steps = ARRAY[1, 2, 3, 4, 5],
         completion_date = coalesce(o.completion_date, now()),
         updated_at = now()
   WHERE o.invitation_id = v_id;

  RETURN QUERY
    SELECT p.company_name, p.industry, p.contact_name, p.contact_email, p.brand_color
    FROM public.client_profiles p
    WHERE p.invitation_id = v_id;
END;
$$;

-- 9. Who may call what --------------------------------------------------------------
REVOKE ALL ON FUNCTION public.start_client_setup(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.save_company_details(text, text, text, text, text, text, text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.save_portal_customization(text, text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.complete_setup_step(text, integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.finish_client_setup(text) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.start_client_setup(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_company_details(text, text, text, text, text, text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_portal_customization(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_setup_step(text, integer) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.finish_client_setup(text) TO anon, authenticated;
