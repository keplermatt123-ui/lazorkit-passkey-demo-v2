'use client'

import { useEffect, useState } from 'react'

export default function Page() {
  const [status, setStatus] = useState<'idle'|'waiting'|'success'>('idle')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // trigger entrance animation after mount
    setMounted(true)
  }, [])

  const handleLogin = async () => {
    if (status === 'waiting') return
    setStatus('waiting')
    // simulate passkey flow
    await new Promise((r) => setTimeout(r, 1400))
    setStatus('success')
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 hero-bg">
      <div className="hero-glow" aria-hidden />
      <div className="w-full max-w-2xl">
        <div className={`card-glass rounded-3xl p-8 sm:p-12 shadow-xl card-animate ${mounted ? 'in' : ''}`}>
          <div className="mb-3">
            <span className="badge">Passkey-powered</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 leading-tight">Lazorkit Passkey Demo</h1>
          <p className="text-sm sm:text-base text-gray-300 mb-3 max-w-prose leading-relaxed">Passwordless authentication for modern Web3 applications.</p>

          <div className="flex items-center gap-3 text-xs text-gray-400 mb-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-none">
              <path d="M12 1v4" stroke="#D8CCFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="4" y="8" width="16" height="12" rx="2" stroke="#D8CCFF" strokeWidth="1.2" />
            </svg>
            <div className="flex items-center gap-2">
              <span>Secure</span>
              <span className="text-gray-600">·</span>
              <span>Private</span>
              <span className="text-gray-600">·</span>
              <span>Device-only</span>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleLogin}
              disabled={status === 'waiting' || status === 'success'}
              className={`btn-glow transform-gpu active:scale-95 w-full py-3 sm:py-4 px-5 rounded-xl font-semibold text-white transition duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-purple-500/30 ${status === 'success' ? 'bg-green-500' : 'bg-gradient-to-r from-purple-600 to-indigo-600'} ${status === 'waiting' ? 'opacity-90 cursor-wait btn-disabled' : ''} ${status === 'success' ? 'cursor-default' : ''} ${status !== 'waiting' && status !== 'success' ? 'hover:scale-[1.01]' : ''}`}
            >
              <div className="flex items-center justify-center gap-3">
                {status === 'waiting' && (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                  </svg>
                )}
                <span>
                  {status === 'idle' && 'Sign in with Passkey'}
                  {status === 'waiting' && 'Authenticating…'}
                  {status === 'success' && 'Passkey login successful'}
                </span>
              </div>
            </button>

            <div className="mt-2 text-center text-sm text-gray-400 status-wrap">
              <span className={`status-text ${status === 'idle' ? 'show' : ''}`}>No passwords. No seed phrases.</span>
              <span className={`status-text ${status === 'waiting' ? 'show' : ''}`}>Authenticating with your device passkey…</span>
              <span className={`status-text ${status === 'success' ? 'show' : ''}`}>Youre signed in securely.</span>
            </div>

            <div className="mt-4 text-xs text-gray-500">No backend · No wallet · Demo only</div>
          </div>
        </div>

        {/* How it works */}
        <section className="mt-8 bg-transparent text-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
            <div className="flex items-start gap-3">
              <div className="flex-none bg-purple-700/20 p-3 rounded-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 1v4" stroke="#EDE9FE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="4" y="8" width="16" height="12" rx="2" stroke="#EDE9FE" strokeWidth="1.2" />
                </svg>
              </div>
              <div>
                <div className="font-semibold">Device-based passkey</div>
                <div className="text-sm text-gray-400">Your device stores a secure credential tied to hardware.</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-none bg-purple-700/20 p-3 rounded-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 11a3 3 0 100-6 3 3 0 000 6z" stroke="#EDE9FE" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 20v-1a6 6 0 0112 0v1" stroke="#EDE9FE" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="font-semibold">Biometric authentication</div>
                <div className="text-sm text-gray-400">Use Face ID / Touch ID or platform auth for fast sign-in.</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-none bg-purple-700/20 p-3 rounded-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3v4" stroke="#EDE9FE" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 11h14" stroke="#EDE9FE" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 21h10" stroke="#EDE9FE" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="font-semibold">Secure & phishing-resistant</div>
                <div className="text-sm text-gray-400">Passkeys can't be phished like passwords or seed phrases.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 text-center text-sm text-gray-500">
          <div>Demo built with Lazorkit</div>
          <div className="mt-1">This is a demo — no data is stored</div>
        </footer>
      </div>
    </main>
  )
}
