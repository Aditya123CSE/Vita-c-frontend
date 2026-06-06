import Link from 'next/link'
import { supabaseServer } from '@/lib/supabase-server'

export default async function FeaturedDoctors() {
  const { data: doctors, error } = await supabaseServer
    .from('doctors')
    .select(`
      *,
      clinics (
        name,
        slug
      )
    `)
    .order('name')

  if (error) {
    return (
      <section
        id="doctors"
        className="py-24 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-red-600">
            Failed to load doctors
          </h2>
        </div>
      </section>
    )
  }

  return (
    <section
      id="doctors"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-12">

          <p className="text-blue-600 font-semibold mb-2">
            Featured Doctors
          </p>

          <h2 className="text-5xl font-bold">
            Consult Top Specialists
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {doctors?.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-3xl border p-6 hover:shadow-xl transition"
            >

              <div className="w-24 h-24 rounded-full bg-gray-200 mb-6" />

              <h3 className="text-2xl font-bold mb-2">
                {doctor.name}
              </h3>

              <p className="text-blue-600 font-medium mb-4">
                {doctor.specialization}
              </p>

              <p className="text-gray-600">
                {doctor.clinics?.name}
              </p>

              <p className="text-gray-600 mb-6">
                Specialist Doctor
              </p>

              <Link
                href={`/doctor/${doctor.id}`}
                className="block text-center bg-black text-white py-3 rounded-xl"
              >
                View Profile
              </Link>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}