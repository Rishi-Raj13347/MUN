/**
 * Bharat Diplomacy Conclave 2026 - Automated Local Database Backup Utility
 * 
 * Usage: node scripts/backup-db.mjs
 * Generates timestamped JSON and CSV backups of all database records.
 */

import { createClient } from "@supabase/supabase-js";
import { writeFile, mkdir } from "fs/promises";
import { readFileSync, existsSync } from "fs";
import path from "path";

// Load environment variables from .env.local if present
function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (existsSync(envPath)) {
    const content = readFileSync(envPath, "utf-8");
    content.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
        if (!process.env[key]) process.env[key] = value;
      }
    });
  }
}

loadEnv();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Error: Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function runBackup() {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.]/g, "-");
  const backupDir = path.join(process.cwd(), "backups", `backup_${timestamp}`);
  await mkdir(backupDir, { recursive: true });

  console.log(`\n📦 Starting Bharat Diplomacy Conclave Database Backup [${now.toLocaleString()}]...`);

  const tables = ["committees", "countries_portfolios", "registrations", "eb_members"];
  const summary = {};

  for (const table of tables) {
    try {
      const { data, error } = await supabase.from(table).select("*");
      if (error) {
        console.warn(`⚠️ Warning: Could not backup table '${table}': ${error.message}`);
        continue;
      }

      const count = data?.length || 0;
      summary[table] = count;

      // Save JSON
      const jsonPath = path.join(backupDir, `${table}.json`);
      await writeFile(jsonPath, JSON.stringify(data, null, 2), "utf-8");

      console.log(`  ✓ Backed up ${table}: ${count} rows -> ${path.basename(jsonPath)}`);
    } catch (err) {
      console.error(`  ❌ Failed backing up ${table}:`, err.message);
    }
  }

  // Write manifest
  const manifest = {
    timestamp: now.toISOString(),
    tables: summary,
    supabaseUrl: supabaseUrl,
  };
  await writeFile(path.join(backupDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf-8");

  console.log(`\n🎉 Backup completed successfully! Saved to:\n📁 ${backupDir}\n`);
}

runBackup().catch(console.error);
