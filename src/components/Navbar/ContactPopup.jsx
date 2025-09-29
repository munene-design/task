import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink, FiMail, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { contactInfo } from './constants';

const ContactPopup = ({ isOpen, setIsOpen }) => {
  const { phoneNumber, whatsappMessage, email } = contactInfo;
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const telUrl = `tel:${phoneNumber}`;
  const emailUrl = `mailto:${email}`;

  // Close popup when pressing Escape key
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          
          {/* Contact Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 m-auto max-w-md max-h-fit p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-white/10 shadow-2xl z-50 overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
          >
            {/* Close button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
              aria-label="Close contact dialog"
            >
              <FiX size={24} className="text-white" />
            </motion.button>
            
            <div className="text-center mb-6">
              <h2 id="contact-dialog-title" className="text-2xl font-bold text-white mb-2">Contact Us</h2>
              <p className="text-white/70">Get in touch with our support team</p>
            </div>
            
            <div className="space-y-4">
              {/* WhatsApp Button */}
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-between p-4 rounded-xl bg-green-600 hover:bg-green-700 transition-colors text-white font-medium focus:outline-none focus:ring-2 focus:ring-green-400"
                aria-label="Contact via WhatsApp"
              >
                <div className="flex items-center space-x-3">
                  <FaWhatsapp size={24} aria-hidden="true" />
                  <span>WhatsApp</span>
                </div>
                <FiExternalLink size={18} aria-hidden="true" />
              </motion.a>
              
              {/* Phone Call Button */}
              <motion.a
                href={telUrl}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-between p-4 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-400"
                aria-label="Call us"
              >
                <div className="flex items-center space-x-3">
                  <FiPhone size={22} aria-hidden="true" />
                  <span>Call: {phoneNumber}</span>
                </div>
                <FiExternalLink size={18} aria-hidden="true" />
              </motion.a>
              
              {/* Email Button */}
              <motion.a
                href={emailUrl}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-between p-4 rounded-xl bg-gray-700 hover:bg-gray-600 transition-colors text-white font-medium focus:outline-none focus:ring-2 focus:ring-gray-400"
                aria-label="Email us"
              >
                <div className="flex items-center space-x-3">
                  <FiMail size={22} aria-hidden="true" />
                  <span>Email Support</span>
                </div>
                <FiExternalLink size={18} aria-hidden="true" />
              </motion.a>
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/10 text-center">
              <p className="text-white/60 text-sm">We typically respond within 24 hours</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactPopup;