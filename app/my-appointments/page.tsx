'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function MyAppointmentsPage() {
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user }
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      setUser(user)
      setLoading(false)
    }

    loadUser()
  }, [router])

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-semibold">
          Loading...
        </h1>
      </main>
    )
  }

  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'User'

  return (
    <main className="min-h-screen bg-slate-50">

      <div className="max-w-5xl mx-auto px-6 py-16">

        <h1 className="text-5xl font-bold mb-3">
          My Appointments
        </h1>

        <p className="text-gray-600 mb-10">
          Welcome back, {displayName}
        </p>

        <div className="bg-white border rounded-3xl p-8">

          <h2 className="text-2xl font-bold mb-6">
            Upcoming Appointments
          </h2>

          <div className="border rounded-2xl p-6">

            <p className="font-semibold text-lg">
              No appointments yet
            </p>

            <p className="text-gray-500 mt-2">
              Book your first appointment from a clinic
              or doctor page.
            </p>

          </div>

        </div>

      </div>

    </main>
  )
}