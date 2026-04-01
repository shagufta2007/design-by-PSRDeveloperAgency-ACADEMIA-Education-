import { motion } from 'motion/react';
import { Trophy, Award, Star, Medal, ArrowRight } from 'lucide-react';

const achievements = [
  { title: 'Best School Award 2024', icon: <Trophy className="w-10 h-10" />, color: 'bg-blue-600', description: 'Recognized for excellence in academic and extracurricular performance.' },
  { title: 'Innovation in STEM', icon: <Award className="w-10 h-10" />, color: 'bg-emerald-600', description: 'Awarded for our pioneering approach to science and technology education.' },
  { title: 'Top Sports Performance', icon: <Medal className="w-10 h-10" />, color: 'bg-pink-600', description: 'Consistently winning regional and national athletic competitions.' },
  { title: 'Community Service Star', icon: <Star className="w-10 h-10" />, color: 'bg-indigo-600', description: 'Honored for our students dedication to social and global causes.' },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-blue-900 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-transparent to-blue-900/80 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Our Achievements
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            A Legacy of <span className="text-blue-400">Excellence</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-blue-100/80"
          >
            Our commitment to quality education has been recognized by leading global organizations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl hover:shadow-blue-400/10 transition-all cursor-pointer"
            >
              <div className={`w-16 h-16 ${achievement.color} text-white rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform shadow-lg shadow-blue-900/40`}>
                {achievement.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{achievement.title}</h3>
              <p className="text-blue-100/70 text-sm leading-relaxed mb-6">
                {achievement.description}
              </p>
              <button className="flex items-center gap-2 text-blue-400 font-bold text-sm hover:gap-3 transition-all">
                View All Achievements
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
    </section>
  );
}
