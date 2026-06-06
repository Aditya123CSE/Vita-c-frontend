'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

type Clinic = {
  id: string
  name: string
  slug: string
  address: string | null
}

type Doctor = {
  id: string
  name: string
  specialization: string | null
}

export default function SearchClient() {
  const [query, setQuery] = useState('')

  const [clinics, setClinics] = useState<Clinic[]>([])
  const [doctors, setDoctors] = useState<Doctor[]>([])

  useEffect(() => {
    async function loadData() {
      const { data: clinicData } = await supabase
        .from('clinics')
        .select('id,name,slug,address')

      const { data: doctorData } = await supabase
        .from('doctors')
        .select('id,name,specialization')

      setClinics(clinicData || [])
      setDoctors(doctorData || [])
    }

    loadData()
  }, [])

  const results = useMemo(() => {
    if (!query.trim()) {
      return []
    }

    const q = query.toLowerCase()

    const clinicResults = clinics
      .filter(
        clinic =>
          clinic.name.toLowerCase().includes(q) ||
          (clinic.address || '')
            .toLowerCase()
            .includes(q)
      )
      .map(clinic => ({
        type: 'clinic',
        title: clinic.name,
        subtitle: clinic.address || 'Clinic',
        href: `/clinic/${clinic.slug}`
      }))

    const doctorResults = doctors
      .filter(
        doctor =>
          doctor.name.toLowerCase().includes(q) ||
          (doctor.specialization || '')
            .toLowerCase()
            .includes(q)
      )
      .map(doctor => ({
        type: 'doctor',
        title: doctor.name,
        subtitle:
          doctor.specialization ||
          'Specialist',
        href: `/doctor/${doctor.id}`
      }))

    return [...clinicResults, ...doctorResults]
  }, [query, clinics, doctors])

  return (
    <div className="mt-10">

      <div className="bg-white rounded-3xl p-4 shadow-2xl">

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Search doctors, clinics, specialties..."
            value={query}
            onChange={e =>
              setQuery(e.target.value)
            }
            className="flex-1 border rounded-xl p-4 text-black"
          />

        </div>

      </div>

      {query && (
        <div className="mt-4 bg-white rounded-3xl overflow-hidden shadow-xl">

          {results.length === 0 && (
            <div className="p-6 text-gray-500">
              No results found
            </div>
          )}

          {results.map(result => (
            <Link
              key={`${result.type}-${result.title}`}
              href={result.href}
              className="block p-5 border-b hover:bg-gray-50"
            >
              <p className="font-semibold text-black">
                {result.title}
              </p>

              <p className="text-gray-500">
                {result.type} • {result.subtitle}
              </p>
            </Link>
          ))}

        </div>
      )}

    </div>
  )
}