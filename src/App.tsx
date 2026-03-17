import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TickerTape from './components/TickerTape'
import LicenseBanner from './components/LicenseBanner'
import Features from './components/Features'
import TradingPreview from './components/TradingPreview'
import Roadmap from './components/Roadmap'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <Hero />
      <TickerTape />
      <LicenseBanner />
      <Features />
      <TradingPreview />
      <Roadmap />
      <Footer />
    </div>
  )
}
