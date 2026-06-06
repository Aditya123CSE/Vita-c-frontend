export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Search',
      description:
        'Find clinics and doctors by specialty, location or clinic name.'
    },
    {
      number: '02',
      title: 'Choose Doctor',
      description:
        'Compare profiles, experience and clinic information before booking.'
    },
    {
      number: '03',
      title: 'Book Appointment',
      description:
        'Reserve your appointment instantly without making phone calls.'
    },
    {
      number: '04',
      title: 'Track Queue',
      description:
        'Monitor live queue updates and arrive at the right time.'
    }
  ]

  return (
    <section
      id="how-it-works"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-blue-600 font-semibold mb-3">
            How Vita-C Works
          </p>

          <h2 className="text-5xl font-bold mb-4">
            Book Appointments In Minutes
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            A simple and modern healthcare experience
            for patients and clinics.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {steps.map((step) => (
            <div
              key={step.number}
              className="border rounded-3xl p-8 hover:shadow-xl transition"
            >

              <div className="text-5xl font-bold text-blue-600 mb-6">
                {step.number}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {step.title}
              </h3>

              <p className="text-gray-600">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}