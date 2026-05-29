import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../../assets/logo.png'

const links = [
  { label: 'Home',       to: '/' },
  { label: 'About',      to: '/about' },
  { label: 'Programs',   to: '/programs' },
  { label: 'Gallery',    to: '/gallery' },
  { label: 'Volunteers', to: '/volunteers' },
  { label: 'Contact',    to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300
      bg-primary/95 backdrop-blur-md shadow-lg py-3`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="She Can Foundation" className="h-10 w-auto" />
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map(l => (
            <Link
              key={l.to} to={l.to}
              className={`text-sm font-medium transition-colors
                ${pathname === l.to
                  ? 'text-accent border-b-2 border-accent pb-0.5'
                  : 'text-white/80 hover:text-white'}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/donate"
            className="bg-accent text-primary font-bold text-sm px-5 py-2 rounded-full hover:scale-105 transition-transform"
          >
            Donate Now
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-primary overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {links.map(l => (
                <Link
                  key={l.to} to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-white/80 hover:text-accent font-medium text-base py-1"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/donate"
                onClick={() => setOpen(false)}
                className="bg-accent text-primary font-bold text-center py-3 rounded-full mt-2"
              >
                Donate Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
