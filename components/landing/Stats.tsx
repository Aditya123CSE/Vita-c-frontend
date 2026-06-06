export default function Stats() {
  const stats = [
    {
      value: '500+',
      label: 'Clinics'
    },
    {
      value: '10,000+',
      label: 'Appointments'
    },
    {
      value: '25,000+',
      label: 'Patients'
    },
    {
      value: '99.9%',
      label: 'Uptime'
    }
  ]

  return (
    <section className="py-24 bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-cyan-400 font-semibold mb-3">
            Trusted Healthcare Platform
          </p>

          <h2 className="text-5xl font-bold">
            Growing Every Day
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center border border-white/10 rounded-3xl p-8 bg-white/5"
            >

              <h3 className="text-5xl font-bold mb-3">
                {stat.value}
              </h3>

              <p className="text-gray-300">
                {stat.label}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}