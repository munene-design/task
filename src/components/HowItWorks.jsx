import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Glow color helper functions
const getGlowColor = (color) => {
  const glowMap = {
    blue: 'rgba(59, 130, 246, 0.3)',
    purple: 'rgba(168, 85, 247, 0.3)',
    pink: 'rgba(236, 72, 153, 0.3)',
    teal: 'rgba(20, 184, 166, 0.3)'
  };
  return glowMap[color] || glowMap.blue;
};

const getBorderGlowColor = (color) => {
  const glowMap = {
    blue: 'rgba(59, 130, 246, 0.5)',
    purple: 'rgba(168, 85, 247, 0.5)',
    pink: 'rgba(236, 72, 153, 0.5)',
    teal: 'rgba(20, 184, 166, 0.5)'
  };
  return glowMap[color] || glowMap.blue;
};

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState(null);
  
  const steps = [
    { 
      step: '1', 
      icon: '📝', 
      title: 'Enter grades', 
      desc: 'Input your KCSE results and subject scores',
      details: 'Our system analyzes your performance across all subjects to identify your strengths and optimal career paths.',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      glow: 'rgba(59, 130, 246, 0.15)'
    },
    { 
      step: '2', 
      icon: '⚖️', 
      title: 'Adjust preferences', 
      desc: 'Prioritize what matters most to you',
      details: 'Customize your preferences by adjusting the importance of different factors like career prospects, interests, and university preferences.',
      color: 'purple',
      gradient: 'from-purple-500 to-indigo-500',
      glow: 'rgba(168, 85, 247, 0.15)'
    },
    { 
      step: '3', 
      icon: '❤️', 
      title: 'Choose interests', 
      desc: 'Select fields that genuinely interest you',
      details: 'Tell us about your passions and interests to help us match you with courses that align with what you love doing.',
      color: 'pink',
      gradient: 'from-pink-500 to-rose-500',
      glow: 'rgba(236, 72, 153, 0.15)'
    },
    { 
      step: '4', 
      icon: '🎯', 
      title: 'Get matches', 
      desc: 'Receive personalized recommendations',
      details: 'Get tailored course recommendations that match your academic profile and preferences with accuracy scores for each suggestion.',
      color: 'teal',
      gradient: 'from-teal-500 to-emerald-500',
      glow: 'rgba(20, 184, 166, 0.15)'
    }
  ];

  return (
    <section className="py-12 md:py-20 px-4 relative overflow-hidden">
      {/* Enhanced background elements with animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-56 h-56 md:w-80 md:h-80 bg-teal-500 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-2/3 left-1/3 w-48 h-48 md:w-64 md:h-64 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="container mx-auto relative z-10 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto px-2">
            Discover your ideal university course in four simple steps
          </p>
        </motion.div>
        
        {/* Mobile step navigation */}
        <div className="flex justify-center mb-6 md:mb-8 lg:hidden">
          <div className="flex space-x-2 bg-white/10 rounded-full p-1 overflow-x-auto backdrop-blur-md border border-white/10">
            {steps.map((step, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all whitespace-nowrap backdrop-blur-sm ${
                  activeStep === index 
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg' 
                    : 'text-white/70 hover:text-white bg-white/5'
                }`}
                style={{
                  boxShadow: activeStep === index ? `0 0 20px ${getGlowColor(step.color)}` : 'none'
                }}
              >
                Step {index + 1}
              </button>
            ))}
          </div>
        </div>
        
        {/* Steps container */}
        <div className="relative">
          {/* Enhanced illuminated connector line for desktop */}
          <div 
            className="hidden lg:block absolute left-20 right-20 top-28 h-1.5 rounded-full z-0 backdrop-blur-sm"
            style={{
              background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.4) 0%, rgba(168, 85, 247, 0.4) 35%, rgba(236, 72, 153, 0.4) 65%, rgba(20, 184, 166, 0.4) 100%)',
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.2), 0 0 40px rgba(168, 85, 247, 0.1)'
            }}
          ></div>
          
          {/* Illuminated step connection dots */}
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="hidden lg:block absolute top-28 w-4 h-4 rounded-full transform -translate-y-1/2 z-10"
              style={{ 
                left: `${20 + (index * (60 / (steps.length - 1)))}%`,
                background: `linear-gradient(135deg, ${step.gradient.replace('from-', '').replace('to-', '').replace('-500', '-400')})`,
                boxShadow: `0 0 20px ${getGlowColor(step.color)}, 0 0 40px ${getGlowColor(step.color)}`
              }}
              animate={{
                scale: hoveredStep === index ? 1.3 : 1,
                boxShadow: hoveredStep === index ? 
                  `0 0 30px ${getGlowColor(step.color)}, 0 0 60px ${getGlowColor(step.color)}` : 
                  `0 0 20px ${getGlowColor(step.color)}, 0 0 40px ${getGlowColor(step.color)}`
              }}
              transition={{ duration: 0.3 }}
            ></motion.div>
          ))}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {steps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className={`${activeStep === index ? 'block' : 'hidden lg:block'}`}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-gradient-to-br from-gray-900/80 via-gray-900/60 to-gray-800/40 p-6 md:p-7 rounded-2xl border border-white/10 hover:border-white/20 transition-all h-full relative overflow-hidden group backdrop-blur-xl"
                  style={{
                    boxShadow: `
                      0 0 0 1px rgba(255, 255, 255, 0.05),
                      0 8px 32px rgba(0, 0, 0, 0.4),
                      0 0 60px ${getGlowColor(item.color)},
                      inset 0 1px 0 rgba(255, 255, 255, 0.1),
                      inset 0 -1px 0 rgba(0, 0, 0, 0.5)
                    `
                  }}
                  onHoverStart={() => {
                    setHoveredStep(index);
                    setActiveStep(index);
                  }}
                  onHoverEnd={() => setHoveredStep(null)}
                >
                  {/* Dynamic glowing orb background */}
                  <div 
                    className={`absolute -inset-10 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-[0.03] blur-xl transition-all duration-700 group-hover:scale-110`}
                  ></div>
                  
                  {/* Pulsing border glow */}
                  <div 
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md`}
                    style={{animation: 'pulse 2s infinite'}}
                  ></div>
                  
                  {/* Step number for mobile */}
                  <div className="lg:hidden text-xs font-semibold text-teal-300 mb-2" style={{textShadow: '0 0 10px rgba(94, 234, 212, 0.5)'}}>
                    STEP {item.step}
                  </div>
                  
                  {/* Enhanced illuminated step indicator for desktop */}
                  <motion.div 
                    className="hidden lg:flex absolute -top-4 -left-4 w-12 h-12 rounded-full items-center justify-center text-white font-bold text-lg z-10 border-2 border-white/20 backdrop-blur-md"
                    style={{
                      background: `linear-gradient(135deg, ${item.gradient.replace('from-', '').replace('to-', '').replace('-500', '-400')})`
                    }}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    animate={{ 
                      scale: hoveredStep === index ? 1.1 : 1,
                      boxShadow: hoveredStep === index ? 
                        `0 0 30px ${getGlowColor(item.color)}, 0 0 60px ${getGlowColor(item.color)}` : 
                        `0 0 20px ${getGlowColor(item.color)}`
                    }}
                  >
                    {item.step}
                  </motion.div>
                  
                  {/* Icon with enhanced glow background */}
                  <div className="w-16 h-16 mx-auto lg:mx-0 lg:mb-4 rounded-xl mb-4 flex items-center justify-center text-2xl relative">
                    <motion.div 
                      className={`w-14 h-14 rounded-lg bg-gradient-to-r ${item.gradient} flex items-center justify-center text-white text-2xl relative`}
                      animate={{
                        boxShadow: hoveredStep === index ? 
                          `0 0 40px ${item.glow}, 0 8px 24px rgba(0, 0, 0, 0.3)` :
                          `0 0 20px ${item.glow}, 0 4px 12px rgba(0, 0, 0, 0.2)`
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.icon}
                      {/* Icon glow effect */}
                      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.div>
                  </div>
                  
                  <div className="flex flex-col items-center text-center lg:block lg:text-left">
                    <div className="flex-1">
                      <h3 
                        className="text-xl md:text-2xl font-bold mb-2 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
                        style={{textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'}}
                      >
                        {item.title}
                      </h3>
                      
                      <p className="text-white/80 text-sm md:text-base mb-4">{item.desc}</p>
                    </div>
                  </div>
                  
                  {/* Expandable details for mobile */}
                  <div className="mt-4 lg:mt-6">
                    <div className="lg:hidden">
                      <button 
                        onClick={() => setActiveStep(activeStep === index ? -1 : index)}
                        className="flex items-center text-teal-400 text-sm font-semibold"
                        style={{textShadow: '0 0 10px rgba(94, 234, 212, 0.3)'}}
                      >
                        <span>{activeStep === index ? 'Less info' : 'More info'}</span>
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className={`h-4 w-4 ml-1 transition-transform ${activeStep === index ? 'rotate-180' : ''}`}
                          viewBox="0 0 20 20" 
                          fill="currentColor"
                        >
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                      
                      {activeStep === index && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-2 text-white/60 text-sm p-3 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm"
                          style={{
                            boxShadow: `0 0 20px ${getGlowColor(item.color)}/20`
                          }}
                        >
                          {item.details}
                        </motion.div>
                      )}
                    </div>
                    
                    {/* Enhanced illuminated details on desktop */}
                    <motion.div 
                      className="hidden lg:block text-white/60 text-sm mt-2 p-3 rounded-lg border border-white/10 backdrop-blur-sm"
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: hoveredStep === index ? 1 : 0.7,
                        boxShadow: hoveredStep === index ? 
                          `0 0 30px ${getGlowColor(item.color)}/30` : 
                          `0 0 15px ${getGlowColor(item.color)}/10`
                      }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)'
                      }}
                    >
                      {item.details}
                    </motion.div>
                  </div>
                  
                  {/* Enhanced interactive hover element for desktop */}
                  <motion.div 
                    className="hidden lg:flex absolute bottom-4 right-4 w-8 h-8 rounded-full items-center justify-center transition-all duration-300 backdrop-blur-sm"
                    style={{
                      background: `linear-gradient(135deg, ${item.gradient.replace('from-', '').replace('to-', '').replace('-500', '-400')})`,
                      boxShadow: `0 0 15px ${getGlowColor(item.color)}`
                    }}
                    animate={{ 
                      opacity: hoveredStep === index ? 1 : 0,
                      scale: hoveredStep === index ? 1.2 : 1
                    }}
                    whileHover={{ scale: 1.3 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </motion.div>
                  
                  {/* Enhanced shine effect on hover */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl">
                    <div className="absolute -inset-full top-0 bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:animate-shine group-hover:duration-1000"></div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Interactive CTA with illumination */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 md:mt-16 px-2"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 10px 25px -5px rgba(94, 234, 212, 0.3), 0 0 30px rgba(94, 234, 212, 0.2)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg w-full max-w-xs relative overflow-hidden"
            style={{
              boxShadow: '0 0 20px rgba(94, 234, 212, 0.3)'
            }}
          >
            <span className="relative z-10">Start Your Journey Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
          </motion.button>
          
          <p className="text-white/60 mt-3 md:mt-4 text-sm">
            Join thousands of students who found their perfect course
          </p>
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

export default HowItWorks;