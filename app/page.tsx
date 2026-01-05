'use client'

import { useState } from 'react'

export default function Page() {
  const [status, setStatus] = useState<'idle'|'waiting'|'success'>('idle')

  const handleLogin = async () => {
    if (status === 'waiting') return
    setStatus('waiting')
    // simulate passkey flow
    await new Promise((r) => setTimeout(r, 1400))
    setStatus('success')
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="card-glass rounded-2xl p-8 shadow-xl">
          <h1 className="text-2xl sm:text-3xl font-semibold mb-2">Lazorkit Passkey Demo</h1>
          <p className="text-sm text-gray-300 mb-6">Passwordless sign-in for modern Web3 apps</p>

          <button
            onClick={handleLogin}
            disabled={status === 'waiting' || status === 'success'}
            className={`w-full py-3 px-4 rounded-lg font-medium transition transform duration-150 focus:outline-none focus:ring-4 focus:ring-purple-500/30 disabled:opacity-60 ${status === 'success' ? 'bg-green-500 hover:bg-green-500/90' : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-[1.01]'}`}>
            {status === 'idle' && 'Login with Passkey'}
            {status === 'waiting' && 'Waiting for passkey...'}
            {status === 'success' && 'Passkey login successful ✅'}
          </button>

          <p className="mt-4 text-center text-sm text-gray-400">
            {status === 'idle' && 'Click to simulate a passkey sign-in.'}
            {status === 'waiting' && 'Follow the device prompt to complete sign-in.'}
            {status === 'success' && 'You are now signed in (demo).'}
          </p>

          <div className="mt-6 text-xs text-gray-500">No backend · No wallet · Demo only</div>
        </div>
      </div>
    </main>
  )
}
