import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";
import { readEnv } from "./env";

const { Pool } = pg;

type StoryDb = ReturnType<typeof drizzle<typeof schema>>;

const globalForDb = globalThis as typeof globalThis & {
  __storyItPool?: pg.Pool;
  __storyItDb?: StoryDb;
};

/**
 * True inside a Netlify Function (and netlify dev). The Replit Express
 * process does not set these.
 */
export function isNetlifyRuntime(): boolean {
  return (
    process.env.NETLIFY === "true" ||
    Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME) ||
    Boolean(process.env.LAMBDA_TASK_ROOT)
  );
}

export function createPoolConfig(connectionString: string): pg.PoolConfig {
  const serverless = isNetlifyRuntime();
  return {
    connectionString,
    max: serverless ? 1 : 10,
    idleTimeoutMillis: serverless ? 10_000 : 30_000,
    connectionTimeoutMillis: serverless ? 10_000 : 0,
    allowExitOnIdle: serverless,
  };
}

export function postgresIsInitialized(): boolean {
  return Boolean(globalForDb.__storyItPool && globalForDb.__storyItDb);
}

function ensurePostgres(): { pool: pg.Pool; db: StoryDb } {
  if (isNetlifyRuntime()) {
    throw new Error("Postgres is not used on the Netlify runtime.");
  }
  if (globalForDb.__storyItPool && globalForDb.__storyItDb) {
    return { pool: globalForDb.__storyItPool, db: globalForDb.__storyItDb };
  }

  const connectionString = readEnv("DATABASE_URL");
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL must be set. Did you forget to provision a database?",
    );
  }

  const pool = new Pool(createPoolConfig(connectionString));
  pool.on("error", (error) => {
    console.error("Unexpected database pool error", error);
  });
  const db = drizzle(pool, { schema });
  globalForDb.__storyItPool = pool;
  globalForDb.__storyItDb = db;
  return { pool, db };
}

// The Express process still fails at startup without DATABASE_URL.
// A Netlify function import must not open a pool or require that variable.
if (!isNetlifyRuntime()) {
  ensurePostgres();
}

export function getPool(): pg.Pool {
  return ensurePostgres().pool;
}

export function getDb(): StoryDb {
  return ensurePostgres().db;
}
