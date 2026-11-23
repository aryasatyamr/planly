import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Demo from './components/Demo'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-white text-gray-800">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Demo />
      </main>
      <Footer />
    </div>
  )
}

export default App