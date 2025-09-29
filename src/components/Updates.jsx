import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Updates = React.forwardRef((props, ref) => {
  const [activeUpdate, setActiveUpdate] = useState(0);
  const [selectedUpdate, setSelectedUpdate] = useState(null);
  const [filter, setFilter] = useState('all');

  const updates = [
    {
      id: 1,
      date: "May 15, 2023",
      title: "New Medicine Programs Added",
      content: "We've partnered with 5 additional universities to offer more medical programs including dentistry and pharmacy. These programs have been vetted for quality and accreditation.",
      category: "New Programs",
      icon: "⚕️",
      extendedContent: "Explore programs at University of Nairobi and Moi University. Applications open now—secure your spot today!"
    },
    {
      id: 2,
      date: "April 28, 2023",
      title: "Mobile App Launch",
      content: "Our mobile app is now available on iOS and Android. Get course matches on the go with enhanced features like offline access and push notifications for application deadlines.",
      category: "Product Update",
      icon: "📱",
      extendedContent: "Download via App Store or Google Play. First 1,000 users get premium access free for 30 days."
    },
    {
      id: 3,
      date: "April 10, 2023",
      title: "KUCCPS 2023 Placement Updates",
      content: "Updated our system with the latest KUCCPS placement data for 2023 admissions. This includes new cut-off points and program requirements for all participating universities.",
      category: "Data Update",
      icon: "📊",
      extendedContent: "Cluster points revised for engineering and business streams. Check eligibility with our new simulator tool."
    },
    {
      id: 4,
      date: "March 22, 2023",
      title: "Scholarship Opportunities",
      content: "Added a new scholarship matching feature that connects eligible students with available funding opportunities based on their course selections and background.",
      category: "New Feature",
      icon: "🎓",
      extendedContent: "Over 50 scholarships listed, including government and private funds. Match in under 2 minutes."
    }
  ];

  // Filtered updates
  const filteredUpdates = filter === 'all' ? updates : updates.filter(u => u.category === filter);

  // Timeline progress animation
  const timelineVariants = {
    hidden: { width: 0 },
    visible: { width: '100%', transition: { duration: 2, ease: 'easeOut' } }
  };

  // Card variants for shimmer and lift
  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    hover: { y: -8, scale: 1.02, boxShadow: '0 20px 40px rgba(94, 234, 212, 0.2)' },
    tap: { y: -4, scale: 0.98 }
  };

  // Fixed: Simple icon pulse animation (no index dependency)
  const iconVariants = {
    animate: { 
      scale: [1, 1.1, 1], 
      transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } 
    }
  };

  // Modal variants
  const modalVariants = {
    hidden: { opacity: 0, y: '100vh' },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { opacity: 0, y: '100vh', transition: { duration: 0.3 } }
  };

  // Particle animation (floating elements)
  const particles = Array.from({ length: 6 }, (_, i) => ({
    delay: i * 0.5,
    x: Math.random() * 100,
    y: Math.random() * 100
  }));

  return (
    <section  className="py-12 md:py-20 px-4 relative overflow-hidden">
      {/* Background elements (unchanged) */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl"></div>
      </div>

      {/* Floating particles for eye-catch */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-teal-400/30 rounded-full mix-blend-soft-light"
          style={{ top: `${p.y}%`, left: `${p.x}%` }}
          animate={{ 
            rotate: 360, 
            y: [0, -20, 0], 
            opacity: [0.5, 1, 0.5] 
          }}
          transition={{ duration: 10, repeat: Infinity, delay: p.delay }}
        />
      ))}

      <div className="container mx-auto relative z-10 max-w-6xl">
        {/* Header with timeline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12 relative"
        >
          {/* Animated timeline bar */}
          <motion.div 
            className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-full max-w-md h-1 bg-gray-700 rounded-full overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={timelineVariants}
          >
            <motion.div className="h-full bg-gradient-to-r from-teal-400 to-blue-500" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-teal-400 via-white to-blue-400 bg-clip-text text-transparent">
            Latest Updates
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Stay informed about new features, program additions, and important announcements
          </p>
        </motion.div>

        {/* Filter toggles */}
        <div className="flex justify-center mb-6 gap-2 flex-wrap">
          {['all', 'New Programs', 'Product Update', 'Data Update', 'New Feature'].map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat === 'all' ? 'all' : cat.toLowerCase().replace(' ', '-'))}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === (cat === 'all' ? 'all' : cat.toLowerCase().replace(' ', '-'))
                  ? 'bg-teal-500/20 text-teal-300 border border-teal-400/30'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {filteredUpdates.map((update, index) => (
            <motion.div
              key={update.id}
              layoutId={`update-${update.id}`}
              variants={cardVariants}
              initial="initial"
              whileInView="animate"
              whileHover="hover"
              whileTap="tap"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br from-gray-800/60 via-gray-900/80 to-black/50 p-6 rounded-2xl border border-white/10 hover:border-teal-400/40 transition-all cursor-pointer h-full backdrop-blur-md relative overflow-hidden ${
                activeUpdate === index ? 'ring-2 ring-teal-500/40' : ''
              }`}
              onClick={() => setSelectedUpdate(update)}
            >
              {/* Shimmer overlay on hover */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 1.5 }}
              />
              <div className="flex items-start mb-4 relative z-10">
                <motion.div 
                  className="text-2xl mr-4 flex-shrink-0"
                  variants={iconVariants}
                  animate="animate"
                >
                  {update.icon}
                </motion.div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-300 text-xs rounded-full backdrop-blur-sm">
                      {update.category}
                    </span>
                    <span className="text-white/60 text-sm">{update.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mt-3 mb-3">{update.title}</h3>
                  <p className="text-white/70 text-sm">{update.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive modal */}
        <AnimatePresence>
          {selectedUpdate && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedUpdate(null)}
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.y > 100) {
                  setSelectedUpdate(null);
                }
              }}
            >
              <motion.div
                layoutId={`update-${selectedUpdate.id}`}
                className="bg-gradient-to-b from-gray-800/90 to-gray-900/90 max-w-2xl w-full max-h-[80vh] overflow-y-auto rounded-2xl p-8 border border-teal-400/30"
                onClick={e => e.stopPropagation()}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-start">
                    <div className="text-3xl mr-4">{selectedUpdate.icon}</div>
                    <div>
                      <span className="px-3 py-1 bg-teal-500/20 text-teal-300 text-xs rounded-full">
                        {selectedUpdate.category}
                      </span>
                      <h3 className="text-2xl font-bold text-white mt-2">{selectedUpdate.title}</h3>
                      <p className="text-white/60 text-sm mt-1">{selectedUpdate.date}</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedUpdate(null)}
                    className="text-white/70 hover:text-white text-2xl"
                  >
                    ×
                  </motion.button>
                </div>
                <p className="text-white/80 mb-4">{selectedUpdate.content}</p>
                <p className="text-white/70 italic mb-6">{selectedUpdate.extendedContent}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/30 text-teal-300 px-6 py-3 rounded-full font-medium"
                >
                  Learn More
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Button */}
        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(94, 234, 212, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              console.log('🎉 View All Updates - Confetti burst!');
            }}
            className="bg-gradient-to-r from-teal-500/20 to-blue-500/20 hover:from-teal-500/30 hover:to-blue-500/30 border border-teal-400/30 text-white px-6 py-3 rounded-full font-medium transition-all flex items-center justify-center gap-2 mx-auto backdrop-blur-sm"
          >
            <span>View All Updates</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </motion.button>
        </div>
      </div>
    </section>
  );
});

export default Updates;