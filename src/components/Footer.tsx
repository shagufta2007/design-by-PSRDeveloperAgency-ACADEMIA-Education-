import { motion } from 'motion/react';
import { GraduationCap, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <GraduationCap className="h-10 w-10 text-blue-400" />
              <span className="text-2xl font-bold tracking-tight">ACADEMIA</span>
            </div>
            <p className="text-blue-100/70 leading-relaxed mb-8">
              Nurturing brilliance and building futures since 1998. Join our community of lifelong learners and achievers.
            </p>
            <div className="flex gap-4">
              <motion.a whileHover={{ y: -5 }} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a whileHover={{ y: -5 }} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a whileHover={{ y: -5 }} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <Twitter className="w-5 h-5" />
              </motion.a>
              <motion.a whileHover={{ y: -5 }} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <Youtube className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-blue-100/70">
              <li><a href="#about" className="hover:text-blue-400 transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" /> About Us</a></li>
              <li><a href="#curriculum" className="hover:text-blue-400 transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" /> Curriculum</a></li>
              <li><a href="#admissions" className="hover:text-blue-400 transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" /> Admissions</a></li>
              <li><a href="#faculty" className="hover:text-blue-400 transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" /> Our Faculty</a></li>
              <li><a href="#facilities" className="hover:text-blue-400 transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" /> Facilities</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Contact Info</h4>
            <ul className="space-y-6 text-blue-100/70">
              <li className="flex gap-4">
                <MapPin className="w-6 h-6 text-blue-400 flex-shrink-0" />
                <span>123 Education Lane, Knowledge City, ST 12345</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-6 h-6 text-blue-400 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-6 h-6 text-blue-400 flex-shrink-0" />
                <span>info@academia.edu</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Newsletter</h4>
            <p className="text-blue-100/70 mb-6">Subscribe to our newsletter for the latest news and updates.</p>
            <form className="space-y-4">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full px-6 py-4 rounded-2xl bg-white/10 border border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all outline-none"
              />
              <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-blue-100/50 text-sm">
          <p>© 2025 Academia Excellence. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
    </footer>
  );
}
