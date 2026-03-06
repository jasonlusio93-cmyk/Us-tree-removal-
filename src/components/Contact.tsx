import React from 'react';
import { useForm } from 'react-hook-form';
import { Phone, Mail, MapPin, Clock, Send, Star } from 'lucide-react';
import { motion } from 'motion/react';

type FormData = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert('Thank you! We will contact you shortly for your free estimate.');
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-primary-light font-bold text-sm uppercase tracking-widest mb-4">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Ready for a <span className="text-primary-light">Free Estimate?</span>
            </h3>
            <p className="text-lg text-slate-400 mb-12 max-w-lg">
              Contact us today for professional tree services in Dearborn and surrounding areas. 
              Our experts are ready to help you maintain a safe and beautiful landscape.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Phone className="text-primary-light w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Call Us</p>
                  <a href="tel:+13139364140" className="text-2xl font-bold hover:text-primary-light transition-colors">
                    +1 313-936-4140
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <MapPin className="text-primary-light w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Visit Us</p>
                  <p className="text-xl font-bold">14349 W Warren Ave, Dearborn, MI 48126</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Clock className="text-primary-light w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Business Hours</p>
                  <div className="text-slate-200 mt-1">
                    <p>Mon-Fri: 8:00 am - 6:00 pm</p>
                    <p>Sat-Sun: 8:00 am - 4:00 pm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 rounded-3xl bg-white/5 border border-white/10 inline-block">
              <div className="flex items-center gap-4">
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="font-bold text-lg">5.0 Customer Rating</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-10 text-slate-900 shadow-2xl"
            >
              <h4 className="text-2xl font-bold mb-6">Request Your Free Quote</h4>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input
                    {...register('name', { required: true })}
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                  <input
                    {...register('phone', { required: true })}
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="(313) 000-0000"
                  />
                  {errors.phone && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Service Needed</label>
                  <select
                    {...register('service')}
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  >
                    <option>Tree Removal</option>
                    <option>Tree Trimming</option>
                    <option>Stump Grinding</option>
                    <option>Shrub Trimming</option>
                    <option>Emergency Service</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message (Optional)</label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20"
                >
                  Send Request
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
