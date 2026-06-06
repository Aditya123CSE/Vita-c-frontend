export default function SearchResults() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-12">

          <p className="text-blue-600 font-semibold mb-2">
            Search Results
          </p>

          <h2 className="text-5xl font-bold">
            Find Your Healthcare Provider
          </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-white rounded-3xl border p-6">

            <span className="text-sm text-blue-600 font-medium">
              Clinic
            </span>

            <h3 className="text-2xl font-bold mt-2">
              Vision Care Clinic
            </h3>

            <p className="text-gray-500 mt-2">
              Jaipur, Rajasthan
            </p>

            <button className="mt-6 bg-black text-white px-5 py-3 rounded-xl">
              View Clinic
            </button>

          </div>

          <div className="bg-white rounded-3xl border p-6">

            <span className="text-sm text-green-600 font-medium">
              Doctor
            </span>

            <h3 className="text-2xl font-bold mt-2">
              Dr. Vinay Bohra
            </h3>

            <p className="text-gray-500 mt-2">
              Eye Specialist
            </p>

            <button className="mt-6 bg-black text-white px-5 py-3 rounded-xl">
              View Profile
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}