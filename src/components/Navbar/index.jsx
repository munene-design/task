import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiMessageCircle, FiArrowUpRight } from 'react-icons/fi';
import MobileMenu from './MobileMenu';
import ContactPopup from './ContactPopup';
import { navItems } from './constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHoveringContact, setIsHoveringContact] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navRef = useRef(null);

  // Smooth scroll function
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.querySelector(sectionId);
    if (element) {
      // Close mobile menu if open
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
      
      // Calculate the position to scroll to (accounting for fixed navbar height)
      const navbarHeight = navRef.current?.offsetHeight || 0;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Detect scroll for navbar style change and progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);
      
      // Calculate scroll progress
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const progress = (scrollY / documentHeight) * 100;
      setScrollProgress(progress);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target) && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav 
        ref={navRef}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-gray-900/95 backdrop-blur-md border-b border-white/10 shadow-lg' 
            : 'bg-transparent backdrop-blur-md'
        }`}
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <a href="#" className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent focus:outline-none focus:ring-2 focus:ring-teal-400 rounded">
              Campuslink
            </a>
            <span className="ml-2 text-xs bg-teal-400/10 text-teal-300 px-2 py-1 rounded-full border border-teal-400/20">
              Beta
            </span>
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <motion.a 
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  className="text-white/80 hover:text-teal-300 transition-colors relative group flex items-center focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-opacity-50 rounded-md p-1"
                  aria-label={`Navigate to ${item.name}`}
                >
                  <span className="mr-2 opacity-70 group-hover:opacity-100" aria-hidden="true">
                    <IconComponent size={18} />
                  </span>
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-400 transition-all group-hover:w-full"></span>
                </motion.a>
              );
            })}
          </div>
          
          {/* Desktop Contact Button */}
          <motion.div 
            className="hidden md:flex items-center"
            whileHover={{ scale: 1.02 }}
          >
            <motion.button
              onHoverStart={() => setIsHoveringContact(true)}
              onHoverEnd={() => setIsHoveringContact(false)}
              whileHover={{ 
                backgroundColor: "rgba(255, 255, 255, 0.15)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsContactOpen(true)}
              className="flex items-center space-x-2 bg-white/10 px-4 py-2.5 rounded-xl border border-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-teal-400"
              aria-label="Open contact dialog"
            >
              <FiMessageCircle className={`transition-transform ${isHoveringContact ? 'rotate-12' : ''}`} aria-hidden="true" />
              <span>Contact</span>
              <motion.span
                animate={{ x: isHoveringContact ? 3 : 0 }}
                transition={{ type: "spring", stiffness: 500 }}
                aria-hidden="true"
              >
                <FiArrowUpRight />
              </motion.span>
            </motion.button>
          </motion.div>
          
          {/* Mobile hamburger menu */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 relative group p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.span
                  key="close-icon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-white text-xl"
                  aria-hidden="true"
                >
                  <FiX size={24} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu-icon"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col space-y-1.5 w-full"
                  aria-hidden="true"
                >
                  <span className="w-full h-0.5 bg-white rounded transition-all group-hover:bg-teal-400"></span>
                  <span className="w-full h-0.5 bg-white rounded transition-all group-hover:bg-teal-400"></span>
                  <span className="w-full h-0.5 bg-white rounded transition-all group-hover:bg-teal-400"></span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Scroll progress indicator */}
        <motion.div 
          className="h-0.5 bg-gradient-to-r from-teal-400 to-cyan-400 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: scrollProgress / 100 }}
          transition={{ type: "spring", damping: 30 }}
          aria-valuenow={scrollProgress}
          aria-valuemin="0"
          aria-valuemax="100"
          role="progressbar"
        />
      </nav>

      {/* Mobile Menu Component */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        setIsOpen={setIsMobileMenuOpen} 
        setIsContactOpen={setIsContactOpen}
        scrollToSection={scrollToSection}
      />
      
      {/* Contact Popup Component */}
      <ContactPopup 
        isOpen={isContactOpen} 
        setIsOpen={setIsContactOpen} 
      />
    </>
  );
};

export default Navbar;