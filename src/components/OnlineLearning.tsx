import { motion } from 'motion/react';
import { Laptop, Video, FileText, MessageSquare, ArrowRight, LogIn } from 'lucide-react';

const features = [
  { title: 'Live Virtual Classes', icon: <Video className="w-8 h-8" />, description: 'Engage in real-time with teachers and peers through our secure platform.' },
  { title: 'Interactive Resources', icon: <FileText className="w-8 h-8" />, description: 'Access a vast library of digital textbooks, videos, and quizzes.' },
  { title: 'Collaborative Tools', icon: <MessageSquare className="w-8 h-8" />, description: 'Work together on projects and assignments with built-in collaboration tools.' },
  { title: 'Flexible Learning', icon: <Laptop className="w-8 h-8" />, description: 'Learn at your own pace with recorded sessions and self-study modules.' },
];

export default function OnlineLearning() {
  return (
    <section id="online-learning" className="py-24 bg-blue-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 block">E-Learning Platform</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Education <span className="text-blue-400">Anywhere</span>, <br />
              Learning <span className="text-emerald-400">Anytime</span>.
            </h2>
            <p className="text-lg text-blue-100/80 mb-10 leading-relaxed">
              Our advanced e-learning platform ensures that education continues seamlessly, whether on-campus or at home. With interactive tools and real-time engagement, we bring the classroom to you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-blue-400 border border-white/10">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-blue-100/60">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40 flex items-center justify-center gap-2">
                <LogIn className="w-5 h-5" />
                Login to Portal
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                Explore Resources
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="/OnlineLearning.jpg"
                alt="Online Learning"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-900/20" />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
