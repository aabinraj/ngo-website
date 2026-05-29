import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Award, HandHeart, Network, TrendingUp } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionTitle from '../components/ui/SectionTitle'
import { teamMembers } from '../data/team'

const perks = [
  { icon: HandHeart, title: 'Make Real Impact', desc: 'Support dignity, education, and livelihood programs for women and girls.' },
  { icon: Award, title: 'Structured Experience', desc: 'Gain formal non-profit exposure through practical campaign and operations work.' },
  { icon: Network, title: 'Youth Network', desc: 'Join interns and volunteers working across HR, outreach, data, and fundraising.' },
  { icon: TrendingUp, title: 'Skill Development', desc: 'Build leadership, empathy, communication, and project management skills.' },
]

const roles = [
  'Human Resources',
  'Telecalling',
  'Data Analysis',
  'Virtual Fundraising',
  'Community Outreach',
  'Business Development',
]

function VolunteerCard({ member }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center">
      <img
        src={member.img}
        alt={member.name}
        className="mx-auto mb-4 h-24 w-24 rounded-full border-4 border-accent/25 object-cover"
      />
      <h3 className="font-heading text-lg font-bold text-white">{member.name}</h3>
      <p className="mt-1 text-sm text-white/60">{member.role}</p>
    </div>
  )
}

export default function Volunteers() {
  const { register, handleSubmit, reset } = useForm()
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 700))
    setSent(true)
    reset()
    setLoading(false)
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 bg-primary text-white min-h-screen"
    >
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
          <div>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Join Us</span>
            <h1 className="font-heading font-bold text-5xl mt-3 mb-5">Become a Volunteer</h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Give your time, talent, and heart. Help us carry dignity kits, menstrual health awareness, education support, and livelihood opportunities to women and girls.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {teamMembers.map((member) => (
              <VolunteerCard key={`${member.name}-${member.role}`} member={member} />
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-16">
        <SectionTitle label="Why Volunteer?" title="What You Gain" light />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {perks.map((perk, i) => {
            const Icon = perk.icon
            return (
              <ScrollReveal key={perk.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">{perk.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{perk.desc}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal direction="left">
            <h2 className="font-heading font-bold text-3xl text-white mb-4">Ready to join?</h2>
            <p className="text-white/65 mb-6">
              Fill out the form and our team will reach out with next steps.
            </p>
            <ul className="space-y-3">
              {roles.map((role) => (
                <li key={role} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  {role}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            {sent ? (
              <div className="rounded-2xl border border-green-400/30 bg-green-400/10 p-10 text-center">
                <p className="text-2xl font-heading font-bold text-green-300 mb-2">You're in!</p>
                <p className="text-green-100/80">We'll contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border border-white/10 bg-white/10 p-8 space-y-5">
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Full Name</label>
                  <input {...register('name', { required: true })} className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Email</label>
                  <input type="email" {...register('email', { required: true })} className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Phone</label>
                  <input type="tel" {...register('phone')} className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition" placeholder="+91 00000 00000" />
                </div>
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Preferred Role</label>
                  <select {...register('role')} className="w-full border border-white/10 bg-primary rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition">
                    {roles.map((role) => <option key={role}>{role}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Why do you want to volunteer?</label>
                  <textarea rows={3} {...register('reason')} className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition resize-none" placeholder="Tell us a little about yourself..." />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-accent text-primary font-bold py-4 rounded-xl hover:bg-accent/90 transition-colors disabled:opacity-50">
                  {loading ? 'Submitting...' : 'Register as Volunteer'}
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </motion.main>
  )
}
