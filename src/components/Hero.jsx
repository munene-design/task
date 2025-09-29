import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Define variants outside the component for performance
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const Hero = () => {
  const [activeTab, setActiveTab] = useState('matches');
  
  // Sample course data to make the mockup look real
  const sampleCourses = [
    {
      title: 'BSc. Computer Science',
      university: 'University of Nairobi',
      code: '1245301',
      color: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      icon: '💻',
      rating: 4.8,
      employment: '92%',
      salary: 'KSh 180K+',
      demand: 'High'
    },
    {
      title: 'B. of Medicine & Surgery',
      university: 'Moi University',
      code: '2014115',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      icon: '⚕️',
      rating: 4.9,
      employment: '98%',
      salary: 'KSh 250K+',
      demand: 'Very High'
    },
    {
      title: 'BSc. Civil Engineering',
      university: 'JKUAT',
      code: '3012456',
      color: 'bg-gradient-to-r from-amber-500 to-orange-500',
      icon: '🏗️',
      rating: 4.6,
      employment: '89%',
      salary: 'KSh 160K+',
      demand: 'High'
    }
  ];

  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 px-4 relative overflow-hidden">
      {/* Premium background elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-soft-light filter blur-xl animate-pulse-slow opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500 rounded-full mix-blend-soft-light filter blur-xl animate-pulse-slow opacity-20" style={{animationDelay: '1s'}}></div>
        
        {/* Subtle grid overlay for premium feel */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}></div>
      </div>
      
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="md:w-1/2 text-center md:text-left"
        >
          <motion.div
            variants={fadeIn}
            className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-white/90">Trusted by 10,000+ students</span>
          </motion.div>
          
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              Find Your Perfect{" "}
            </span>
            <span className="bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
              University Course
            </span>
          </motion.h1>
          
          <motion.p
            variants={fadeIn}
            className="text-lg md:text-xl text-white/80 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed"
          >
            Intelligent matching for Form 4 leavers — powered by KUCCPS clusters. Discover your ideal career path in minutes.
          </motion.p>
          
          <motion.div
            variants={fadeIn}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-10"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-600 to-teal-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg flex items-center justify-center gap-2 relative overflow-hidden group"
            >
              <span className="relative z-10">Get Matched Instantly</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 relative z-10" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/5 border border-white/20 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 backdrop-blur-sm hover:backdrop-blur"
            >
              <span>How it Works</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </motion.div>
          
          <motion.div 
            variants={fadeIn}
            className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-white/70 text-sm"
          >
            <div className="flex items-center gap-2 backdrop-blur-sm bg-white/5 rounded-full px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span>Accurate Matching</span>
            </div>
            
            <div className="flex items-center gap-2 backdrop-blur-sm bg-white/5 rounded-full px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
              </div>
              <span>Personalized Results</span>
            </div>
            
            <div className="flex items-center gap-2 backdrop-blur-sm bg-white/5 rounded-full px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span>Secure & Private</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Premium UI Mockup Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="md:w-1/2 w-full max-w-md"
        >
          <div className="p-5 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden backdrop-blur-sm">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.1) 2%, transparent 50%)`,
                backgroundSize: '40px 40px'
              }}></div>
            </div>
            
            {/* Animated border highlight */}
            <div className="absolute inset-0 rounded-2xl p-ply bg-gradient-to-r from-purple-500/10 to-teal-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="flex items-center justify-between px-3 py-2 mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <p className="text-sm font-medium text-gray-200">Your Course Matches</p>
              <div className="w-6 h-6 flex items-center justify-center bg-white/5 rounded hover:bg-white/10 transition-colors cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            
            {/* Tabs for premium feel */}
            <div className="flex mb-4 relative z-10 border-b border-white/10">
              <button 
                className={`px-4 py-2 text-sm font-medium ${activeTab === 'matches' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400'}`}
                onClick={() => setActiveTab('matches')}
              >
                Matches
              </button>
              <button 
                className={`px-4 py-2 text-sm font-medium ${activeTab === 'details' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400'}`}
                onClick={() => setActiveTab('details')}
              >
                Details
              </button>
            </div>
            
            {/* Real content is mapped here */}
            <div className="mt-2 p-4 bg-gray-800/40 rounded-xl space-y-4 relative z-10 backdrop-blur">
              {sampleCourses.map((course, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-4 p-3 bg-gray-700/30 hover:bg-gray-700/50 rounded-lg transition-all cursor-pointer border border-white/5 group"
                >
                  <div className={`w-12 h-12 rounded-lg ${course.color} flex items-center justify-center text-white text-xl flex-shrink-0 shadow-md`}>
                    {course.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-white leading-tight group-hover:text-cyan-300 transition-colors">{course.title}</h4>
                    <p className="text-sm text-gray-300">{course.university}</p>
                    <div className="flex items-center mt-1">
                      <div className="flex items-center text-yellow-400 text-xs mr-3">
                        <span>★</span>
                        <span className="ml-1">{course.rating}</span>
                      </div>
                      <div className="text-xs text-gray-400">Code: {course.code}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Salary</p>
                    <p className="font-medium text-sm text-amber-400">{course.salary}</p>
                  </div>
                </motion.div>
              ))}
              
              <div className="pt-4 flex justify-between items-center border-t border-white/10">
                <div className="text-xs text-gray-400">Based on your KCSE results</div>
                <button className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition-all text-gray-300 hover:text-white flex items-center gap-1">
                  <span>View All</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          {/* Floating elements around the card */}
          <motion.div 
            className="absolute -top-3 -right-3 w-20 h-20 rounded-full bg-purple-500/10 blur-xl z-0"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.div 
            className="absolute -bottom-2 -left-2 w-16 h-16 rounded-full bg-teal-500/10 blur-xl z-0"
            animate={{
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse",
              delay: 1
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;