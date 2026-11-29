-- ============================================================================
-- Migration: 20261129000000_create_admin_users.sql
-- Description: Admin users table for Vuqentra inquiry inbox authentication
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(80) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'admin',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    CONSTRAINT check_admin_username_not_blank CHECK (length(trim(username)) >= 3),
    CONSTRAINT check_admin_password_hash_not_blank CHECK (length(trim(password_hash)) > 0),
    CONSTRAINT check_admin_role CHECK (role IN ('admin', 'super_admin'))
);

COMMENT ON TABLE public.admin_users IS 'Server-managed admin accounts for the Vuqentra inquiry inbox';
COMMENT ON COLUMN public.admin_users.username IS 'Unique case-sensitive login identifier';
COMMENT ON COLUMN public.admin_users.password_hash IS 'Salted scrypt password hash (scrypt$N$r$p$saltHex$hashHex)';
COMMENT ON COLUMN public.admin_users.role IS 'Admin role (admin or super_admin)';
COMMENT ON COLUMN public.admin_users.is_active IS 'Whether this admin account is permitted to sign in';

CREATE INDEX IF NOT EXISTS idx_admin_users_username
    ON public.admin_users (username);

-- ============================================================================
-- Security: Enable Row Level Security (RLS)
-- ============================================================================
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.admin_users FROM PUBLIC;
REVOKE ALL ON public.admin_users FROM anon;
REVOKE ALL ON public.admin_users FROM authenticated;

CREATE POLICY "Deny anonymous reads on admin_users"
    ON public.admin_users
    FOR SELECT
    TO anon
    USING (false);

CREATE POLICY "Deny anonymous inserts on admin_users"
    ON public.admin_users
    FOR INSERT
    TO anon
    WITH CHECK (false);

CREATE POLICY "Deny anonymous updates on admin_users"
    ON public.admin_users
    FOR UPDATE
    TO anon
    USING (false);

CREATE POLICY "Deny anonymous deletes on admin_users"
    ON public.admin_users
    FOR DELETE
    TO anon
    USING (false);

GRANT ALL ON public.admin_users TO service_role;
