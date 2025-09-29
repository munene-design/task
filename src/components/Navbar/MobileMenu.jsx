import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink, FiMessageCircle } from 'react-icons/fi';
import { navItems, quickLinks, socialLinks } from './constants';

const MobileMenu = ({ isOpen, setIsOpen, setIsContactOpen, scrollToSection }) => {
  // Close menu when pressing Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 md:hidden"
          />
          
          {/* Menu panel with enhanced design */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-80 max-w-full bg-gradient-to-b from-gray-900 to-gray-950 border-l border-white/10 z-50 shadow-2xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="flex flex-col h-full overflow-y-auto">
              {/* Header with gradient and close button */}
              <div className="p-6 bg-gradient-to-r from-teal-900/20 to-purple-900/20 border-b border-white/10 relative">
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-white">
                    Menu
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
                    aria-label="Close menu"
                  >
                    <FiX size={24} className="text-white" />
                  </motion.button>
                </div>
                <p className="text-teal-300 text-sm mt-2">
                  Explore Campuslink features
                </p>
                
                {/* Additional close button at the top for easier access */}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="absolute -left-12 top-6 p-3 bg-gray-900 rounded-l-lg border border-white/10 border-r-0 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  aria-label="Close menu"
                >
                  <FiX size={20} className="text-white" />
                </motion.button>
              </div>
              
              {/* Navigation items */}
              <nav className="flex-1 p-6">
                <div className="space-y-3">
                  {navItems.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => scrollToSection(e, item.href)}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all group border border-white/5 focus:outline-none focus:ring-2 focus:ring-teal-400"
                        aria-label={`Navigate to ${item.name}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-teal-400 group-hover:scale-110 transition-transform" aria-hidden="true">
                            <IconComponent size={18} />
                          </span>
                          <span className="text-white/90 group-hover:text-white font-medium">
                            {item.name}
                          </span>
                        </div>
                        <FiExternalLink size={16} className="text-white/40 group-hover:text-teal-400" aria-hidden="true" />
                      </motion.a>
                    );
                  })}
                </div>

                {/* Quick Links Section */}
                <div className="mt-8">
                  <h3 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-3 pl-2">
                    Quick Links
                  </h3>
                  <div className="space-y-2">
                    {quickLinks.map((link, index) => (
                      <motion.a
                        key={link.name}
                        href={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        onClick={() => setIsOpen(false)}
                        className="block py-2 px-4 text-white/70 hover:text-teal-300 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 rounded-md"
                        aria-label={`Navigate to ${link.name}`}
                      >
                        {link.name}
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8">
                  <h3 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-3 pl-2">
                    Follow Us
                  </h3>
                  <div className="flex space-x-4 pl-2">
                    {socialLinks.map((link, index) => {
                      const IconComponent = link.icon;
                      return (
                        <motion.a
                          key={link.name}
                          href={link.href}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
                          aria-label={`Visit our ${link.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <IconComponent size={18} />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </nav>
              
              {/* Footer/Contact section */}
              <div className="p-6 border-t border-white/10 bg-gray-900/50">
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  onClick={() => {
                    setIsOpen(false);
                    setIsContactOpen(true);
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-4 px-6 rounded-xl font-medium hover:opacity-90 transition-opacity shadow-lg mb-3 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-gray-900"
                  aria-label="Contact us"
                >
                  <FiMessageCircle size={20} aria-hidden="true" />
                  <span>Contact Us</span>
                </motion.button>
                
                {/* Additional close button at the bottom */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center space-x-2 bg-white/10 text-white py-3 px-6 rounded-xl font-medium hover:bg-white/20 transition-colors border border-white/10 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  aria-label="Close menu"
                >
                  <FiX size={18} aria-hidden="true" />
                  <span>Close Menu</span>
                </motion.button>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center mt-4 text-white/40 text-xs"
                >
                  © {new Date().getFullYear()} Campuslink · Beta
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;