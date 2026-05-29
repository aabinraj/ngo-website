import CountUpModule from 'react-countup'
const CountUp = CountUpModule.default || CountUpModule
import { useInView } from 'react-intersection-observer'
import { Users, MapPin, Heart, BookOpen } from 'lucide-react'
import ScrollReveal from '../ui/ScrollReveal'
import SectionTitle from '../ui/SectionTitle'

const stats = [
  { icon: Users,    end: 200,   suffix: '+',  label: 'Youth Volunteers & Interns' },
  { icon: MapPin,   end: 3,     suffix: '+',  label: 'Uttar Pradesh Hubs' },
  { icon: Heart,    end: 50000, suffix: '+',  label: 'Women & Girls Reached' },
  { icon: BookOpen, end: 6,     suffix: '',   label: 'Core Interventions' },
]

export default function ImpactStats() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section ref={ref} className="bg-primary py-12">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Our Impact"
          title="Numbers That Speak"
          light
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <ScrollReveal key={i} direction="up" delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors">
                  <Icon size={36} className="text-accent mx-auto mb-4" />
                  <p className="text-4xl font-heading font-bold text-accent">
                    {inView
                      ? <CountUp end={s.end} duration={2.5} separator="," suffix={s.suffix} />
                      : <span>0</span>}
                  </p>
                  <p className="text-white/60 text-sm mt-2 font-medium">{s.label}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
