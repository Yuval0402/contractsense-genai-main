import { drizzle } from "drizzle-orm/postgres-js";
import postgres, { type Sql } from "postgres";

import * as schema from "./schema";

type DatabaseGlobals = {
  __drizzleClient?: Sql;
  __drizzleDb?: ReturnType<typeof createDatabase>;
};

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "Missing DATABASE_URL. Set the Supabase pooled Postgres connection string for Drizzle.",
    );
  }

  return databaseUrl;
}

function createClient() {
  return postgres(getDatabaseUrl(), {
    prepare: false,
  });
}

function createDatabase(client: Sql) {
  return drizzle(client, { schema });
}

const globalForDatabase = globalThis as typeof globalThis & DatabaseGlobals;

function getDatabase() {
  if (!globalForDatabase.__drizzleClient) {
    globalForDatabase.__drizzleClient = createClient();
  }

  if (!globalForDatabase.__drizzleDb) {
    globalForDatabase.__drizzleDb = createDatabase(
      globalForDatabase.__drizzleClient,
    );
  }

  return globalForDatabase.__drizzleDb;
}

// Keep database configuration and client creation out of build-time module
// evaluation. The connection is initialized on the first database operation.
export const db = new Proxy({} as ReturnType<typeof createDatabase>, {
  get(_target, property) {
    const database = getDatabase();
    const value = Reflect.get(database, property, database);

    return typeof value === "function" ? value.bind(database) : value;
  },
});

export type Database = typeof db;
