import { motion } from 'motion/react';
import { FileDown, Bell, HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  { question: 'How can I track my child\'s progress?', answer: 'You can track your child\'s academic and extracurricular progress through our dedicated Parent Portal, which is updated regularly by teachers.' },
  { question: 'What are the school timings?', answer: 'The school operates from 8:00 AM to 3:00 PM, Monday to Friday. Extracurricular activities usually take place after school hours.' },
  { question: 'How can I contact my child\'s teacher?', answer: 'You can contact teachers directly through the messaging system in the Parent Portal or by scheduling an appointment through the school office.' },
  { question: 'What is the school\'s policy on safety?', answer: 'We have a comprehensive safety policy that includes 24/7 security, CCTV monitoring, and regular safety drills for students and staff.' },
];

export default function ParentsCorner() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="parents" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">Parents Corner</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Supporting Your <span className="text-blue-600">Child's Journey</span>.
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              We believe that a strong partnership between parents and the school is essential for student success. Here you'll find resources, forms, and information to support your child.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100 flex flex-col items-start gap-4 group cursor-pointer hover:bg-blue-100 transition-all">
                <FileDown className="w-8 h-8 text-blue-600" />
                <h4 className="font-bold text-gray-900">Download Forms</h4>
                <p className="text-sm text-gray-500">Access and download all necessary school forms and documents.</p>
                <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col items-start gap-4 group cursor-pointer hover:bg-emerald-100 transition-all">
                <Bell className="w-8 h-8 text-emerald-600" />
                <h4 className="font-bold text-gray-900">Latest Notices</h4>
                <p className="text-sm text-gray-500">Stay updated with the latest school announcements and notices.</p>
                <ArrowRight className="w-5 h-5 text-emerald-600 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20">
              Parent Portal Login
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-md">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-all"
                  >
                    <span className="font-bold text-gray-900">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="px-6 pb-5 text-gray-600 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
