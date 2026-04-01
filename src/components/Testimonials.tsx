import { motion } from 'motion/react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  { name: 'Sarah Thompson', role: 'Parent', text: 'Academia Excellence has been a transformative experience for my child. The teachers are incredibly supportive and the facilities are world-class.', rating: 5, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80' },
  { name: 'Michael Chen', role: 'Student', text: 'I love the coding club and the science labs. The hands-on learning approach has really helped me understand complex topics.', rating: 5, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80' },
  { name: 'Emily Rodriguez', role: 'Alumni', text: 'The foundation I received at Academia Excellence prepared me for my university studies and my career in medicine.', rating: 5, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80' },
  { name: 'David Miller', role: 'Parent', text: 'The focus on holistic development, including arts and sports, is what makes this school stand out from others.', rating: 5, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80' },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            What Our <span className="text-blue-600">Community Says</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Hear from our parents, students, and alumni about their experiences at Academia Excellence.
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-3xl bg-gray-50 border border-gray-100 shadow-2xl p-8 md:p-16 relative">
            <Quote className="absolute top-8 left-8 w-16 h-16 text-blue-100 fill-current" />
            
            <div className="relative z-10">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: currentIndex === index ? 1 : 0, x: currentIndex === index ? 0 : 50 }}
                  transition={{ duration: 0.5 }}
                  className={`${currentIndex === index ? 'block' : 'hidden'}`}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-8 border-4 border-white shadow-xl">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-8">
                      "{testimonial.text}"
                    </p>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">{testimonial.name}</h4>
                    <p className="text-blue-600 font-medium tracking-wider uppercase text-sm">{testimonial.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-xl hover:bg-blue-50 transition-all z-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-xl hover:bg-blue-50 transition-all z-20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${currentIndex === index ? 'bg-blue-600 w-8' : 'bg-blue-200'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
