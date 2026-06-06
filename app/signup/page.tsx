'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function SignupPage() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function signup() {
    try {
      setLoading(true)

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name
          }
        }
      })

      if (error) {
        alert(error.message)
        return
      }

      alert('Account created successfully')

      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-3xl border p-8 shadow-sm">

        <h1 className="text-4xl font-bold mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 mb-8">
          Sign up to book appointments and track queues.
        </p>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full border rounded-xl p-4"
          />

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
            onClick={signup}
            disabled={loading}
            className="w-full bg-black text-white py-4 rounded-xl cursor-pointer hover:opacity-90"
          >
            {loading
              ? 'Creating Account...'
              : 'Sign Up'}
          </button>

        </div>

        <p className="mt-6 text-center text-gray-500">

          Already have an account?

          <Link
            href="/login"
            className="ml-2 text-black font-semibold"
          >
            Login
          </Link>

        </p>

      </div>

    </main>
  )
}