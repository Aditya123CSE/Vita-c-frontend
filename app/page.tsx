import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import FeaturedClinics from '@/components/landing/FeaturedClinics'
import FeaturedDoctors from '@/components/landing/FeaturedDoctors'
import HowItWorks from '@/components/landing/HowItWorks'
import Stats from '@/components/landing/Stats'
import Footer from '@/components/landing/Footer'
import SearchResults from '@/components/landing/SearchResults'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SearchResults />
      <FeaturedClinics />
      <FeaturedDoctors />
      <HowItWorks />
      <Stats />
      <Footer />
    </main>
  )
}