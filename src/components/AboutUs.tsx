import { motion } from 'motion/react';
import { History, Target, Eye, ArrowRight } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/StudentsLearning.jpg"
                alt="Students Learning"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-900/10" />
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-2xl shadow-xl border border-blue-50 max-w-[240px]">
              <p className="text-4xl font-bold text-blue-900 mb-1">25+</p>
              <p className="text-sm text-gray-600 font-medium">Years of Educational Excellence and Innovation</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">About Our Institution</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Empowering Minds, <br />
              <span className="text-blue-600">Shaping Futures</span> Since 1998.
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Academia Excellence was founded on the belief that every child has the potential to achieve greatness. Our holistic approach combines academic rigor with creative exploration, ensuring our students are prepared for the challenges of tomorrow.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <History className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Our History</h4>
                  <p className="text-sm text-gray-500">From a small classroom to a leading global institution.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Our Mission</h4>
                  <p className="text-sm text-gray-500">To foster a lifelong love for learning and discovery.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Our Vision</h4>
                  <p className="text-sm text-gray-500">To be a global benchmark for quality education.</p>
                </div>
              </div>
            </div>

            <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all group">
              Read More About Us
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
