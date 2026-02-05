import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    id: 1,
    name: 'Coords (Sleeveless)',
    description: 'Sleeveless coordinate sets',
    image: '/images/Coords (Sleeveless)/FullSizeRender.HEIC',
    href: '#coords-sleeveless',
  },
  {
    id: 2,
    name: 'Tube Tops',
    description: 'Trendy tube top collection',
    image: '/images/Tube Tops/FullSizeRender.HEIC',
    href: '#tube-tops',
  },
  {
    id: 3,
    name: 'Sweatshirts',
    description: 'Cozy sustainable sweatshirts',
    image: '/images/Sweatshirts /FullSizeRender.HEIC',
    href: '#sweatshirts',
  },
]

export default function Categories({ id }) {
  return (
    <section id={id} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-light mb-4">Shop by Category</h2>
          <p className="text-neutral-500 max-w-md mx-auto">
            Explore our curated collections of sustainable fashion
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.a
              key={category.id}
              href={category.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group block"
            >
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-neutral-100">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                
                {/* Hover CTA */}
                <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <span className="inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-medium">
                    Shop Now
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
              
              <h3 className="text-lg font-medium mb-1">{category.name}</h3>
              <p className="text-sm text-neutral-500">{category.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
