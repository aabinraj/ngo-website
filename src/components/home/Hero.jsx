import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
 
const slides = [
  {
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1400&q=80',
    alt:   'Girls studying together',
  },
  {
    image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1400&q=80',
    alt:   'Women and community volunteers',
  },
  {
    image: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=1400&q=80',
    alt:   'Girls education program',
  },
]
 
export default function Hero() {
  const [index, setIndex] = useState(0)
 
  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % slides.length), 4500)
    return () => clearInterval(t)
  }, [])
 
  return (
    /* Fixed-height hero — no overflow, no layout shift */
    <section className="relative w-full h-screen max-h-[100svh] overflow-hidden bg-primary flex items-center">
 
      {/* Slideshow — absolutely fills the container */}
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={slides[index].image}
          alt={slides[index].alt}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1,  scale: 1    }}
          exit={{    opacity: 0,  scale: 0.98 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
 
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
 
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-block bg-accent/20 border border-accent/40 text-accent text-sm font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6"
        >
          She Can Foundation
        </motion.span>
 
        <motion.h1
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="font-heading font-bold text-5xl md:text-7xl leading-tight mb-6"
        >
          Empowering Women &amp; Girls<br />
          <span className="text-accent">Through Dignity, Education &amp; Livelihoods</span>
        </motion.h1>
 
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10"
        >
          A government-registered NGO working in India to help marginalized
          women and girls access healthcare, education, crisis support, and financial independence.
        </motion.p>
 
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/donate"
            className="bg-accent text-primary font-bold px-8 py-4 rounded-xl hover:bg-accent/90 transition-colors"
          >
            Donate Now
          </Link>
          <Link
            to="/volunteers"
            className="border border-white/40 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
          >
            Become a Volunteer
          </Link>
        </motion.div>
      </div>
 
      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'bg-accent w-6' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  )
}
