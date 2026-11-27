import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Features from '../components/Features'
import Footer from '../components/Footer'

function Landing() {
  return (
    <div className="bg-white text-gray-800">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
      </main>
      <Footer />
    </div>
  )
}

export default Landing