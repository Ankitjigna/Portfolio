import React, {useEffect} from "react";
import Header from "./components/Header";
import AOS from 'aos'
import 'aos/dist/aos.css'
import HeroSection from "./components/HeroSection";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import AboutSection from "./components/AboutSection";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration:1000,
      once:false,
      offset:100,
    });
  }, [])
  
  return (
    <div className="bg-[#111827] min-h-screen">
      <Header />
      <HeroSection/>
      <Education />
      <Certificates />
      <AboutSection />
      <Experience />
      <Projects />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default App;
