import SearchClient from './SearchClient'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-700 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>

            <span className="inline-block px-4 py-2 rounded-full border border-white/20 text-sm mb-6">
              Healthcare Marketplace + Queue Tracking
            </span>

            <h1 className="text-6xl font-bold leading-tight">
              Find Doctors.
              <br />
              Book Appointments.
              <br />
              Skip Long Queues.
            </h1>

            <p className="mt-8 text-xl text-gray-200 max-w-2xl">
              Search clinics, discover doctors,
              book appointments instantly and
              track your queue in real time.
            </p>

            <SearchClient />

          </div>

          <div>

            <div className="bg-white text-black rounded-3xl p-8 shadow-2xl">

              <p className="text-sm text-gray-500 mb-3">
                LIVE QUEUE STATUS
              </p>

              <h3 className="text-5xl font-bold mb-8">
                Token 24
              </h3>

              <div className="grid grid-cols-2 gap-4">

                <div className="bg-gray-100 rounded-2xl p-4">
                  <p className="text-sm text-gray-500">
                    Waiting
                  </p>

                  <p className="text-3xl font-bold">
                    7
                  </p>
                </div>

                <div className="bg-gray-100 rounded-2xl p-4">
                  <p className="text-sm text-gray-500">
                    Avg Wait
                  </p>

                  <p className="text-3xl font-bold">
                    12m
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}