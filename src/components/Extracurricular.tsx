import { motion } from 'motion/react';
import { Users, Trophy, Music, Palette, Code, Globe, ArrowRight } from 'lucide-react';

const activities = [
  { name: 'Coding Club', icon: <Code className="w-8 h-8" />, color: 'bg-blue-600', description: 'Building the next generation of software engineers.' },
  { name: 'Sports Team', icon: <Trophy className="w-8 h-8" />, color: 'bg-emerald-600', description: 'Fostering teamwork and athletic excellence.' },
  { name: 'Music Band', icon: <Music className="w-8 h-8" />, color: 'bg-pink-600', description: 'Developing musical talent and performance skills.' },
  { name: 'Art Studio', icon: <Palette className="w-8 h-8" />, color: 'bg-indigo-600', description: 'Unleashing creativity through visual arts.' },
  { name: 'Debate Society', icon: <Users className="w-8 h-8" />, color: 'bg-orange-600', description: 'Developing communication and critical thinking skills.' },
  { name: 'Global Outreach', icon: <Globe className="w-8 h-8" />, color: 'bg-purple-600', description: 'Engaging with global communities through service.' },
];

export default function Extracurricular() {
  return (
    <section id="activities" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Extracurricular Activities
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Beyond the <span className="text-blue-600">Classroom</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Our wide range of activities ensures that every student can find their passion and develop new skills.
          </motion.p>
        </div>

        <div className="flex overflow-x-auto pb-12 gap-8 no-scrollbar snap-x snap-mandatory">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.name}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="flex-shrink-0 w-80 p-10 rounded-3xl bg-white border border-gray-100 shadow-xl snap-center hover:shadow-2xl transition-all cursor-pointer group"
            >
              <div className={`w-16 h-16 ${activity.color} text-white rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform shadow-lg`}>
                {activity.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{activity.name}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {activity.description}
              </p>
              <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
                Explore Activity
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
