'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Navbar() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user }
      } = await supabase.auth.getUser()

      setUser(user)
    }

    loadUser()

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(
      async () => {
        const {
          data: { user }
        } = await supabase.auth.getUser()

        setUser(user)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  const displayName =
    user?.user_metadata?.display_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'User'

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">

      <div className="mx-auto max-w-7xl px-6">

        <div className="flex h-20 items-center justify-between">

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white font-bold">
              V
            </div>

            <div>
              <h1 className="text-lg font-bold">
                Vita-C
              </h1>

              <p className="text-xs text-gray-500">
                Healthcare Marketplace
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">

            <a
              href="#clinics"
              className="text-gray-600 hover:text-black"
            >
              Clinics
            </a>

            <a
              href="#doctors"
              className="text-gray-600 hover:text-black"
            >
              Doctors
            </a>

            <a
              href="#how-it-works"
              className="text-gray-600 hover:text-black"
            >
              How It Works
            </a>

          </nav>

          {!user ? (
            <div className="flex items-center gap-3">

              <Link
                href="/login"
                className="rounded-lg border px-4 py-2 hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="rounded-lg bg-black px-4 py-2 text-white"
              >
                Sign Up
              </Link>

            </div>
          ) : (
            <div className="flex items-center gap-4">

              <Link
                href="/my-appointments"
                className="text-sm font-medium hover:underline"
              >
                My Appointments
              </Link>

              <span className="text-sm font-medium text-gray-700">
                Hi, {displayName}
              </span>

              <button
                onClick={logout}
                className="cursor-pointer rounded-lg bg-black px-4 py-2 text-white hover:opacity-90"
              >
                Logout
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  )
}