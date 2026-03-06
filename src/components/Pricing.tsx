import React from 'react';
import { motion } from 'motion/react';
import { Check, Info } from 'lucide-react';

const pricingPlans = [
  {
    service: 'Tree Trimming',
    price: 'Starting at $150',
    features: [
      'Deadwood removal',
      'Structural pruning',
      'Safety clearance',
      'Debris cleanup included'
    ],
    note: 'Price varies by tree size and complexity.'
  },
  {
    service: 'Tree Removal',
    price: 'Starting at $450',
    features: [
      'Complete tree takedown',
      'Safe rigging & lowering',
      'Log removal available',
      'Site cleanup'
    ],
    note: 'Final quote depends on height and location.',
    popular: true
  },
  {
    service: 'Stump Grinding',
    price: 'Starting at $100',
    features: [
      'Grinding below grade',
      'Surface root removal',
      'Mulch backfilling',
      'Ready for replanting'
    ],
    note: 'Based on stump diameter.'
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Transparent Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Estimated Service Costs
          </h3>
          <p className="text-lg text-slate-600">
            While every job is unique, we believe in transparent estimates. Contact us for a 
            <span className="font-bold text-primary"> free on-site quote</span> for exact pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.service}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border transition-all duration-300 ${
                plan.popular 
                  ? 'border-primary bg-slate-50 shadow-xl scale-105 z-10' 
                  : 'border-slate-100 bg-white hover:border-primary/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Requested
                </div>
              )}
              
              <h4 className="text-xl font-bold text-slate-900 mb-2">{plan.service}</h4>
              <div className="text-3xl font-display font-bold text-primary mb-6">{plan.price}</div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="w-5 h-5 text-primary-light flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-400 italic">
                <Info className="w-4 h-4 flex-shrink-0" />
                {plan.note}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            * All prices are estimates. Final cost is determined after a physical inspection of the property.
          </p>
        </div>
      </div>
    </section>
  );
}
