import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { defineConfig } from 'drizzle-kit'

const packageDir = path.dirname(fileURLToPath(import.meta.url))
const envFile = path.resolve(packageDir, '../.env')

if (existsSync(envFile)) {
  process.loadEnvFile(envFile)
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/schema/index.ts',
  out: './migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
  strict: true,
  verbose: true,
})
