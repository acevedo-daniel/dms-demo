import { randomUUID } from "node:crypto";
import { readdirSync } from "node:fs";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { seedDemoIdentity, seedDemoWorkspace } from "@/db/demo-seed";
import { DEMO_PRACTICE_ID } from "@/lib/demo/constants";
import {
  getTestDemoCredentials,
  requireTestDatabaseUrl,
} from "@/lib/testing/test-database";

const lifecycleDatabaseName = "dms_test_lifecycle";
const workspaceTables = [
  "practices",
  "patients",
  "treatments",
  "appointments",
  "patient_notes",
] as const;

const adminUrl = requireTestDatabaseUrl();
const lifecycleUrl = new URL(adminUrl);
lifecycleUrl.pathname = `/${lifecycleDatabaseName}`;

const adminPool = new Pool({ connectionString: adminUrl });
let pool: Pool;
let db: NodePgDatabase<typeof schema>;

async function seed() {
  await seedDemoWorkspace(db);
  await seedDemoIdentity(db, getTestDemoCredentials());
}

async function snapshot() {
  const tables: Record<string, unknown[]> = {};

  for (const table of workspaceTables) {
    const result = await pool.query(`SELECT * FROM ${table} ORDER BY id`);
    tables[table] = result.rows;
  }

  const users = await pool.query<{ count: string }>(
    'SELECT count(*) FROM "user"',
  );
  const accounts = await pool.query<{ count: string }>(
    'SELECT count(*) FROM "account"',
  );

  return {
    tables,
    authUsers: Number(users.rows[0].count),
    authAccounts: Number(accounts.rows[0].count),
  };
}

beforeAll(async () => {
  await adminPool.query(
    `DROP DATABASE IF EXISTS ${lifecycleDatabaseName} WITH (FORCE)`,
  );
  await adminPool.query(`CREATE DATABASE ${lifecycleDatabaseName}`);
  pool = new Pool({ connectionString: lifecycleUrl.toString() });
  db = drizzle({ client: pool, schema });
});

afterAll(async () => {
  await pool?.end();
  await adminPool.query(
    `DROP DATABASE IF EXISTS ${lifecycleDatabaseName} WITH (FORCE)`,
  );
  await adminPool.end();
});

describe("Demo dataset lifecycle", () => {
  it("applies every migration to an empty database", async () => {
    await migrate(db, { migrationsFolder: "drizzle" });

    const migrationFiles = readdirSync("drizzle").filter((file) =>
      file.endsWith(".sql"),
    );
    const applied = await pool.query<{ count: string }>(
      "SELECT count(*) FROM drizzle.__drizzle_migrations",
    );
    expect(Number(applied.rows[0].count)).toBe(migrationFiles.length);

    const tables = await pool.query<{ table_name: string }>(
      `
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema = 'public' AND table_name = ANY($1)
      `,
      [[...workspaceTables]],
    );
    expect(tables.rows.map((row) => row.table_name).sort()).toEqual(
      [...workspaceTables].sort(),
    );
  });

  it("seeds the same dataset on every run", async () => {
    await seed();
    const first = await snapshot();
    await seed();
    const second = await snapshot();

    expect(first.tables.patients.length).toBeGreaterThan(0);
    expect(first.authUsers).toBe(1);
    expect(first.authAccounts).toBe(1);
    expect(second).toEqual(first);
  });

  it("restores the baseline after workspace edits", async () => {
    await seed();
    const baseline = await snapshot();

    await pool.query(
      `
        INSERT INTO patients (id, practice_id, identifier, first_name, last_name)
        VALUES ($1, $2, $3, $4, $5)
      `,
      [randomUUID(), DEMO_PRACTICE_ID, "LC-9001", "Avery", "Stone"],
    );
    const changed = await pool.query(
      `
        UPDATE appointments SET status = 'CANCELLED'
        WHERE id = (
          SELECT id FROM appointments
          WHERE practice_id = $1 AND status <> 'CANCELLED'
          ORDER BY id LIMIT 1
        )
      `,
      [DEMO_PRACTICE_ID],
    );
    const deleted = await pool.query(
      `
        DELETE FROM patient_notes
        WHERE id = (
          SELECT id FROM patient_notes WHERE practice_id = $1 ORDER BY id LIMIT 1
        )
      `,
      [DEMO_PRACTICE_ID],
    );
    expect(changed.rowCount).toBe(1);
    expect(deleted.rowCount).toBe(1);
    expect(await snapshot()).not.toEqual(baseline);

    // resetDemoDataset only wraps seedDemoWorkspace; it imports server-only,
    // which cannot load under Vitest.
    await seedDemoWorkspace(db);

    expect(await snapshot()).toEqual(baseline);
  });
});
