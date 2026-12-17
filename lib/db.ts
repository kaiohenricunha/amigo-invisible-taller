import { neon } from "@neondatabase/serverless";

export async function query<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
  return (await neon(process.env.DATABASE_URL!).query(text, params)) as T[];
}
