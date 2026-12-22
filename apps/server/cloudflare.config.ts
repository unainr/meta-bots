import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'metabotserver',
    compatibilityDate: '2026-12-16',
    entrypoint,
    env: {
      WEB_URL:bindings.secret(),
      DATABASE_URL: bindings.secret(),
      CLERK_PUBLISHABLE_KEY: bindings.secret(),
      CLERK_SECRET_KEY: bindings.secret(),

    },
  }
})
