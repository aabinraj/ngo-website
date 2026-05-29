import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Users, Mail, MapPin, Send } from 'lucide-react'
import logo from '../../assets/logo.png'

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Volunteers', to: '/volunteers' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)

  const handleNewsletter = async (e) => {
    e.preventDefault()
    setStatus('success')
    setEmail('')
  }

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <img src={logo} alt="She Can Foundation" className="h-10 mb-4" />
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            Empowering women and girls through health, education, livelihood training, crisis support, and gender equity advocacy.
          </p>
          <div className="flex gap-3">
            <a
              href="https://shecanfoundation.org"
              target="_blank"
              rel="noreferrer"
              className="bg-white/10 hover:bg-accent hover:text-primary p-2 rounded-lg transition-colors"
            >
              <Globe size={18} />
            </a>
            <Link
              to="/contact"
              className="bg-white/10 hover:bg-accent hover:text-primary p-2 rounded-lg transition-colors"
            >
              <Users size={18} />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-bold text-lg mb-5">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-white/60 hover:text-accent text-sm transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-lg mb-5">Contact</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex gap-2">
              <Mail size={16} className="text-accent mt-0.5 flex-shrink-0" />
              president@shecanfoundation.org
            </li>
            <li className="flex gap-2">
              <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
              Kanpur, Ghaziabad & Noida, Uttar Pradesh, India
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-lg mb-2">Stay Updated</h4>
          <p className="text-white/50 text-sm mb-4">Subscribe for women empowerment updates and impact stories.</p>
          <form onSubmit={handleNewsletter} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent"
            />
            <button type="submit" className="bg-accent text-primary p-2.5 rounded-lg hover:opacity-90 transition-opacity">
              <Send size={16} />
            </button>
          </form>
          {status === 'success' && <p className="text-green-400 text-xs mt-2">Subscribed! Thank you.</p>}
          {status === 'error' && <p className="text-red-400 text-xs mt-2">Something went wrong. Try again.</p>}
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-white/40 text-xs">
        (c) {new Date().getFullYear()} She Can Foundation. All rights reserved. Government NGO.
      </div>
    </footer>
  )
}
