import { motion } from 'framer-motion'
import { ShieldCheck, Star, FileCheck } from 'lucide-react'
import donateBg from '../../assets/DONATE-BG.png'

export default function DonateCTA() {
  return (
    <section
      className="relative py-36 text-white text-center overflow-hidden"
      style={{
        backgroundImage: `url(${donateBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-primary/80" />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent font-semibold text-sm uppercase tracking-widest mb-4"
        >
          Make A Difference Today
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="font-heading font-bold text-5xl leading-tight mb-6"
        >
          Every Rupee You Donate
          <span className="text-accent block">Creates Real Impact</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/70 text-lg mb-10"
        >
          Your contribution funds dignity kits, menstrual health awareness, education support, and livelihood training.
        </motion.p>

        <motion.a
          href="/donate"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="inline-block bg-accent text-primary font-bold text-lg px-14 py-5 rounded-full animate-pulse2 hover:scale-105 transition-transform"
        >
          Donate Today
        </motion.a>

        <div className="flex flex-wrap justify-center gap-6 mt-10 text-white/50 text-sm">
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} /> Government NGO
          </span>
          <span className="flex items-center gap-2">
            <Star size={16} /> Women-Led Mission
          </span>
          <span className="flex items-center gap-2">
            <FileCheck size={16} /> Transparent Action
          </span>
        </div>
      </div>
    </section>
  )
}
