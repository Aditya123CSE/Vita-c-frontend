import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-4 gap-10">

          <div>

            <h2 className="text-2xl font-bold mb-4">
              Vita-C
            </h2>

            <p className="text-gray-400">
              Healthcare marketplace and
              smart queue management platform.
            </p>

          </div>

          <div>

            <h3 className="font-semibold mb-4">
              Platform
            </h3>

            <div className="space-y-3 text-gray-400">

              <p>Find Doctors</p>
              <p>Find Clinics</p>
              <p>Track Queue</p>

            </div>

          </div>

          <div>

            <h3 className="font-semibold mb-4">
              Company
            </h3>

            <div className="space-y-3 text-gray-400">

              <p>About</p>
              <p>Contact</p>
              <p>Careers</p>

            </div>

          </div>

          <div>

            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <div className="space-y-3">

              <Link
                href="/login"
                className="block text-gray-400"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="block text-gray-400"
              >
                Signup
              </Link>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500">

          © 2026 Vita-C. All rights reserved.

        </div>

      </div>

    </footer>
  )
}