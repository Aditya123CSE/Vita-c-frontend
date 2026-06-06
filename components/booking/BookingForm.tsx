'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

type BookingFormProps = {
  clinicSlug: string
  doctorId: string
}

export default function BookingForm({
  clinicSlug,
  doctorId
}: BookingFormProps) {
  const router = useRouter()

  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<any>(null)

  async function handleBooking() {
    try {
      setLoading(true)

      const {
        data: { user }
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      const patientName =
        user.user_metadata?.display_name ||
        user.user_metadata?.full_name ||
        user.email?.split('@')[0] ||
        'Patient'

      const { data, error } = await supabase.rpc(
        'create_vita_appointment',
        {
          p_clinic_id: null,
          p_clinic_slug: clinicSlug,
          p_doctor_id: doctorId,
          p_patient_name: patientName,
          p_phone: phone
        }
      )

      if (error) {
        alert(error.message)
        return
      }

      setSuccess(data)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-3xl p-8">

        <h3 className="text-3xl font-bold text-green-700 mb-4">
          Appointment Confirmed
        </h3>

        <div className="space-y-3">

          <p>
            <strong>Token:</strong>{' '}
            {success.token_number}
          </p>

          <p>
            <strong>Patient:</strong>{' '}
            {success.patient_name}
          </p>

          <p>
            <strong>Doctor:</strong>{' '}
            {success.doctor?.name}
          </p>

          <p>
            <strong>Clinic:</strong>{' '}
            {success.clinic?.name}
          </p>

          <p>
            <strong>Status:</strong>{' '}
            {success.status}
          </p>

        </div>

      </div>
    )
  }

  return (
    <div className="bg-white border rounded-3xl p-8">

      <h3 className="text-2xl font-bold mb-6">
        Book Appointment
      </h3>

      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
        className="w-full border rounded-xl p-4 mb-4"
      />

      <button
        onClick={handleBooking}
        disabled={loading}
        className="w-full bg-black text-white py-4 rounded-xl cursor-pointer"
      >
        {loading
          ? 'Booking...'
          : 'Confirm Appointment'}
      </button>

    </div>
  )
}