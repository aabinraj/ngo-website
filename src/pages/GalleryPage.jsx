import { useMemo, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import Masonry from 'react-masonry-css'
import { X } from 'lucide-react'
import SectionTitle from '../components/ui/SectionTitle'
import { galleryImages } from '../data/gallery'

const categories = ['All', 'Education', 'Health', 'Awareness', 'Livelihood', 'Volunteers']
const breakpoints = { default: 3, 1024: 2, 640: 1 }

export default function GalleryPage() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => (
    active === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.cat === active)
  ), [active])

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
          label="Our Moments"
          title="Gallery"
          subtitle="Field moments from dignity drives, menstrual health workshops, education support, livelihood sessions, and volunteer action."
          light
        />

        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
                active === category
                  ? 'bg-accent text-primary border-accent'
                  : 'bg-white/10 border-white/10 text-white/75 hover:text-white hover:border-accent/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <LayoutGroup>
          <Masonry
            breakpointCols={breakpoints}
            className="flex gap-4"
            columnClassName="flex flex-col gap-4"
          >
            <AnimatePresence>
              {filtered.map((img) => (
                <motion.button
                  key={img.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelected(img)}
                  className="relative break-inside-avoid cursor-pointer group overflow-hidden rounded-xl text-left"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-primary/80 px-3 py-1 text-xs font-semibold text-accent backdrop-blur">
                    {img.cat}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-4 pt-16">
                    <p className="text-sm font-medium text-white">{img.alt}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </Masonry>
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="w-full rounded-2xl object-contain max-h-[75vh]"
              />
              <p className="text-white/80 text-center mt-4 font-medium">{selected.alt}</p>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full"
                aria-label="Close gallery image"
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  )
}
