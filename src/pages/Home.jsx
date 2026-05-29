import { motion } from 'framer-motion'
import Hero         from '../components/home/Hero'
import ImpactStats   from '../components/home/ImpactStats'
import About         from '../components/home/About'
import Programs      from '../components/home/Programs'
import Testimonials  from '../components/home/Testimonials'
import DonateCTA     from '../components/home/DonateCTA'

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
    >
      <Hero />
      <ImpactStats />
      <About />
      <Programs />
      <Testimonials />
      <DonateCTA />
    </motion.main>
  )
}
