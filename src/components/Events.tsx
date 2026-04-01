import { motion } from 'motion/react';
import { Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';

const events = [
  { title: 'Annual Sports Day', date: 'Oct 15, 2025', time: '09:00 AM', location: 'School Sports Complex', category: 'Sports', image: '/AnnualSportsDay.jpg' },
  { title: 'Science Exhibition', date: 'Nov 10, 2025', time: '10:30 AM', location: 'Main Hall', category: 'Academic', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80' },
  { title: 'Winter Music Concert', date: 'Dec 05, 2025', time: '06:00 PM', location: 'Auditorium', category: 'Arts', image: '/WinterMusicConcert.jpg' },
  { title: 'Parent-Teacher Meet', date: 'Jan 12, 2026', time: '02:00 PM', location: 'Conference Room', category: 'Community', image: '/public/Parent-TeacherMeet.jpg' },
];

export default function Events() {
  return (
    <section id="events" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
            >
              Upcoming Events
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
            >
              Stay <span className="text-blue-600">Connected</span> with <br />
              Our Community.
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all group border-b-2 border-blue-600 pb-1"
          >
            View Full Calendar
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group flex flex-col md:flex-row bg-gray-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="md:w-1/3 aspect-[4/3] md:aspect-auto relative overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md text-blue-600 text-xs font-bold rounded-full uppercase tracking-wider">
                  {event.category}
                </div>
              </div>
              <div className="md:w-2/3 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-600" />
                    {event.time}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{event.title}</h3>
                <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  {event.location}
                </div>
                <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
                  Event Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
