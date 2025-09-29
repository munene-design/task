// components/MobileMenu/MobileMenu.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MobileMenu = ({ isMobileMenuOpen, setIsMobileMenuOpen, setIsContactOpen }) => {
  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 bg-gradient-to-b from-purple-900 to-purple-800 z-40 p-6 md:hidden"
        >
          <div className="flex justify-between items-center mb-10">
            <div className="text-2xl font-bold">Campuslink</div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-3xl text-white"
            >
              &times;
            </button>
          </div>
          
          <nav className="flex flex-col space-y-6 text-xl">
            {['How it works', 'FAQ', 'Updates'].map((item) => (
              <a 
                key={item}
                href="#"
                className="py-3 border-b border-white/20 text-white/80 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsContactOpen(true);
              }}
              className="text-left py-3 border-b border-white/20 text-white/80 hover:text-white"
            >
              Contact
            </button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;