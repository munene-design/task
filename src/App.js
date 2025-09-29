// CampusLinkLanding.jsx
import React, { useState } from "react";
import { Element } from "react-scroll";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import MobileMenu from "./components/MobileMenu";
import Updates from "./components/Updates";
import FAQ from "./components/FAQ";

const CampusLinkLanding = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-teal-800 text-white font-sans">
      <Navbar
        setIsContactOpen={setIsContactOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <MobileMenu
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        setIsContactOpen={setIsContactOpen}
      />

      <ContactModal
        isContactOpen={isContactOpen}
        setIsContactOpen={setIsContactOpen}
      />

      {/* Wrap sections using Element name="..." which react-scroll expects */}
      <Element name="hero" className="element">
        <section id="hero">
          <Hero />
        </section>
      </Element>

      <Element name="trust" className="element">
        <section>
          <TrustSection />
        </section>
      </Element>

      <Element name="how-it-works" className="element">
        <section id="how-it-works">
          <HowItWorks />
        </section>
      </Element>

      <Element name="updates" className="element">
        <section id="updates">
          <Updates />
        </section>
      </Element>

      <Element name="faq" className="element">
        <section id="faq">
          <FAQ />
        </section>
      </Element>

      <Footer />
    </div>
  );
};

export default CampusLinkLanding;
