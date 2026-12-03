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
 * process does not set these, so it keeps a normal long-lived pool.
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
    // One shared pool per isolate, not a new pool per request.
    // max 1 avoids exhausting Postgres when many function instances are warm.
    // allowExitOnIdle lets the frozen function release the socket.
    max: serverless ? 1 : 10,
    idleTimeoutMillis: serverless ? 10_000 : 30_000,
    connectionTimeoutMillis: serverless ? 10_000 : 0,
    allowExitOnIdle: serverless,
  };
}

function createPool(): pg.Pool {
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
  return pool;
}

const created =
  globalForDb.__storyItPool && globalForDb.__storyItDb
    ? { pool: globalForDb.__storyItPool, db: globalForDb.__storyItDb }
    : (() => {
        const pool = createPool();
        const db = drizzle(pool, { schema });
        globalForDb.__storyItPool = pool;
        globalForDb.__storyItDb = db;
        return { pool, db };
      })();

export const pool = created.pool;
export const db = created.db;
