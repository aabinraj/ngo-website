import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionTitle from '../components/ui/SectionTitle'

const tiers = [
  { amount: 500, label: 'Rs. 500', impact: 'Helps provide sanitary pads and hygiene essentials for girls.' },
  { amount: 1000, label: 'Rs. 1,000', impact: 'Supports dignity kits for women in low-income communities.' },
  { amount: 2500, label: 'Rs. 2,500', impact: 'Funds a menstrual health awareness workshop.' },
  { amount: 5000, label: 'Rs. 5,000', impact: 'Supports education resources for girls at risk of dropping out.' },
  { amount: 10000, label: 'Rs. 10,000', impact: 'Contributes to livelihood and vocational training for women.' },
]

const whys = [
  'Government-registered NGO under the Indian Societies Registration Act of 1860',
  'Direct-action programs for women and girls in marginalized communities',
  'Focus on health, sanitation, education, livelihoods, advocacy, and crisis support',
  'Youth-powered volunteer and internship operations across India',
]

export default function Donate() {
  const [selected, setSelected] = useState(1000)
  const [custom, setCustom] = useState('')
  const [copied, setCopied] = useState(false)

  const finalAmount = custom ? parseInt(custom) || 0 : selected

  const copyEmail = () => {
    navigator.clipboard.writeText('president@shecanfoundation.org')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 bg-primary text-white min-h-screen"
    >
      <div className="px-6 py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_60%_40%,#F59E0B_0%,transparent_60%)]" />
        <div className="relative max-w-3xl mx-auto">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">Give Back</span>
          <h1 className="font-heading font-bold text-5xl mt-3 mb-5">Make a Donation</h1>
          <p className="text-white/70 text-lg">
            Help She Can Foundation deliver dignity kits, education support, crisis resources, and livelihood training.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionTitle label="Choose Amount" title="Select Your Gift" light />
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {tiers.map((tier) => (
                <button
                  key={tier.amount}
                  onClick={() => { setSelected(tier.amount); setCustom('') }}
                  className={`rounded-xl border-2 px-4 py-3 font-heading font-bold text-lg transition-all ${
                    selected === tier.amount && !custom
                      ? 'border-accent bg-accent text-primary shadow-md scale-105'
                      : 'border-white/10 bg-white/10 text-white hover:border-accent/50'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-white block mb-1">Custom Amount (Rs.)</label>
              <input
                type="number"
                value={custom}
                onChange={(e) => { setCustom(e.target.value); setSelected(null) }}
                placeholder="Enter any amount"
                className="w-full border border-white/10 bg-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
              />
            </div>

            {!custom && selected && (
              <div className="mt-5 bg-accent/10 border border-accent/25 rounded-xl p-4">
                <p className="text-sm text-accent font-medium">
                  {tiers.find((tier) => tier.amount === selected)?.impact}
                </p>
              </div>
            )}

            <div className="mt-10 space-y-3">
              {whys.map((text) => (
                <div key={text} className="flex items-start gap-3 text-sm text-white/65">
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="bg-white/10 rounded-2xl shadow-sm border border-white/10 p-8 space-y-6">
              <h3 className="font-heading font-bold text-2xl text-white">Donation Contact</h3>

              {finalAmount > 0 && (
                <div className="bg-white/10 rounded-xl px-5 py-4">
                  <p className="text-sm text-white/60">Selected Amount</p>
                  <p className="font-heading font-bold text-3xl text-accent mt-1">
                    Rs. {finalAmount.toLocaleString('en-IN')}
                  </p>
                </div>
              )}

              <div className="border border-white/10 rounded-xl p-5 space-y-3">
                <p className="font-semibold text-white text-sm">Email for Donation Details</p>
                <div className="flex items-center justify-between gap-3 bg-primary/40 rounded-lg px-4 py-3">
                  <span className="font-mono text-sm text-white break-all">president@shecanfoundation.org</span>
                  <button onClick={copyEmail} className="text-accent text-xs font-semibold hover:text-accent/70 transition inline-flex items-center gap-1">
                    <Copy size={14} /> {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="border border-white/10 rounded-xl p-5 space-y-2 text-sm">
                <p className="font-semibold text-white">Operational Focus</p>
                <div className="space-y-1 text-white/60">
                  <p>Primary operations: Uttar Pradesh, India</p>
                  <p>Key nodes: Kanpur, Ghaziabad, Noida</p>
                  <p>Remote campaigns and youth engagement: pan-India</p>
                </div>
              </div>

              <p className="text-xs text-white/55 text-center">
                Please email your donation query or receipt to the official address above.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </motion.main>
  )
}
