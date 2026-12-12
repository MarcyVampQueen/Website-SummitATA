import {bindings, defineConfig} from 'cf/config'

export default defineConfig({
  worker: {
    name: 'website-summitata',
    compatibilityDate: '2026-11-27',
    env: {SANITY_API_READ_TOKEN: bindings.secret()},
  },
})