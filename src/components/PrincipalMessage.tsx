import { motion } from 'motion/react';
import { Quote, ArrowRight } from 'lucide-react';

export default function PrincipalMessage() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80"
                alt="Principal"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
            </div>
            
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl z-20">
              <Quote className="w-10 h-10 fill-current" />
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-blue-50 z-20">
              <h4 className="font-bold text-gray-900 mb-1">Dr. Sarah Jenkins</h4>
              <p className="text-sm text-blue-600 font-medium tracking-wider uppercase">School Principal</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">A Message from the Principal</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Leading with <span className="text-blue-600">Vision</span>, <br />
              Inspiring with <span className="text-emerald-600">Heart</span>.
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed mb-10">
              <p>
                "Welcome to Academia Excellence. Our mission is to provide an environment where every student feels valued, challenged, and inspired. We believe that education is not just about academic results, but about developing the character and skills needed to thrive in a complex world."
              </p>
              <p>
                "Our dedicated faculty and state-of-the-art facilities are here to support your child's journey. We invite you to explore our community and see what makes us unique."
              </p>
            </div>

            <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all group">
              View Principal's Profile
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
