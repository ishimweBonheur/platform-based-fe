import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const port = Number.parseInt(env.VITE_PORT ?? '5174', 10)

  return {
    plugins: [
      tailwindcss(),
    ],
    server: {
      host: 'localhost',
      port,
      strictPort: true,
    },
  }
})