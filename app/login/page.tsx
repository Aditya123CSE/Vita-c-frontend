'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function login() {
    try {
      setLoading(true)

      const { error } =
        await supabase.auth.signInWithPassword({
          email,
          password
        })

      if (error) {
        alert(error.message)
        return
      }

      router.push('/')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-3xl border p-8 shadow-sm">

        <h1 className="text-4xl font-bold mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-500 mb-8">
          Login to manage your appointments.
        </p>

        <div className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border rounded-xl p-4"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border rounded-xl p-4"
          />

          <button
            onClick={login}
            disabled={loading}
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            {loading
              ? 'Logging In...'
              : 'Login'}
          </button>

        </div>

        <p className="mt-6 text-center text-gray-500">

          New here?

          <Link
            href="/signup"
            className="ml-2 text-black font-semibold"
          >
            Create Account
          </Link>

        </p>

      </div>

    </main>
  )
}