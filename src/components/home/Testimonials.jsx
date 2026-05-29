import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useCallback } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'

const testimonials = [
  {
    quote: "The dignity kit and menstrual health session helped my daughter stay confident and continue school without shame.",
    name: "Sunita Devi", location: "Kanpur, Uttar Pradesh", role: "Parent"
  },
  {
    quote: "Volunteering with She Can Foundation gave me real training, empathy, and a chance to support women directly.",
    name: "Anshika", location: "Noida, Uttar Pradesh", role: "Volunteer"
  },
  {
    quote: "Their livelihood training gave me the confidence to start earning and make decisions for my family.",
    name: "Meena", location: "Ghaziabad, Uttar Pradesh", role: "Program Participant"
  },
]

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  )

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <section className="bg-primary py-24">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle label="Voices" title="What People Say" light />

        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {testimonials.map((t, i) => (
              <div key={i} className="min-w-full px-4 text-center">
                <Quote className="text-accent mx-auto mb-6" size={40} />
                <p className="text-white/90 text-xl font-heading leading-relaxed italic mb-8">
                  "{t.quote}"
                </p>
                <p className="text-accent font-bold">{t.name}</p>
                <p className="text-white/50 text-sm mt-1">{t.role} - {t.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prev / Next arrows */}
        <div className="flex justify-center gap-4 mt-10">
          <button onClick={prev}
            className="bg-white/10 hover:bg-accent hover:text-primary text-white p-3 rounded-full transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button onClick={next}
            className="bg-white/10 hover:bg-accent hover:text-primary text-white p-3 rounded-full transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
