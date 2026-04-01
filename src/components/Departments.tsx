import { motion } from 'motion/react';
import { Beaker, Calculator, Palette, Globe, Cpu, Music, ArrowRight } from 'lucide-react';

const departments = [
  { name: 'Science', icon: <Beaker className="w-10 h-10" />, color: 'bg-blue-600', description: 'Exploring the mysteries of the universe through experimentation.' },
  { name: 'Mathematics', icon: <Calculator className="w-10 h-10" />, color: 'bg-emerald-600', description: 'Developing logical reasoning and analytical skills.' },
  { name: 'Arts & Humanities', icon: <Palette className="w-10 h-10" />, color: 'bg-pink-600', description: 'Cultivating creativity and understanding human culture.' },
  { name: 'Languages', icon: <Globe className="w-10 h-10" />, color: 'bg-indigo-600', description: 'Mastering global communication and linguistic diversity.' },
  { name: 'Technology', icon: <Cpu className="w-10 h-10" />, color: 'bg-orange-600', description: 'Building the future with coding and digital innovation.' },
  { name: 'Performing Arts', icon: <Music className="w-10 h-10" />, color: 'bg-purple-600', description: 'Expressing talent through music, dance, and drama.' },
];

export default function Departments() {
  return (
    <section id="departments" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Academic Departments
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Centers of <span className="text-blue-600">Excellence</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Our specialized departments are led by experts dedicated to providing a deep and engaging learning experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className={`h-2 ${dept.color}`} />
              <div className="p-10">
                <div className={`w-20 h-20 ${dept.color} text-white rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform shadow-lg`}>
                  {dept.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{dept.name}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {dept.description}
                </p>
                <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
                  Explore Department
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-10 group-hover:scale-150 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
