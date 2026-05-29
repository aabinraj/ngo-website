import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionTitle from '../components/ui/SectionTitle'

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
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
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionTitle
          label="Get In Touch"
          title="Contact She Can Foundation"
          subtitle="Reach out for partnerships, volunteer roles, community support, or donation queries."
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ScrollReveal direction="left">
            <iframe
              src="https://maps.google.com/maps?q=Kanpur+Uttar+Pradesh&output=embed"
              className="w-full h-72 rounded-2xl mb-6 border border-white/10"
              loading="lazy"
              title="She Can Foundation Uttar Pradesh operations"
            />
            <div className="bg-white/10 border border-white/10 rounded-2xl p-6 space-y-4 text-sm text-white/70">
              <p className="flex gap-3">
                <Mail size={18} className="text-accent flex-shrink-0" />
                president@shecanfoundation.org
              </p>
              <p className="flex gap-3">
                <MapPin size={18} className="text-accent flex-shrink-0" />
                Kanpur, Ghaziabad & Noida, Uttar Pradesh, India
              </p>
              <p className="text-white/55">
                Remote volunteer and internship opportunities are available pan-India.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            {sent ? (
              <div className="bg-green-400/10 border border-green-400/30 rounded-2xl p-10 text-center">
                <p className="text-2xl font-heading font-bold text-green-300 mb-2">Message Sent!</p>
                <p className="text-green-100/80">We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="bg-white/10 border border-white/10 rounded-2xl p-8 space-y-5">
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Full Name</label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                    placeholder="Your full name"
                  />
                  {errors.name && <p className="text-red-300 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Email</label>
                  <input
                    type="email"
                    {...register('email', { required: 'Email is required' })}
                    className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-300 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-white block mb-1">Message</label>
                  <textarea
                    rows={5}
                    {...register('message', { required: 'Message is required' })}
                    className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition resize-none"
                    placeholder="How can we help?"
                  />
                  {errors.message && <p className="text-red-300 text-xs mt-1">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-accent text-primary font-bold py-4 rounded-xl hover:bg-accent/90 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </motion.main>
  )
}
