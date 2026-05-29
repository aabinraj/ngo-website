import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Users } from 'lucide-react'
import ScrollReveal from '../ui/ScrollReveal'
import SectionTitle from '../ui/SectionTitle'
import { teamMembers } from '../../data/team'

function VolunteerCard({ v }) {
  const cardRef = useRef(null)

  const onMove = (e) => {
    const r = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 18
    const y = ((e.clientY - r.top)  / r.height - 0.5) * -18
    cardRef.current.style.transform =
      `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) scale(1.03)`
  }
  const onLeave = () => {
    cardRef.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)'
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove} onMouseLeave={onLeave}
      className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 transition-transform duration-200 cursor-default"
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      <img src={v.img} alt={v.name}
        className="w-20 h-20 rounded-full mx-auto object-cover mb-4 border-4 border-accent/20" />
      <h4 className="font-heading font-bold text-primary">{v.name}</h4>
      <p className="text-muted text-sm mt-1">{v.role}</p>
      <div className="flex justify-center gap-3 mt-4">
        {v.linkedin && (
          <a href={v.linkedin} target="_blank" rel="noreferrer"
            className="text-muted hover:text-primary transition-colors">
            <ExternalLink size={18} />
          </a>
        )}
        {v.instagram && (
          <a href={v.instagram} target="_blank" rel="noreferrer"
            className="text-muted hover:text-accent transition-colors">
            <Users size={18} />
          </a>
        )}
      </div>
    </div>
  )
}

export default function VolunteerCTA() {
  return (
    <section className="bg-primary py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle label="Join Us" title="Meet Our Volunteers"
          subtitle="200+ changemakers across 28 states" light />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {teamMembers.slice(0, 4).map((v, i) => (
            <ScrollReveal key={i} direction="up" delay={i * 0.1}>
              <VolunteerCard v={v} />
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center">
          <Link to="/volunteers"
            className="bg-accent text-primary font-bold px-10 py-4 rounded-full hover:bg-accent/90 transition-colors text-base">
            Become a Volunteer
          </Link>
        </div>
      </div>
    </section>
  )
}