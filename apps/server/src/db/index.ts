import { drizzle } from 'drizzle-orm/neon-serverless'

export const getDb = (databaseUrl: string) => drizzle(databaseUrl)

export type Db = ReturnType<typeof getDb>