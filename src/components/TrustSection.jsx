import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckSquare, FiBookOpen, FiZap, FiAward, FiUsers, FiTrendingUp } from 'react-icons/fi';

// Animation variants for the container and cards
const containerVariants = {
  animate: { 
    transition: { 
      staggerChildren: 0.15,
      delayChildren: 0.2
    } 
  }
};

const cardVariants = {
  initial: { opacity: 0, y: 40, scale: 0.95 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 0.7, 
      ease: [0.22, 1, 0.36, 1],
    } 
  }
};

// Glow color helper functions
const getGlowColor = (color) => {
  const glowMap = {
    teal: 'rgba(45, 212, 191, 0.3)',
    purple: 'rgba(168, 85, 247, 0.3)',
    yellow: 'rgba(250, 204, 21, 0.3)',
    blue: 'rgba(59, 130, 246, 0.3)'
  };
  return glowMap[color] || glowMap.blue;
};

const getBorderGlowColor = (color) => {
  const glowMap = {
    teal: 'rgba(45, 212, 191, 0.5)',
    purple: 'rgba(168, 85, 247, 0.5)',
    yellow: 'rgba(250, 204, 21, 0.5)',
    blue: 'rgba(59, 130, 246, 0.5)'
  };
  return glowMap[color] || glowMap.blue;
};

const TrustSection = () => {
  const trustItems = [
    { 
      icon: <FiCheckSquare />, 
      title: 'KUCCPS Aligned', 
      desc: 'Seamless integration with the official cluster system, ensuring accuracy and reliability in all recommendations.', 
      color: 'teal',
      stat: '100% Accuracy'
    },
    { 
      icon: <FiBookOpen />, 
      title: '500+ Courses Covered', 
      desc: 'Explore a comprehensive and up-to-date database of university programs across all Kenyan institutions.', 
      color: 'purple',
      stat: '98% Satisfaction'
    },
    { 
      icon: <FiZap />, 
      title: 'Instant Results', 
      desc: 'Receive personalized course matches in under a minute based on your performance and preferences.', 
      color: 'yellow',
      stat: '< 60 Secs'
    },
    { 
      icon: <FiUsers />, 
      title: '10,000+ Students', 
      desc: 'Join a growing community of students who have successfully found their ideal career paths.', 
      color: 'blue',
      stat: 'Trusted Choice'
    }
  ];

  // Tailor colors for gradients and icons
  const colorMap = {
    teal: { 
      icon: 'text-teal-400', 
      gradient: 'from-teal-600 to-cyan-600',
      light: 'bg-teal-500/10',
      stat: 'text-teal-300',
      glow: 'rgba(45, 212, 191, 0.15)'
    },
    purple: { 
      icon: 'text-purple-400', 
      gradient: 'from-purple-600 to-fuchsia-600',
      light: 'bg-purple-500/10',
      stat: 'text-purple-300',
      glow: 'rgba(168, 85, 247, 0.15)'
    },
    yellow: { 
      icon: 'text-yellow-400', 
      gradient: 'from-yellow-600 to-amber-600',
      light: 'bg-yellow-500/10',
      stat: 'text-yellow-300',
      glow: 'rgba(250, 204, 21, 0.15)'
    },
    blue: { 
      icon: 'text-blue-400', 
      gradient: 'from-blue-600 to-indigo-600',
      light: 'bg-blue-500/10',
      stat: 'text-blue-300',
      glow: 'rgba(59, 130, 246, 0.15)'
    },
  };

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            A Foundation of Trust
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Guiding thousands of students to their future with accuracy, comprehensive data, and unmatched speed.
          </p>
        </motion.div>
        
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {trustItems.map((item) => {
            const colors = colorMap[item.color];
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                whileHover={{ 
                  y: -12,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="group relative bg-gradient-to-br from-gray-900/80 via-gray-900/60 to-gray-800/40 backdrop-blur-xl p-6 rounded-2xl border border-white/10 overflow-hidden transition-all duration-500 hover:border-white/20"
                style={{
                  boxShadow: `
                    0 0 0 1px rgba(255, 255, 255, 0.05),
                    0 8px 32px rgba(0, 0, 0, 0.4),
                    0 0 60px ${getGlowColor(item.color)},
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.5)
                  `
                }}
              >
                {/* Dynamic glowing orb background */}
                <div 
                  className={`absolute -inset-10 bg-gradient-to-r ${colors.gradient} opacity-0 group-hover:opacity-[0.03] blur-xl transition-all duration-700 group-hover:scale-110`}
                ></div>
                
                {/* Pulsing border glow */}
                <div 
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${colors.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md`}
                  style={{animation: 'pulse 2s infinite'}}
                ></div>
                
                {/* Sharp border gradient overlay */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-px`}>
                  <div className="w-full h-full rounded-2xl bg-gray-900/95 backdrop-blur-md"></div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon container with enhanced glow */}
                  <div 
                    className={`w-16 h-16 ${colors.light} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl`}
                    style={{
                      boxShadow: `0 0 30px ${colors.glow}, 0 8px 24px rgba(0, 0, 0, 0.3)`
                    }}
                  >
                    <div className={`text-2xl ${colors.icon} filter drop-shadow-lg`}>
                      {item.icon}
                    </div>
                  </div>
                  
                  {/* Title and description */}
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-gray-100 transition-colors" style={{textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'}}>
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-4">{item.desc}</p>
                  
                  {/* Stat badge with glow */}
                  <div 
                    className={`text-xs font-semibold ${colors.stat} inline-flex items-center px-3 py-1 rounded-full ${colors.light} backdrop-blur-sm border transition-all duration-300`}
                    style={{
                      borderColor: `${getBorderGlowColor(item.color)}`,
                      boxShadow: `0 0 15px ${colors.glow}`
                    }}
                  >
                    {item.stat}
                  </div>
                </div>
                
                {/* Enhanced shine effect on hover */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div className="absolute -inset-full top-0 bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:animate-shine group-hover:duration-1000"></div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
        {/* Additional trust indicators */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-10 mt-16 pt-10 border-t border-white/10"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-white">10K+</div>
            <div className="text-white/70 text-sm">Students Helped</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">99%</div>
            <div className="text-white/70 text-sm">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">24/7</div>
            <div className="text-white/70 text-sm">Support</div>
          </div>
        </motion.div>
      </div>
      
      {/* Enhanced custom animations */}
      <style jsx>{`
        @keyframes shine {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        .animate-shine {
          animation: shine 1.5s forwards;
        }
      `}</style>
    </section>
  );
};

export default TrustSection;