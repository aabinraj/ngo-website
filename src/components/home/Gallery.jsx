import { useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import Masonry from 'react-masonry-css'
import { X } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import { galleryImages } from '../../data/gallery'

const cats = ['All', 'Education', 'Health', 'Awareness', 'Livelihood', 'Volunteers']
const breakpoints = { default: 3, 1024: 2, 640: 1 }

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = active === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.cat === active)

  return (
    <section className="bg-primary py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle label="Our Moments" title="Gallery" light />

        {/* Category filter buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all
                ${active === c
                  ? 'bg-accent text-primary border border-accent/30'
                  : 'bg-white border border-gray-200 text-muted hover:border-primary hover:text-primary'}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <LayoutGroup>
          <Masonry
            breakpointCols={breakpoints}
            className="flex gap-4"
            columnClassName="flex flex-col gap-4"
          >
            <AnimatePresence>
              {filtered.map(img => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelected(img)}
                  className="cursor-pointer overflow-hidden rounded-xl group"
                >
                  <img src={img.src} alt={img.alt} loading="lazy"
                    className="w-full object-cover group-hover:scale-105 group-hover:opacity-90 transition-all duration-300"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </Masonry>
        </LayoutGroup>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
              onClick={() => setSelected(null)}
            >
              <motion.img
                src={selected.src} alt={selected.alt}
                initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
                className="max-w-4xl max-h-[90vh] object-contain rounded-2xl"
                onClick={e => e.stopPropagation()}
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full"
              >
                <X size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
