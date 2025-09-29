import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiHeart,
  FiArrowRight,
  FiSend,
  FiBookOpen,
  FiUsers,
  FiAward,
  FiArrowUp
} from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Check scroll position for back to top button
  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const footerSections = [
    {
      title: 'Company',
      links: ['About Us', 'How It Works', 'Testimonials', 'Careers', 'Press'],
      icon: <FiUsers className="text-blue-400" />
    },
    {
      title: 'Resources',
      links: ['Blog', 'FAQ', 'Support', 'University Partners', 'Course Catalog'],
      icon: <FiBookOpen className="text-green-400" />
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Data Protection'],
      icon: <FiAward className="text-purple-400" />
    }
  ];

  const contactInfo = [
    { icon: <FiMail className="text-teal-400" />, text: 'support@campuslink.com', url: 'mailto:support@campuslink.com' },
    { icon: <FiPhone className="text-teal-400" />, text: '+254 700 123 456', url: 'tel:+254700123456' },
    { icon: <FiMapPin className="text-teal-400" />, text: 'Nairobi, Kenya', url: 'https://maps.google.com/?q=Nairobi,Kenya' }
  ];

  const socialPlatforms = [
    { icon: <FiFacebook size={18} />, name: 'Facebook', url: '#', color: 'hover:text-blue-400' },
    { icon: <FiTwitter size={18} />, name: 'Twitter', url: '#', color: 'hover:text-sky-400' },
    { icon: <FiInstagram size={18} />, name: 'Instagram', url: '#', color: 'hover:text-pink-400' }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black py-16 px-4 mt-20 relative overflow-hidden">
      {/* Enhanced background pattern - FIXED VISIBILITY */}
      <div className="absolute inset-0">
        {/* More visible background elements */}
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-teal-500/40 rounded-full mix-blend-soft-light filter blur-3xl"></div>
        <div className="absolute top-10 right-10 w-96 h-96 bg-purple-500/40 rounded-full mix-blend-soft-light filter blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-cyan-500/40 rounded-full mix-blend-soft-light filter blur-3xl"></div>
        
        {/* Additional elements for better coverage */}
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-blue-500/30 rounded-full mix-blend-soft-light filter blur-3xl"></div>
        
        {/* Subtle grid overlay for more visual interest */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}></div>
      </div>
      
      {/* Back to top button */}
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-teal-500 to-cyan-500 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-teal-500/30 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiArrowUp size={20} />
        </motion.button>
      )}
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="mb-6"
            >
              <div className="flex items-center mb-4">
                <div className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  Campuslink
                </div>
                <div className="ml-3 text-xs bg-teal-400/10 text-teal-300 px-2 py-1 rounded-full border border-teal-400/20">
                  Beta
                </div>
              </div>
              <p className="text-white/70 mt-3 max-w-md leading-relaxed">
                Connecting Kenyan students to their ideal university courses through intelligent matching technology powered by KUCCPS clusters.
              </p>
            </motion.div>
            
            {/* Contact information */}
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center group"
                >
                  <motion.span 
                    className="mr-3 transform group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {item.icon}
                  </motion.span>
                  <a 
                    href={item.url} 
                    className="text-white/70 group-hover:text-teal-300 transition-colors flex items-center"
                  >
                    {item.text}
                    <FiArrowRight className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Footer links */}
          {footerSections.map((section, index) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="group"
            >
              <div className="flex items-center mb-4">
                <motion.span whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
                  {section.icon}
                </motion.span>
                <h3 className="text-lg font-semibold text-white ml-2">{section.title}</h3>
              </div>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <motion.li 
                    key={link}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a 
                      href="#" 
                      className="text-white/70 hover:text-teal-300 transition-colors text-sm flex items-center"
                    >
                      <FiArrowRight className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" size={12} />
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        
        {/* Enhanced Newsletter subscription */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="bg-gradient-to-r from-teal-500/10 to-purple-500/10 p-8 rounded-2xl border border-white/10 mb-12 backdrop-blur-sm relative overflow-hidden group"
        >
          {/* Animated background elements */}
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-teal-400/20 rounded-full blur-xl group-hover:scale-110 transition-transform duration-700"></div>
          <div className="absolute -left-4 -bottom-4 w-20 h-20 bg-purple-400/20 rounded-full blur-xl group-hover:scale-110 transition-transform duration-700"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white mb-2">Stay Updated</h3>
              <p className="text-white/70">Get the latest news and updates about university admissions.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <motion.input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400 flex-1 backdrop-blur"
                disabled={subscribed}
                whileFocus={{ scale: 1.02 }}
              />
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(94, 234, 212, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubscribe}
                className={`flex items-center justify-center font-medium px-6 py-3 rounded-lg transition-all ${
                  subscribed 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:opacity-90'
                }`}
                disabled={subscribed}
              >
                {subscribed ? (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center"
                  >
                    <FiSend className="mr-2" />
                    Subscribed!
                  </motion.span>
                ) : (
                  <span className="flex items-center">
                    Subscribe
                    <FiArrowRight className="ml-2" />
                  </span>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
        
        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="flex items-center text-white/60 text-sm mb-4 md:mb-0"
          >
            <span>© {currentYear} Campuslink. All rights reserved.</span>
            <span className="mx-2">•</span>
            <span className="flex items-center">
              Made with <FiHeart className="mx-1 text-red-400 animate-pulse" /> in Kenya
            </span>
          </motion.div>
          
          <div className="flex items-center space-x-2">
            {/* Social links */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-3 mr-6"
            >
              {socialPlatforms.map((platform) => (
                <motion.a
                  key={platform.name}
                  href={platform.url}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className={`bg-white/5 w-10 h-10 rounded-full flex items-center justify-center text-white/70 ${platform.color} transition-all backdrop-blur-sm border border-white/10`}
                  aria-label={platform.name}
                >
                  {platform.icon}
                </motion.a>
              ))}
            </motion.div>
            
            {/* Language selector */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <select className="bg-white/5 text-white px-3 py-2 rounded-lg border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 appearance-none pr-8 backdrop-blur-sm">
                <option>English</option>
                <option>Kiswahili</option>
              </select>
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;