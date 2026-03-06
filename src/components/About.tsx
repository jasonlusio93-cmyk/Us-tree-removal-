import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Users, Clock } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Customer Rating', value: '5.0', icon: Award },
    { label: 'Locally Owned', value: '100%', icon: Users },
    { label: 'Safe Operations', value: 'Verified', icon: CheckCircle2 },
    { label: 'Emergency Response', value: '24/7', icon: Clock },
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1590133322350-be29c0ed90ce?q=80&w=2069&auto=format&fit=crop"
                alt="Tree removal team at work"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <Award className="text-primary w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Quality Guaranteed</p>
                  <p className="text-xl font-bold text-slate-900">5-Star Service</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">About US Tree Removal</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 leading-tight">
              Locally Owned, Safety Focused, <span className="text-primary">Quality Driven</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              At US Tree Removal, we believe that professional tree care is an investment in your property's 
              safety and beauty. As a locally owned company in Dearborn, MI, we value honesty, 
              integrity, and meticulous attention to detail.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                'Fully Licensed and Insured for your protection',
                'State-of-the-art equipment for maximum safety',
                'Transparent pricing with no hidden fees',
                'Environmentally conscious disposal practices'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary-light w-5 h-5 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 mb-3">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
