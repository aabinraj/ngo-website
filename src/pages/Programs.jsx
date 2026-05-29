import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionTitle from '../components/ui/SectionTitle'
import { programs } from '../data/programs'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Programs() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 bg-primary text-white min-h-screen"
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionTitle
          label="What We Do"
          title="Our Interventions"
          subtitle="Direct-action programs that address healthcare, education, livelihood generation, crisis support, and gender equity."
          light
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14"
        >
          {programs.map((program) => {
            const Icon = program.icon
            const pct = Math.round((program.raised / program.goal) * 100)

            return (
              <motion.div
                key={program.id}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 hover:bg-white/[0.14] transition-all"
              >
                <div className="h-48 overflow-hidden bg-white/5">
                  <img
                    src={program.img}
                    alt={program.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-accent/15 px-3 py-1.5 text-sm font-semibold text-accent">
                    <Icon size={16} /> {program.title}
                  </div>
                  <p className="mb-5 text-sm leading-relaxed text-white/70">{program.desc}</p>
                  <div className="h-2 rounded-full bg-white/10">
                    <motion.div
                      className="h-2 rounded-full bg-accent"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-white/55">
                    <span>Rs. {program.raised.toLocaleString()} raised</span>
                    <span>{program.beneficiaries.toLocaleString()}+ helped</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <ScrollReveal>
          <div className="mt-16 rounded-3xl border border-white/10 bg-white/10 p-10 text-center text-white">
            <h3 className="font-heading font-bold text-3xl mb-4">
              Want to support this work?
            </h3>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              Your donation supports dignity kits, awareness seminars, education support, crisis response, and livelihood training.
            </p>
            <a
              href="/donate"
              className="inline-flex items-center gap-2 bg-accent text-primary font-bold px-8 py-4 rounded-xl hover:bg-accent/90 transition-colors"
            >
              Donate to She Can Foundation <ArrowRight size={18} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </motion.main>
  )
}
