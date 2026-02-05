import { motion } from 'framer-motion'
import { Leaf, Recycle, Droplets, Wind, Heart, Globe } from 'lucide-react'

const initiatives = [
  {
    icon: Leaf,
    title: '100% Organic Materials',
    description: 'All fabrics are GOTS certified organic, free from harmful chemicals and pesticides.',
    stat: '100%',
    statLabel: 'Organic',
  },
  {
    icon: Recycle,
    title: 'Zero Waste Production',
    description: 'Our circular manufacturing process eliminates 95% of production waste.',
    stat: '95%',
    statLabel: 'Waste Reduced',
  },
  {
    icon: Droplets,
    title: 'Water Conservation',
    description: 'Advanced dyeing technology uses 80% less water than traditional methods.',
    stat: '80%',
    statLabel: 'Less Water',
  },
  {
    icon: Wind,
    title: 'Carbon Neutral',
    description: 'We offset all emissions and run facilities on 100% renewable energy.',
    stat: '0',
    statLabel: 'Net Emissions',
  },
  {
    icon: Heart,
    title: 'Fair Trade Certified',
    description: 'All workers receive fair wages, safe conditions, and skill development opportunities.',
    stat: '1500+',
    statLabel: 'Fair Jobs',
  },
  {
    icon: Globe,
    title: 'Community Impact',
    description: '5% of profits fund education and environmental initiatives globally.',
    stat: '5%',
    statLabel: 'To Communities',
  },
]

export default function Sustainability({ id }) {
  return (
    <section id={id || "sustainability"} className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-light mb-4">Our Sustainability</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">
            Every piece we create is made with the environment and our communities in mind. 
            We're committed to transparency and continuous improvement.
          </p>
        </motion.div>

        {/* Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {initiatives.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 border border-neutral-200 hover:border-neutral-300 transition-colors"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-neutral-100 flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-neutral-900" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-medium mb-3">
                {item.title}
              </h3>
              <p className="text-neutral-500 text-sm mb-6 leading-relaxed">
                {item.description}
              </p>

              {/* Stat */}
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-neutral-900">{item.stat}</span>
                <span className="text-xs text-neutral-500 uppercase tracking-wider">
                  {item.statLabel}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-neutral-900 text-white rounded-lg p-12 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-light mb-4">
            Sustainable Fashion Doesn't Have to Compromise on Style
          </h3>
          <p className="text-neutral-300 max-w-2xl mx-auto mb-8">
            Our commitment to sustainability means choosing the best materials, 
            supporting fair labor, and minimizing our environmental impact 
            without ever sacrificing design or quality.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
