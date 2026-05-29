import { motion } from 'framer-motion'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionTitle from '../components/ui/SectionTitle'

const timeline = [
  { year: 'Legal', event: 'Registered as a Government NGO under the Indian Societies Registration Act of 1860.' },
  { year: 'Vision', event: 'A world where every woman has the opportunity, resources, and support to thrive.' },
  { year: 'Mission', event: 'Provide tangible support, vocational training, and advocacy for women in crisis or poverty.' },
  { year: 'Action', event: 'Directly execute community programs, resource drives, volunteer networks, and awareness campaigns.' },
  { year: 'Reach', event: 'Operate primarily in India, with strong operational nodes across Uttar Pradesh.' },
]

export default function About() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 bg-primary text-white min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-6 py-16">
        <SectionTitle
          label="Our Story"
          title="About She Can Foundation"
          subtitle="A government-registered non-profit dedicated to the social and economic empowerment of marginalized women and girls."
          light
        />

        <div className="relative mt-16">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-accent/30" />
          {timeline.map((item, i) => (
            <ScrollReveal key={item.year} direction="left" delay={i * 0.1}>
              <div className="relative flex gap-6 mb-10 pl-16">
                <div className="absolute left-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center font-heading font-bold text-primary text-xs">
                  {item.year}
                </div>
                <div className="bg-white/10 rounded-2xl p-5 shadow-sm border border-white/10 flex-1">
                  <p className="text-white font-medium">{item.event}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </motion.main>
  )
}
