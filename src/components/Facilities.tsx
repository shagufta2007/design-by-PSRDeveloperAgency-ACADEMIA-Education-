import { motion } from 'motion/react';
import { Library, FlaskConical, Trophy, Coffee, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const facilities = [
  { name: 'Modern Library', icon: <Library className="w-8 h-8" />, image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80', description: 'A vast collection of digital and physical resources for research and learning.' },
  { name: 'Science Labs', icon: <FlaskConical className="w-8 h-8" />, image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80', description: 'State-of-the-art laboratories for biology, chemistry, and physics experiments.' },
  { name: 'Sports Complex', icon: <Trophy className="w-8 h-8" />, image: '/SportsComplex.jpg', description: 'Indoor and outdoor facilities for a wide range of athletic activities.' },
  { name: 'Student Cafeteria', icon: <Coffee className="w-8 h-8" />, image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&q=80', description: 'Healthy and delicious meals served in a modern and comfortable setting.' },
];

export default function Facilities() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % facilities.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + facilities.length) % facilities.length);

  return (
    <section id="facilities" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Our Facilities
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            World-Class <span className="text-blue-600">Infrastructure</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            We provide our students with the best tools and environments to support their academic and personal growth.
          </motion.p>
        </div>

        <div className="relative group">
          <div className="overflow-hidden rounded-3xl shadow-2xl aspect-[16/9] md:aspect-[21/9] relative">
            {facilities.map((facility, index) => (
              <motion.div
                key={facility.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: currentIndex === index ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className={`absolute inset-0 ${currentIndex === index ? 'z-10' : 'z-0'}`}
              >
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                      {facility.icon}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold">{facility.name}</h3>
                  </div>
                  <p className="max-w-2xl text-lg text-blue-100/90 mb-8 leading-relaxed">
                    {facility.description}
                  </p>
                  <button className="flex items-center gap-2 text-white font-bold hover:gap-4 transition-all group">
                    Explore Facility
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={prev}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all z-20 opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={next}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all z-20 opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {facilities.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${currentIndex === index ? 'bg-white w-8' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
