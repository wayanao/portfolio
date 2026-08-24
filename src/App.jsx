import { Route, Routes } from 'react-router-dom'
import { BackgroundLayer } from './components/background/BackgroundLayer'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Home } from './pages/Home'
import { AuligoCaseStudy } from './pages/AuligoCaseStudy'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <div className="relative min-h-screen">
      <BackgroundLayer />
      <ScrollProgress />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<AuligoCaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
