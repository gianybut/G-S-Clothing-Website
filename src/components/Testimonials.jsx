import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Fashion Blogger',
    avatar: '👩‍🦰',
    rating: 5,
    text: "I've completely transformed my wardrobe with G&S pieces. The quality is exceptional, and knowing my clothes are sustainable makes me feel amazing. The organic cotton tees are the softest I've ever owned!",
  },
  {
    id: 2,
    name: 'James Chen',
    role: 'Sustainability Advocate',
    avatar: '👨‍💼',
    rating: 5,
    text: "Finally, a brand that walks the talk. The transparency in their supply chain is refreshing. I've visited their partner factories, and the commitment to fair labor practices is genuine.",
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Yoga Instructor',
    avatar: '👩‍🦱',
    rating: 5,
    text: "The bamboo activewear is a game-changer! Breathable, comfortable, and holds up beautifully wash after wash. My students always ask where I get my outfits from.",
  },
  {
    id: 4,
    name: 'Michael Thompson',
    role: 'Environmental Scientist',
    avatar: '👨‍🔬',
    rating: 5,
    text: "As someone who studies environmental impact, I appreciate G&S's data-driven approach to sustainability. Their carbon offset program and water conservation efforts are truly impressive.",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="about" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-teal-400 text-sm font-semibold tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
            Loved by <span className="gradient-text">Conscious Shoppers</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Don't just take our word for it. Hear from our community of 
            sustainable fashion enthusiasts.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-3xl p-8 md:p-12"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-teal-500/30 mb-6" />

              {/* Testimonial Text */}
              <p className="text-xl md:text-2xl text-slate-200 leading-relaxed mb-8">
                "{testimonials[currentIndex].text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-500 to-amber-500 flex items-center justify-center text-2xl">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-slate-400 text-sm">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-teal-400 w-8'
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-slate-500 text-sm mb-6">Trusted by conscious consumers worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {['⭐ 4.9/5 Rating', '📦 50K+ Orders', '🌍 120+ Countries', '♻️ Zero Waste'].map(
              (badge, index) => (
                <span key={index} className="text-lg">{badge}</span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
