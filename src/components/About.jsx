import { motion } from 'framer-motion'
import { Leaf, Recycle, Heart, Globe } from 'lucide-react'

const values = [
  {
    icon: Leaf,
    title: 'Organic Materials',
    description: 'Every piece is made with GOTS certified organic cotton, linen, and hemp.',
  },
  {
    icon: Recycle,
    title: 'Circular Design',
    description: 'Designed for longevity. When you\'re done, we\'ll recycle it for you.',
  },
  {
    icon: Heart,
    title: 'Fair Labor',
    description: 'Fair wages and safe conditions for every person who makes our clothes.',
  },
  {
    icon: Globe,
    title: 'Carbon Neutral',
    description: 'We offset 100% of our carbon emissions through verified programs.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] bg-stone-200"
          >
            <div className="absolute bottom-8 right-8 bg-white p-6 max-w-xs">
              <p className="text-sm text-neutral-600 leading-relaxed">
                "Fashion shouldn't cost the earth. We believe in creating beautiful 
                clothes that are kind to people and planet."
              </p>
              <p className="text-xs text-neutral-400 mt-3">— Founders of G&S</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm tracking-widest text-neutral-500 mb-4">OUR STORY</p>
            <h2 className="text-3xl sm:text-4xl font-light mb-6">
              Greatness Through
              <br />
              Sustainability
            </h2>
            <div className="space-y-4 text-neutral-600 mb-8">
              <p>
                Founded in 2020, G&S was born from a simple belief: that fashion 
                can be both beautiful and responsible. We create timeless pieces 
                designed to last, using only the most sustainable materials.
              </p>
              <p>
                Every garment we make tells a story of ethical craftsmanship, 
                from the organic farms where our materials are grown to the 
                fair-trade facilities where they're sewn.
              </p>
            </div>
            <a
              href="#"
              className="inline-block border-b border-neutral-900 pb-1 text-sm font-medium hover:text-neutral-600 hover:border-neutral-600 transition-colors"
            >
              Learn More About Us
            </a>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-white border border-neutral-200 flex items-center justify-center">
                <value.icon size={20} className="text-neutral-700" />
              </div>
              <h3 className="font-medium mb-2">{value.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 pt-12 border-t border-neutral-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '100%', label: 'Organic Materials' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '0', label: 'Waste to Landfill' },
              { value: '12', label: 'Partner Factories' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-3xl sm:text-4xl font-light mb-1">{stat.value}</p>
                <p className="text-sm text-neutral-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
