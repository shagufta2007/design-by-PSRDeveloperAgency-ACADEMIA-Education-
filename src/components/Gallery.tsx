import { motion } from 'motion/react';
import { Camera, Play, Maximize2, ArrowRight } from 'lucide-react';

const media = [
  { type: 'image', url: '/SchoolCampus.jpg', title: 'School Campus' },
  { type: 'video', url: '/StudentsLearning.jpg', title: 'Classroom Session' },
  { type: 'image', url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80', title: 'Science Lab' },
  { type: 'image', url: '/AnnualSportsDay.jpg', title: 'Sports Day' },
  { type: 'video', url: '/WinterMusicConcert.jpg', title: 'Music Concert' },
  { type: 'image', url: '/GraduationDay.jpg', title: 'Graduation Day' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
            >
              Photo & Video Gallery
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
            >
              Capturing <span className="text-blue-600">Moments</span> of <br />
              Excellence.
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all group border-b-2 border-blue-600 pb-1"
          >
            View Full Gallery
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {media.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative aspect-square rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4">
                  {item.type === 'video' ? <Play className="w-8 h-8 fill-current" /> : <Camera className="w-8 h-8" />}
                </div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                  <Maximize2 className="w-4 h-4" />
                  View Full Screen
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
