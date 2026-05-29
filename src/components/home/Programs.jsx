import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ScrollReveal from '../ui/ScrollReveal'
import SectionTitle from '../ui/SectionTitle'
import { Link } from 'react-router-dom'
import { programs } from '../../data/programs'

export default function Programs() {
  return (
    <section className="bg-primary py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="What We Do"
          title="Our Core Interventions"
          subtitle="Focused action across menstrual health, education, livelihood training, advocacy, and crisis support"
          light
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((p, i) => {
            const Icon = p.icon
            const pct = Math.round((p.raised / p.goal) * 100)
            return (
              <ScrollReveal key={p.id} direction="up" delay={i * 0.08}>
                <div className="group bg-surface rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

                  {/* Image with zoom on hover */}
                  <div className="overflow-hidden h-48 bg-gray-100">
                    <img src={p.img} alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>

                  <div className="p-6">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold mb-3 ${p.color}`}>
                      <Icon size={16} /> {p.title}
                    </div>
                    <p className="text-muted text-sm leading-relaxed mb-4">{p.desc}</p>

                    {/* Animated progress bar */}
                    <div className="bg-gray-100 rounded-full h-2">
                      <motion.div
                        className="bg-accent h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted mt-1">
                      <span>Rs. {p.raised.toLocaleString()} raised</span>
                      <span>{pct}%</span>
                    </div>

                    <Link to="/programs"
                      className="inline-flex items-center gap-1 text-accent font-semibold text-sm mt-4 hover:gap-3 transition-all">
                      Learn More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
