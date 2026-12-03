-- ============================================================================
-- Migration: 20261203000000_create_page_visits.sql
-- Description: Website visit analytics table for Vuqentra admin workspace
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.page_visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    path VARCHAR(255) NOT NULL,
    ip_address VARCHAR(64) NOT NULL,
    country VARCHAR(80) NULL,
    region VARCHAR(80) NULL,
    city VARCHAR(120) NULL,
    referrer VARCHAR(512) NULL,
    user_agent VARCHAR(512) NULL,
    device_type VARCHAR(24) NOT NULL DEFAULT 'desktop',
    browser VARCHAR(60) NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    CONSTRAINT check_visit_path_not_blank CHECK (length(trim(path)) > 0),
    CONSTRAINT check_visit_ip_not_blank CHECK (length(trim(ip_address)) > 0),
    CONSTRAINT check_visit_device_type CHECK (device_type IN ('desktop', 'mobile', 'tablet'))
);

COMMENT ON TABLE public.page_visits IS 'Server-recorded page visits and IP telemetry displayed in the Vuqentra admin analytics tab';

CREATE INDEX IF NOT EXISTS idx_page_visits_created_at
    ON public.page_visits (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_page_visits_ip_created
    ON public.page_visits (ip_address, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_page_visits_path
    ON public.page_visits (path);

-- ============================================================================
-- Security: Enable Row Level Security (RLS)
-- ============================================================================
ALTER TABLE public.page_visits ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.page_visits FROM PUBLIC;
REVOKE ALL ON public.page_visits FROM anon;

CREATE POLICY "Deny anonymous reads on page_visits"
    ON public.page_visits
    FOR SELECT
    TO anon
    USING (false);

CREATE POLICY "Deny anonymous inserts on page_visits"
    ON public.page_visits
    FOR INSERT
    TO anon
    WITH CHECK (false);

CREATE POLICY "Deny anonymous updates on page_visits"
    ON public.page_visits
    FOR UPDATE
    TO anon
    USING (false);

CREATE POLICY "Deny anonymous deletes on page_visits"
    ON public.page_visits
    FOR DELETE
    TO anon
    USING (false);

GRANT ALL ON public.page_visits TO service_role;
