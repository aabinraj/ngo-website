import ScrollReveal from '../ui/ScrollReveal'
import SectionTitle from '../ui/SectionTitle'
import { Link } from 'react-router-dom'
import about1 from '../../assets/about/about1.jpg'
import heroImg1 from '../../assets/hero/home.jpg'

const certs = [
  'Government NGO', 'Societies Registration Act, 1860',
  'Women Empowerment', 'Uttar Pradesh Operations', 'Direct-Action NGO',
]

export default function About() {
  return (
    <section className="bg-primary py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle label="Who We Are" title="Get To Know She Can Foundation" light />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: image collage */}
          <ScrollReveal direction="left">
            <div className="relative h-96">
              <img src={about1} alt="women empowerment volunteers"
                className="absolute top-0 left-0 w-3/4 h-72 object-cover rounded-2xl shadow-lg" />
              <img src={heroImg1} alt="community support"
                className="absolute bottom-0 right-0 w-2/3 h-56 object-cover rounded-2xl shadow-xl border-4 border-white" />
              <div className="absolute top-4 right-4 bg-accent text-primary font-heading font-bold text-sm px-4 py-2 rounded-full shadow">
                Registered NGO
              </div>
            </div>
          </ScrollReveal>

          {/* Right: text + certs */}
          <ScrollReveal direction="right" delay={0.2}>
            <h3 className="font-heading font-bold text-2xl text-white mb-4">
              Building Equity Through Direct Action
            </h3>
            <p className="text-white/70 leading-relaxed mb-4">
              She Can Foundation is a government-registered non-profit under the
              Indian Societies Registration Act of 1860. The foundation works to
              dismantle barriers that prevent women and girls from achieving social
              equality and financial independence.
            </p>
            <blockquote className="border-l-4 border-accent pl-4 italic text-white font-medium mb-6">
              "Every woman deserves the opportunity, resources, and support to thrive."
            </blockquote>
            <div className="flex flex-wrap gap-2 mb-8">
              {certs.map(c => (
                <span key={c}
                  className="bg-white/10 text-white border border-white/20 rounded-full px-4 py-1 text-xs font-semibold">
                  {c}
                </span>
              ))}
            </div>
            <Link to="/about"
              className="bg-accent text-primary font-semibold px-7 py-3 rounded-full hover:bg-accent/90 transition-colors inline-block">
              Our Full Story
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
