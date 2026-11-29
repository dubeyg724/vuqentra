-- ============================================================================
-- Migration: 20261118000000_create_project_inquiries.sql
-- Description: Project inquiries table for Vuqentra website with RLS
-- ============================================================================

-- Ensure pgcrypto or uuid-ossp extension exists for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create project_inquiries table
CREATE TABLE IF NOT EXISTS public.project_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(120) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(255) NULL,
    service_type VARCHAR(100) NOT NULL,
    budget VARCHAR(60) NULL,
    project_details TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    -- Status validity check for future admin dashboard management
    CONSTRAINT check_inquiry_status CHECK (
        status IN ('new', 'contacted', 'in_progress', 'closed')
    ),

    -- Ensure required text fields are not empty strings
    CONSTRAINT check_full_name_not_blank CHECK (length(trim(full_name)) > 0),
    CONSTRAINT check_phone_not_blank CHECK (length(trim(phone)) > 0),
    CONSTRAINT check_service_type_not_blank CHECK (length(trim(service_type)) > 0),
    CONSTRAINT check_project_details_not_blank CHECK (length(trim(project_details)) > 0)
);

-- Comments for documentation & Supabase Studio schema viewer
COMMENT ON TABLE public.project_inquiries IS 'Lead inquiries and client project briefs submitted via the Vuqentra website';
COMMENT ON COLUMN public.project_inquiries.id IS 'Unique UUID identifier for the inquiry';
COMMENT ON COLUMN public.project_inquiries.full_name IS 'Full legal or business contact name';
COMMENT ON COLUMN public.project_inquiries.phone IS 'Primary phone or WhatsApp contact number';
COMMENT ON COLUMN public.project_inquiries.email IS 'Optional direct email address';
COMMENT ON COLUMN public.project_inquiries.service_type IS 'Selected core engineering capability or software solution';
COMMENT ON COLUMN public.project_inquiries.budget IS 'Optional estimated budget bracket';
COMMENT ON COLUMN public.project_inquiries.project_details IS 'Detailed user brief, goals, and technical requirements';
COMMENT ON COLUMN public.project_inquiries.status IS 'Pipeline triage status (new, contacted, in_progress, closed)';
COMMENT ON COLUMN public.project_inquiries.created_at IS 'UTC timestamp when the inquiry was first recorded';

-- Efficient query indexes for filtering and sorting
CREATE INDEX IF NOT EXISTS idx_project_inquiries_created_at
    ON public.project_inquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_project_inquiries_status
    ON public.project_inquiries (status);

-- ============================================================================
-- Security: Enable Row Level Security (RLS)
-- ============================================================================
ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;

-- Revoke all default access from anonymous and public roles
REVOKE ALL ON public.project_inquiries FROM PUBLIC;
REVOKE ALL ON public.project_inquiries FROM anon;

-- Explicitly deny SELECT, UPDATE, DELETE for public and anonymous users
-- Anonymous visitors must NEVER be able to read or tamper with inquiry records
CREATE POLICY "Deny anonymous reads on project_inquiries"
    ON public.project_inquiries
    FOR SELECT
    TO anon
    USING (false);

CREATE POLICY "Deny anonymous updates on project_inquiries"
    ON public.project_inquiries
    FOR UPDATE
    TO anon
    USING (false);

CREATE POLICY "Deny anonymous deletes on project_inquiries"
    ON public.project_inquiries
    FOR DELETE
    TO anon
    USING (false);

-- Grant full operational privileges to authenticated service role
-- Server-side Next.js route handlers will access this table via the SUPABASE_SERVICE_ROLE_KEY
GRANT ALL ON public.project_inquiries TO service_role;
