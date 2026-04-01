import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react';

export default function ContactUs() {
  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Get in <span className="text-blue-600">Touch</span> with Us.
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Have questions or want to schedule a visit? We're here to help. Reach out to us through any of the channels below.
            </p>

            <div className="space-y-8 mb-10">
              <div className="flex gap-6 group cursor-pointer">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-md">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Our Location</h4>
                  <p className="text-gray-500">123 Education Lane, Knowledge City, ST 12345</p>
                </div>
              </div>
              <div className="flex gap-6 group cursor-pointer">
                <div className="flex-shrink-0 w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-md">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Phone Number</h4>
                  <p className="text-gray-500">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-6 group cursor-pointer">
                <div className="flex-shrink-0 w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-md">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email Address</h4>
                  <p className="text-gray-500">admissions@academia.edu</p>
                </div>
              </div>
              <div className="flex gap-6 group cursor-pointer">
                <div className="flex-shrink-0 w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-md">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Office Hours</h4>
                  <p className="text-gray-500">Mon - Fri: 8:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>

            <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all group">
              View on Google Maps
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                <input type="text" className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none" placeholder="Admission Inquiry" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
