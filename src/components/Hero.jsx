import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-neutral-50">
      {/* Main Hero */}
      <div className="relative h-[85vh] min-h-[600px] overflow-hidden mt-24">
        {/* Background Image */}
        <img
          src="/images/Coords (Sleeveless)/FullSizeRender.HEIC"
          alt="Sustainable fashion"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-sm tracking-widest text-white mb-4"
              >
                SPRING / SUMMER 2026
              </motion.p>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-light leading-tight mb-6 text-white"
              >
                Timeless
                <br />
                <span className="font-normal">Essentials</span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/90 text-lg mb-8 max-w-md"
              >
                Sustainable fashion designed to last. Made with organic materials 
                and ethical practices.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2 bg-neutral-900 text-white px-8 py-4 text-sm tracking-wide hover:bg-neutral-800 transition-colors"
                >
                  Shop Women
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2 border border-neutral-900 px-8 py-4 text-sm tracking-wide hover:bg-neutral-900 hover:text-white transition-colors"
                >
                  Shop Men
                  <ArrowRight size={16} />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Strip */}
      <div className="border-t border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-neutral-200">
            {[
              { title: 'Free Shipping', desc: 'On orders $100+' },
              { title: 'Sustainable', desc: '100% organic materials' },
              { title: 'Easy Returns', desc: '30-day return policy' },
              { title: 'Ethical', desc: 'Fair trade certified' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="py-6 px-4 text-center"
              >
                <p className="text-sm font-medium text-neutral-900">{feature.title}</p>
                <p className="text-xs text-neutral-500 mt-1">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
