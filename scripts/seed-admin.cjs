const fs = require("node:fs");
const path = require("node:path");
const { randomBytes, scryptSync } = require("node:crypto");
const { createClient } = require("@supabase/supabase-js");

const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LENGTH = 64;
const MAX_MEM = 32 * 1024 * 1024;

function loadEnvFile(filename) {
  const fullPath = path.resolve(process.cwd(), filename);
  if (!fs.existsSync(fullPath)) return;

  const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;

    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

function parseArgs(argv) {
  const args = { sql: false };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--sql") {
      args.sql = true;
    } else if (token === "--username" && argv[i + 1]) {
      args.username = argv[++i];
    } else if (token === "--password" && argv[i + 1]) {
      args.password = argv[++i];
    } else if (token === "--role" && argv[i + 1]) {
      args.role = argv[++i];
    } else if (token === "--help" || token === "-h") {
      args.help = true;
    }
  }
  return args;
}

function hashPassword(password) {
  const salt = randomBytes(16);
  const derivedKey = scryptSync(password, salt, KEY_LENGTH, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: MAX_MEM,
  });

  return [
    "scrypt",
    SCRYPT_N,
    SCRYPT_R,
    SCRYPT_P,
    salt.toString("hex"),
    derivedKey.toString("hex"),
  ].join("$");
}

function sqlLiteral(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

async function main() {
  loadEnvFile(".env.local");
  loadEnvFile(".env");

  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(
      [
        "Usage: node scripts/seed-admin.cjs [options]",
        "",
        "Options:",
        "  --username <name>   Admin username (defaults to ADMIN_USERNAME or 'admin')",
        "  --password <pass>   Admin password (defaults to ADMIN_PASSWORD or generates one)",
        "  --role <role>       'admin' or 'super_admin' (defaults to 'super_admin')",
        "  --sql               Print the SQL INSERT/UPSERT statement instead of querying Supabase",
      ].join("\n"),
    );
    return;
  }

  const username = (args.username || process.env.ADMIN_USERNAME || "admin").trim();
  if (username.length < 3) {
    throw new Error("Admin username must be at least 3 characters long.");
  }

  const role = args.role || "super_admin";
  if (role !== "admin" && role !== "super_admin") {
    throw new Error("Role must be either 'admin' or 'super_admin'.");
  }

  let password = args.password || process.env.ADMIN_PASSWORD || "";
  let generatedPassword = false;
  if (!password) {
    password = randomBytes(15).toString("base64url");
    generatedPassword = true;
  }

  const passwordHash = hashPassword(password);

  if (args.sql) {
    console.log("-- Run this in your Supabase SQL Editor after applying the migrations:");
    console.log(
      [
        "INSERT INTO public.admin_users (username, password_hash, role, is_active)",
        `VALUES (${sqlLiteral(username)}, ${sqlLiteral(passwordHash)}, ${sqlLiteral(role)}, true)`,
        "ON CONFLICT (username) DO UPDATE SET",
        "  password_hash = EXCLUDED.password_hash,",
        "  role = EXCLUDED.role,",
        "  is_active = true,",
        "  updated_at = timezone('utc'::text, now());",
      ].join("\n"),
    );
    console.log("");
    console.log(`-- Username: ${username}`);
    if (generatedPassword) {
      console.log(`-- Generated Password: ${password}`);
    }
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Set them in .env.local or pass --sql to print a SQL seed statement.",
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase
    .from("admin_users")
    .upsert(
      {
        username,
        password_hash: passwordHash,
        role,
        is_active: true,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "username" },
    )
    .select("id, username, role, is_active, created_at")
    .single();

  if (error) {
    throw new Error(
      `Failed to seed admin_users (${error.code ?? "unknown"}): ${error.message}. Ensure supabase/migrations/20261129000000_create_admin_users.sql has been applied.`,
    );
  }

  console.log("Seeded admin user successfully:");
  console.log(`  ID:       ${data.id}`);
  console.log(`  Username: ${data.username}`);
  console.log(`  Role:     ${data.role}`);
  if (generatedPassword) {
    console.log(`  Password: ${password}  (save this now; it will not be shown again)`);
  }
}

main().catch((error) => {
  console.error(`[seed-admin] ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
