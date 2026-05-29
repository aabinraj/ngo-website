import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Layout Components
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Page Components (Make sure these files actually exist!)
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import GalleryPage from './pages/GalleryPage'
import Volunteers from './pages/Volunteers'
import Contact from './pages/Contact'
import Donate from './pages/Donate'

export default function App() {
  // Now we can safely grab the location because BrowserRouter is in main.jsx
  const location = useLocation();

  return (
    /* Added Tailwind flex classes to ensure your Footer always stays at the bottom of the screen */
    <div className="min-h-screen flex flex-col bg-primary text-white">
      <Navbar />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* We must pass location and a unique key to Routes for animations to trigger */}
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/volunteers" element={<Volunteers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<Donate />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}
