import Link from 'next/link'
import { supabaseServer } from '@/lib/supabase-server'
import BookingForm from '@/components/booking/BookingForm'

type DoctorPageProps = {
  params: Promise<{
    slug: string
  }>
}

export default async function DoctorPage({
  params
}: DoctorPageProps) {
  const { slug } = await params

  const { data: doctor, error } = await supabaseServer
    .from('doctors')
    .select(`
      *,
      clinics (
        id,
        name,
        slug,
        email,
        phone,
        address,
        description
      )
    `)
    .eq('id', slug)
    .single()

  if (error || !doctor) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Doctor Not Found
        </h1>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50">

      <section className="bg-gradient-to-r from-slate-900 to-blue-800 text-white">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="flex flex-col md:flex-row gap-8 items-center">

            <div className="w-40 h-40 rounded-full bg-white/20" />

            <div>

              <h1 className="text-5xl font-bold">
                {doctor.name}
              </h1>

              <p className="text-xl mt-3 text-blue-100">
                {doctor.specialization}
              </p>

            </div>

          </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            <div className="bg-white rounded-3xl border p-8">

              <h2 className="text-3xl font-bold mb-4">
                About Doctor
              </h2>

              <p className="text-gray-600">
                Experienced healthcare professional specializing in{' '}
                {doctor.specialization}.
              </p>

            </div>

            <BookingForm
              clinicSlug={doctor.clinics.slug}
              doctorId={doctor.id}
            />

          </div>

          <div>

            <div className="bg-white rounded-3xl border p-8">

              <h2 className="text-2xl font-bold mb-6">
                Clinic Information
              </h2>

              <p className="font-semibold mb-2">
                {doctor.clinics?.name}
              </p>

              <p className="text-gray-600 mb-2">
                {doctor.clinics?.address}
              </p>

              <p className="text-gray-600 mb-2">
                {doctor.clinics?.phone}
              </p>

              <p className="text-gray-600 mb-6">
                {doctor.clinics?.email}
              </p>

              <Link
                href={`/clinic/${doctor.clinics?.slug}`}
                className="block text-center bg-black text-white py-3 rounded-xl"
              >
                View Clinic
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}