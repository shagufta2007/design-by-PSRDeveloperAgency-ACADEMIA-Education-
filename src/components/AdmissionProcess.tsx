import { motion } from 'motion/react';
import { ClipboardCheck, UserPlus, FileText, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

const steps = [
  { 
    title: 'Inquiry & Visit', 
    description: 'Schedule a visit to our campus and meet our admissions team.', 
    icon: <Calendar className="w-8 h-8" />,
    color: 'bg-blue-600'
  },
  { 
    title: 'Application Form', 
    description: 'Fill out the online application form with all required documents.', 
    icon: <FileText className="w-8 h-8" />,
    color: 'bg-emerald-600'
  },
  { 
    title: 'Assessment & Interview', 
    description: 'Students will undergo a brief assessment and personal interview.', 
    icon: <UserPlus className="w-8 h-8" />,
    color: 'bg-indigo-600'
  },
  { 
    title: 'Admission Confirmation', 
    description: 'Receive the admission offer and complete the enrollment process.', 
    icon: <ClipboardCheck className="w-8 h-8" />,
    color: 'bg-blue-900'
  },
];

export default function AdmissionProcess() {
  return (
    <section id="admissions" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Admissions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Your Journey <span className="text-blue-600">Starts Here</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-gray-600"
          >
            We've simplified our admission process to make it easy for you to join our community.
          </motion.p>
        </div>

        <div className="relative">
          {/* Vertical Line for Timeline */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-blue-100 hidden lg:block" />
          
          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 text-center lg:text-left">
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${step.color} text-white rounded-2xl shadow-xl mb-6 lg:hidden`}>
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-lg text-gray-600 leading-relaxed max-w-md mx-auto lg:mx-0">
                    {step.description}
                  </p>
                </div>

                <div className="hidden lg:flex flex-shrink-0 items-center justify-center w-20 h-20 bg-white border-4 border-blue-100 rounded-full shadow-xl z-10 relative">
                  <div className={`w-12 h-12 ${step.color} text-white rounded-full flex items-center justify-center`}>
                    {step.icon}
                  </div>
                </div>

                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-24 p-12 rounded-3xl bg-white border border-blue-50 shadow-2xl shadow-blue-900/5 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to Apply?</h3>
            <p className="text-lg text-gray-600 mb-10">Join our community and start your journey towards excellence today.</p>
            <button className="px-10 py-5 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20 group">
              Apply Online Now
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
