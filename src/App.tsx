/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import PrincipalMessage from './components/PrincipalMessage';
import Curriculum from './components/Curriculum';
import AdmissionProcess from './components/AdmissionProcess';
import Departments from './components/Departments';
import Faculty from './components/Faculty';
import Facilities from './components/Facilities';
import Extracurricular from './components/Extracurricular';
import Events from './components/Events';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import OnlineLearning from './components/OnlineLearning';
import ParentsCorner from './components/ParentsCorner';
import StudentCorner from './components/StudentCorner';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <PrincipalMessage />
        <Curriculum />
        <AdmissionProcess />
        <Departments />
        <Faculty />
        <Facilities />
        <Extracurricular />
        <Events />
        <Achievements />
        <Testimonials />
        <Gallery />
        <Blog />
        <OnlineLearning />
        <ParentsCorner />
        <StudentCorner />
        <ContactUs />
      </main>
      <Footer />
    </div>
  );
}
