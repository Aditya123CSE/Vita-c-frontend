import Link from 'next/link'
import { supabaseServer } from '@/lib/supabase-server'

export default async function FeaturedClinics() {
  const { data: clinics, error } = await supabaseServer
    .from('clinics')
    .select('*')
    .order('name')

  if (error) {
    return (
      <section
        id="clinics"
        className="py-24 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-red-600">
            Failed to load clinics
          </h2>
        </div>
      </section>
    )
  }

  return (
    <section
      id="clinics"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-end justify-between mb-12">

          <div>
            <p className="text-blue-600 font-semibold mb-2">
              Featured Clinics
            </p>

            <h2 className="text-5xl font-bold">
              Discover Trusted Clinics
            </h2>
          </div>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {clinics?.map((clinic) => (
            <div
              key={clinic.id}
              className="border rounded-3xl p-6 hover:shadow-xl transition"
            >

              <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center font-bold text-xl mb-6">
                {clinic.name.charAt(0)}
              </div>

              <h3 className="text-2xl font-bold mb-2">
                {clinic.name}
              </h3>

              <p className="text-gray-500 mb-6">
                {clinic.address || 'India'}
              </p>

              <div className="space-y-3 mb-6">

                <div>
                  <p className="text-sm text-gray-500">
                    Email
                  </p>

                  <p className="font-medium">
                    {clinic.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Phone
                  </p>

                  <p className="font-medium">
                    {clinic.phone || 'Not Available'}
                  </p>
                </div>

              </div>

              <Link
                href={`/clinic/${clinic.slug}`}
                className="block text-center bg-black text-white py-3 rounded-xl"
              >
                View Clinic
              </Link>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}