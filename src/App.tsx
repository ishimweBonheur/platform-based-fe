import { useEffect, useState } from 'react'

type APIStatus = 'checking' | 'connected' | 'unavailable'

export default function App() {
  const [apiStatus, setApiStatus] = useState<APIStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()
    const apiBaseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083'

    fetch(`${apiBaseURL.replace(/\/+$/, '')}/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Backend returned ${response.status}`)
        }
        setApiStatus('connected')
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }
        setApiStatus('unavailable')
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="max-w-xl text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest text-cyan-400 uppercase">
          Setup complete
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Tailwind CSS is working
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          Your React app is ready for styling with Tailwind utilities.
        </p>
        <p className="mt-3 text-sm text-slate-400" role="status">
          Backend API: {apiStatus}
        </p>
      </section>
    </main>
  )
}
