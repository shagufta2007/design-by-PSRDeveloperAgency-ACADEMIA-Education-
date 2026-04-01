import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

const posts = [
  { title: 'The Future of STEM Education', date: 'Oct 10, 2025', author: 'Dr. Robert Chen', category: 'Academic', image: '/TheFutureofSTEMEducation.jpg', readTime: '5 min read' },
  { title: 'Nurturing Creativity in Early Childhood', date: 'Sep 28, 2025', author: 'Ms. Emily Watson', category: 'Pedagogy', image: '/NurturingCreativityinEarlyChildhood.jpg', readTime: '4 min read' },
  { title: 'The Importance of Extracurricular Activities', date: 'Sep 15, 2025', author: 'Mr. David Miller', category: 'Student Life', image: '/TheImportanceofExtracurricularActivities.jpg', readTime: '6 min read' },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
            >
              School Blog & News
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
            >
              Latest <span className="text-blue-600">Insights</span> & <br />
              Announcements.
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all group border-b-2 border-blue-600 pb-1"
          >
            View All Posts
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-gray-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="aspect-[16/9] relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md text-blue-600 text-xs font-bold rounded-full uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-600" />
                    {post.readTime}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{post.title}</h3>
                <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
                  <User className="w-4 h-4 text-blue-600" />
                  {post.author}
                </div>
                <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
                  Read Full Article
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
