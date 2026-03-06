import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Are you licensed and insured?",
    answer: "Yes, US Tree Removal is fully licensed and carries comprehensive liability and workers' compensation insurance. We prioritize the safety of our crew and your property above all else."
  },
  {
    question: "How do you determine the cost of tree removal?",
    answer: "Pricing depends on several factors: the height of the tree, its proximity to structures (power lines, houses), the complexity of the rigging required, and whether you want stump grinding included."
  },
  {
    question: "Do I need to be home for the estimate?",
    answer: "Not necessarily. As long as we have access to the yard, we can perform the inspection and email or text you the quote. However, meeting in person allows us to discuss specific concerns you might have."
  },
  {
    question: "What happens to the wood after removal?",
    answer: "We typically haul away all debris and wood. However, if you would like to keep the wood for firewood, we can cut it into manageable logs for you at no extra charge."
  },
  {
    question: "Do you offer emergency storm damage services?",
    answer: "Yes, we provide 24/7 emergency response for storm-damaged trees that pose an immediate threat to your home or safety in the Dearborn area."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary mb-6">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="text-primary font-bold text-sm uppercase tracking-widest mb-4">Common Questions</h2>
          <h3 className="text-4xl font-display font-bold text-slate-900">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all hover:shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-bold text-slate-900 pr-8">{faq.question}</span>
                <div className={`flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
