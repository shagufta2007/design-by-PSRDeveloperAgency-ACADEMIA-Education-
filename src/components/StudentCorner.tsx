import { motion } from 'motion/react';
import { User, Trophy, Users, BookOpen, ArrowRight, LogIn } from 'lucide-react';
import { useState } from 'react';

const tabs = [
  { id: 'portal', label: 'Student Portal', icon: <User className="w-5 h-5" />, content: 'Access your grades, attendance, and course materials through our secure student portal.' },
  { id: 'achievements', label: 'Achievements', icon: <Trophy className="w-5 h-5" />, content: 'Celebrate student success and view our latest academic and extracurricular awards.' },
  { id: 'clubs', label: 'Clubs & Societies', icon: <Users className="w-5 h-5" />, content: 'Explore our wide range of student-led clubs and societies and find your passion.' },
  { id: 'resources', label: 'Learning Resources', icon: <BookOpen className="w-5 h-5" />, content: 'Access our digital library, research tools, and study guides to support your learning.' },
];

export default function StudentCorner() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section id="students" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Student Corner
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Empowering <span className="text-blue-600">Student Voice</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            Our student corner is a dedicated space for students to access resources, celebrate success, and engage with the community.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/20' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-100 shadow-sm'}`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-10 md:p-16 rounded-3xl border border-gray-100 shadow-2xl shadow-blue-900/5 text-center"
          >
            <div className="max-w-2xl mx-auto">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
                {tabs.find(t => t.id === activeTab)?.icon}
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">{tabs.find(t => t.id === activeTab)?.label}</h3>
              <p className="text-xl text-gray-600 leading-relaxed mb-10">
                {tabs.find(t => t.id === activeTab)?.content}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-2">
                  <LogIn className="w-5 h-5" />
                  Login to Portal
                </button>
                <button className="px-8 py-4 bg-gray-50 text-gray-900 rounded-full font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
