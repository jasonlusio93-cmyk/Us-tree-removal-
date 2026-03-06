import React from 'react';
import { motion } from 'motion/react';
import { TreePine, Scissors, Shovel, Zap, Trash2 } from 'lucide-react';

const services = [
  {
    title: 'Tree Removal',
    description: 'Safe and efficient removal of dead, diseased, or hazardous trees from your property.',
    icon: TreePine,
  },
  {
    title: 'Tree Trimming',
    description: 'Professional pruning to enhance tree health, safety, and aesthetic appeal.',
    icon: Scissors,
  },
  {
    title: 'Shrub Trimming',
    description: 'Expert shaping and maintenance of shrubs and hedges for a manicured landscape.',
    icon: Shovel,
  },
  {
    title: 'Stump Grinding',
    description: 'Complete removal of unsightly stumps to clear space for new growth or landscaping.',
    icon: Trash2,
  },
  {
    title: 'Emergency Services',
    description: '24/7 rapid response for storm damage and urgent tree hazards in Dearborn.',
    icon: Zap,
    highlight: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Comprehensive Tree Care Solutions
          </h3>
          <p className="text-lg text-slate-600">
            From routine maintenance to complex removals, our team uses state-of-the-art 
            equipment to ensure the best results for your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-8 rounded-3xl border transition-all duration-300 group ${
                service.highlight 
                  ? 'bg-primary border-primary text-white shadow-2xl shadow-primary/20' 
                  : 'bg-slate-50 border-slate-100 hover:border-primary/20 hover:bg-white hover:shadow-xl'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                service.highlight ? 'bg-white/20' : 'bg-primary/10 text-primary'
              }`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
              <p className={service.highlight ? 'text-white/80' : 'text-slate-600'}>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
