-- Original schema from the Lovable prototype (July 2025).
-- NOTE: several policies below allow anonymous access with USING (true).
-- They are dropped and replaced by 20261215000000_secure_client_setup.sql.
-- Always apply both migrations, in order.

-- Create client_invitations table to track setup links
CREATE TABLE public.client_invitations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  provider_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  client_email TEXT NOT NULL,
  client_company_name TEXT,
  invitation_token TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'expired')),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create client_profiles table for client-specific data
CREATE TABLE public.client_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id UUID REFERENCES public.client_invitations(id) ON DELETE CASCADE NOT NULL,
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  company_address TEXT,
  industry TEXT,
  company_size TEXT,
  logo_url TEXT,
  brand_color TEXT DEFAULT '#3B82F6',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create client_onboarding table to track setup progress
CREATE TABLE public.client_onboarding (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id UUID REFERENCES public.client_invitations(id) ON DELETE CASCADE NOT NULL,
  current_step INTEGER DEFAULT 1,
  completed_steps INTEGER[] DEFAULT '{}',
  company_details_completed BOOLEAN DEFAULT false,
  customization_completed BOOLEAN DEFAULT false,
  agreement_accepted BOOLEAN DEFAULT false,
  initial_setup_completed BOOLEAN DEFAULT false,
  completion_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create provider_standards table for customizable next steps
CREATE TABLE public.provider_standards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  provider_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  industry TEXT,
  onboarding_steps JSONB DEFAULT '[]',
  next_step_templates JSONB DEFAULT '[]',
  compliance_requirements JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add Row Level Security (RLS) policies
ALTER TABLE public.client_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_onboarding ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provider_standards ENABLE ROW LEVEL SECURITY;

-- RLS policies for client_invitations
CREATE POLICY "Providers can manage their own invitations"
  ON public.client_invitations
  FOR ALL
  USING (auth.uid() = provider_id);

CREATE POLICY "Allow access by invitation token"
  ON public.client_invitations
  FOR SELECT
  USING (true);

-- RLS policies for client_profiles
CREATE POLICY "Providers can view client profiles for their invitations"
  ON public.client_profiles
  FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.client_invitations
    WHERE id = invitation_id AND provider_id = auth.uid()
  ));

CREATE POLICY "Allow client profile creation during setup"
  ON public.client_profiles
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow client profile updates during setup"
  ON public.client_profiles
  FOR UPDATE
  USING (true);

-- RLS policies for client_onboarding
CREATE POLICY "Providers can view onboarding progress for their invitations"
  ON public.client_onboarding
  FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.client_invitations
    WHERE id = invitation_id AND provider_id = auth.uid()
  ));

CREATE POLICY "Allow onboarding updates during setup"
  ON public.client_onboarding
  FOR ALL
  USING (true);

-- RLS policies for provider_standards
CREATE POLICY "Providers can manage their own standards"
  ON public.provider_standards
  FOR ALL
  USING (auth.uid() = provider_id);

-- Create indexes for performance
CREATE INDEX idx_client_invitations_token ON public.client_invitations(invitation_token);
CREATE INDEX idx_client_invitations_provider ON public.client_invitations(provider_id);
CREATE INDEX idx_client_profiles_invitation ON public.client_profiles(invitation_id);
CREATE INDEX idx_client_onboarding_invitation ON public.client_onboarding(invitation_id);
CREATE INDEX idx_provider_standards_provider ON public.provider_standards(provider_id);
