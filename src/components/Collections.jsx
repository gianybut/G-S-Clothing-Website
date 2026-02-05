import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const collections = [
  {
    id: 1,
    name: 'Spring Collection',
    description: 'Light, breathable pieces for warmer days',
    image: '/images/Coords (Sleeveless)/FullSizeRender.HEIC',
  },
  {
    id: 2,
    name: 'Sustainable Styles',
    description: 'Our core collection of eco-friendly pieces',
    image: '/images/Sweatshirts /FullSizeRender.HEIC',
  },
  {
    id: 3,
    name: 'Urban Collection',
    description: 'Modern styles for city living',
    image: '/images/Tube Tops/FullSizeRender.HEIC',
  },
]

export default function Collections({ id }) {
  return (
    <section id={id || "collections"} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-light mb-4">Collections</h2>
          <p className="text-neutral-500 max-w-md mx-auto">
            Explore our curated collections of sustainable fashion
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-neutral-100">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
              
              <h3 className="text-lg font-medium mb-1">{collection.name}</h3>
              <p className="text-sm text-neutral-500">{collection.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
