// components/ContactModal/ContactModal.jsx
import React from 'react';
import { motion } from 'framer-motion';

const ContactModal = ({ isContactOpen, setIsContactOpen }) => {
  if (!isContactOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-purple-800 to-teal-700 p-6 rounded-2xl max-w-md w-full"
      >
        <h3 className="text-xl font-bold mb-4">Contact Us</h3>
        <div className="space-y-4">
          <div>
            <p className="font-medium mb-2">WhatsApp:</p>
            <a href="#" className="block bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-colors">
              +254 700 123 456
            </a>
          </div>
          <div>
            <p className="font-medium mb-2">Email:</p>
            <a href="mailto:support@campuslink.com" className="block bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-colors">
              support@campuslink.com
            </a>
          </div>
        </div>
        <button 
          onClick={() => setIsContactOpen(false)}
          className="mt-6 w-full bg-white text-purple-900 font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
};

export default ContactModal;