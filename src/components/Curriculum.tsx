import { motion } from 'motion/react';
import { BookOpen, FlaskConical, Palette, Languages, Code, Music, ArrowRight } from 'lucide-react';

const subjects = [
  { name: 'Science', icon: <FlaskConical className="w-8 h-8" />, color: 'bg-blue-50 text-blue-600', description: 'Exploring the natural world through hands-on experiments.' },
  { name: 'Mathematics', icon: <BookOpen className="w-8 h-8" />, color: 'bg-emerald-50 text-emerald-600', description: 'Developing critical thinking and problem-solving skills.' },
  { name: 'Arts & Design', icon: <Palette className="w-8 h-8" />, color: 'bg-pink-50 text-pink-600', description: 'Unleashing creativity through visual and performing arts.' },
  { name: 'Languages', icon: <Languages className="w-8 h-8" />, color: 'bg-indigo-50 text-indigo-600', description: 'Mastering communication in multiple global languages.' },
  { name: 'Computer Science', icon: <Code className="w-8 h-8" />, color: 'bg-orange-50 text-orange-600', description: 'Building the digital future with coding and technology.' },
  { name: 'Music', icon: <Music className="w-8 h-8" />, color: 'bg-purple-50 text-purple-600', description: 'Cultivating rhythm and harmony through musical exploration.' },
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Our Curriculum
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            A Holistic <span className="text-blue-600">Learning Experience</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Our curriculum is designed to challenge students and foster a lifelong love for learning across a wide range of subjects.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-8 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-blue-900/10 transition-all cursor-pointer"
            >
              <div className={`w-16 h-16 ${subject.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {subject.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{subject.name}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {subject.description}
              </p>
              <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 p-10 rounded-3xl bg-blue-900 text-white relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl font-bold mb-2">Ready to Start Your Journey?</h3>
              <p className="text-blue-100/80 text-lg">Download our full curriculum guide and explore our programs.</p>
            </div>
            <button className="px-8 py-4 bg-white text-blue-900 rounded-full font-bold hover:bg-blue-50 transition-all shadow-xl">
              Download Guide
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        </motion.div>
      </div>
    </section>
  );
}
