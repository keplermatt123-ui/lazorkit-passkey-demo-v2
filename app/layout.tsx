import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Lazorkit Passkey Demo',
  description: 'Passwordless sign-in for modern Web3 apps'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
        {children}
      </body>
    </html>
  )
}
