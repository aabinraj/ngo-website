import { motion } from 'framer-motion'
import ScrollReveal from '../components/ui/ScrollReveal'

const posts = [
  {
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80',
    tag: 'Education',
    date: 'April 12, 2025',
    title: 'Why Girls Education Needs Dignity Support',
    excerpt: 'Period poverty can push girls out of school. She Can Foundation works with families and communities to keep girls learning with confidence.',
    author: 'She Can Team',
  },
  {
    img: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&q=80',
    tag: 'Health',
    date: 'March 28, 2025',
    title: 'Inside a Dignity Kit Distribution Drive',
    excerpt: 'Sanitary pads, hygiene essentials, and open conversations can change how women and girls experience health and mobility.',
    author: 'Community Team',
  },
  {
    img: 'https://images.unsplash.com/photo-1556484687-30636164638b?w=600&q=80',
    tag: 'Livelihood',
    date: 'March 10, 2025',
    title: 'Vocational Training as a Path to Independence',
    excerpt: 'Economic dependence is a major barrier to safety and equality. Skill-based training helps women build confidence and income.',
    author: 'Program Team',
  },
  {
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80',
    tag: 'Volunteers',
    date: 'February 20, 2025',
    title: 'Youth Volunteers Powering Women-Led Change',
    excerpt: 'Students and young professionals support HR, telecalling, data, outreach, and virtual fundraising across India.',
    author: 'She Can Team',
  },
  {
    img: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&q=80',
    tag: 'Advocacy',
    date: 'January 15, 2025',
    title: 'Talking About Gender Equity in Everyday Spaces',
    excerpt: 'Awareness campaigns help communities question discrimination and build safer, more equal environments for women.',
    author: 'Advocacy Team',
  },
  {
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
    tag: 'Crisis Support',
    date: 'December 5, 2024',
    title: 'Building a Safety Net for Women in Crisis',
    excerpt: 'Immediate support, referrals, and resource access can help women navigate emergencies with dignity and care.',
    author: 'Support Team',
  },
]

const tagColors = {
  Education: 'bg-amber-100 text-amber-700',
  Health: 'bg-red-100 text-red-700',
  Livelihood: 'bg-green-100 text-green-700',
  Volunteers: 'bg-purple-100 text-purple-700',
  Advocacy: 'bg-pink-100 text-pink-700',
  'Crisis Support': 'bg-blue-100 text-blue-700',
}

export default function Blog() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 bg-primary text-white min-h-screen"
    >
      <div className="py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_60%,#F59E0B_0%,transparent_60%)]" />
        <div className="relative max-w-3xl mx-auto">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">Stories & Insights</span>
          <h1 className="font-heading font-bold text-5xl mt-3 mb-5">Our Blog</h1>
          <p className="text-white/70 text-lg">Stories from the field, youth volunteers, and women empowerment campaigns.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <ScrollReveal key={post.title} delay={i * 0.08}>
              <article className="bg-white/10 rounded-2xl border border-white/10 overflow-hidden hover:bg-white/[0.14] transition-colors group cursor-pointer">
                <div className="overflow-hidden h-48">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${tagColors[post.tag]}`}>
                      {post.tag}
                    </span>
                    <span className="text-white/45 text-xs">{post.date}</span>
                  </div>
                  <h2 className="font-heading font-bold text-lg text-white leading-snug mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <p className="text-xs text-white/45 font-medium">By {post.author}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </motion.main>
  )
}
