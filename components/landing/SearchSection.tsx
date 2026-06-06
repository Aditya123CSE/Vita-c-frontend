export default function SearchSection() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold">
            Find Clinics & Doctors
          </h2>

          <p className="text-gray-600 mt-4">
            Search by clinic name, doctor name,
            specialization or location.
          </p>

        </div>

        <div className="max-w-4xl mx-auto bg-white border rounded-3xl shadow-lg p-6">

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Doctor, Clinic or Specialty"
              className="border rounded-xl p-4"
            />

            <input
              type="text"
              placeholder="City"
              className="border rounded-xl p-4"
            />

            <button
              className="bg-black text-white rounded-xl p-4 font-semibold"
            >
              Search
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}