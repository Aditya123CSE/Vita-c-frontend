import Link from 'next/link'
import { supabaseServer } from '@/lib/supabase-server'

type ClinicPageProps = {
  params: Promise<{
    slug: string
  }>
}

export default async function ClinicPage({
  params
}: ClinicPageProps) {
  const { slug } = await params

  const { data: clinic, error } = await supabaseServer
    .from('clinics')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !clinic) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Clinic Not Found
        </h1>
      </main>
    )
  }

  const { data: doctors } = await supabaseServer
    .from('doctors')
    .select('*')
    .eq('clinic_id', clinic.id)
    .order('name')

  return (
    <main className="min-h-screen bg-slate-50">

      <section className="bg-gradient-to-r from-blue-900 to-cyan-700 text-white">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <h1 className="text-6xl font-bold mb-4">
            {clinic.name}
          </h1>

          <p className="text-xl text-blue-100">
            {clinic.address || 'India'}
          </p>

          <p className="mt-6 max-w-2xl text-lg">
            {clinic.description || 'Healthcare services and specialist consultations.'}
          </p>

          <button className="mt-8 bg-white text-black px-6 py-3 rounded-xl font-semibold">
            Book Appointment
          </button>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2">

            <div className="bg-white rounded-3xl p-8 border mb-8">

              <h2 className="text-3xl font-bold mb-4">
                About Clinic
              </h2>

              <p className="text-gray-600">
                {clinic.description || 'No description available.'}
              </p>

            </div>

            <div className="bg-white rounded-3xl p-8 border">

              <h2 className="text-3xl font-bold mb-8">
                Doctors
              </h2>

              <div className="space-y-6">

                {doctors?.length ? (
                  doctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className="border rounded-2xl p-6"
                    >

                      <h3 className="text-2xl font-bold">
                        {doctor.name}
                      </h3>

                      <p className="text-blue-600">
                        {doctor.specialization}
                      </p>

                      <Link
                        href={`/doctor/${doctor.id}`}
                        className="inline-block mt-4 bg-black text-white px-5 py-2 rounded-lg"
                      >
                        View Profile
                      </Link>

                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">
                    No doctors available.
                  </p>
                )}

              </div>

            </div>

          </div>

          <div>

            <div className="bg-white rounded-3xl border p-8">

              <h2 className="text-2xl font-bold mb-6">
                Clinic Information
              </h2>

              <div className="space-y-4">

                <div>
                  <p className="text-gray-500">
                    Phone
                  </p>

                  <p>
                    {clinic.phone || 'Not Available'}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">
                    Email
                  </p>

                  <p>
                    {clinic.email}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">
                    Address
                  </p>

                  <p>
                    {clinic.address || 'Not Available'}
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}