import React, { forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = forwardRef((props, ref) => {
  const [activeIndex, setActiveIndex] = React.useState(null);
  const [message, setMessage] = React.useState('');

  const handleBotSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Bot question:', message);
      // Connect to your chatbot API here
      setMessage('');
      alert('Thanks for your question! Our virtual assistant will respond shortly.');
    }
  };

  const faqItems = [
    {
      question: "How accurate are your course recommendations?",
      answer: "Our AI-powered algorithm analyzes your academic performance, interests, and career aspirations against comprehensive university data to deliver matches with 92% accuracy based on historical placement success.",
    },
    {
      question: "Is this service completely free?",
      answer: "Yes, our core matching service is completely free. We're committed to making quality education guidance accessible to all Kenyan students without financial barriers.",
    },
    {
      question: "How current is your university data?",
      answer: "We update our database in real-time with KUCCPS placements and maintain direct integrations with participating universities to ensure you're accessing the most current program information available.",
    },
    {
      question: "Can I save and revisit my results?",
      answer: "Absolutely. Creating a free account allows you to securely save your matches, compare options, and return to your personalized recommendations anytime from any device.",
    },
    {
      question: "What information do I need to get started?",
      answer: "You'll need your KCSE results, subject grades, and some information about your career interests and preferences. The more details you provide, the better our recommendations will be.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 px-4 relative overflow-hidden" ref={ref}>
      {/* Background elements from original code */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-56 h-56 md:w-80 md:h-80 bg-teal-500 rounded-full mix-blend-soft-light filter blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <motion.div 
            className="inline-flex items-center px-4 py-2 rounded-full bg-teal-600 text-white text-sm font-medium mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Frequently Asked Questions
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            How can we help you?
          </h2>
          
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Find answers to common questions about course selection and university matching
          </p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 space-y-4"
        >
          <AnimatePresence>
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-gray-800/40 rounded-xl border border-gray-700 overflow-hidden backdrop-blur-sm"
              >
                <motion.button
                  className="flex justify-between items-center w-full p-5 text-left"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="text-lg font-medium text-white pr-4">
                    {item.question}
                  </span>
                  <motion.div 
                    className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center"
                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-gray-300"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </motion.div>
                </motion.button>
                
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-gray-300">
                        <div className="w-12 h-1 bg-teal-500 rounded-full mb-4"></div>
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bot Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-b from-gray-900/80 to-gray-900/40 p-6 rounded-2xl border border-teal-500/20 hover:border-teal-500/40 transition-all backdrop-blur-sm"
        >
          <div className="flex items-center mb-6">
            <div className="w-14 h-14 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl font-semibold mr-4 shadow-lg">
              🤖
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">
                Ask CourseBot
              </h3>
              <p className="text-gray-300">Instant answers to your questions</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-gray-300">
              Need a quick answer about course requirements, university cutoffs, or application deadlines? 
              Our bot can help you right now!
            </p>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setMessage('What courses can I qualify for with a B- in sciences?')}
                className="p-3 bg-white/5 text-gray-300 rounded-lg text-sm font-medium hover:bg-white/10 border border-white/10 transition-colors"
              >
                Course eligibility
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setMessage('When is the KUCCPS application deadline?')}
                className="p-3 bg-white/5 text-gray-300 rounded-lg text-sm font-medium hover:bg-white/10 border border-white/10 transition-colors"
              >
                Deadlines
              </motion.button>
            </div>

            <form onSubmit={handleBotSubmit} className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your question here..."
                className="flex-1 px-3 py-2 bg-transparent border-0 focus:outline-none text-white placeholder-gray-400"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={!message.trim()}
                className="w-9 h-9 bg-teal-600 rounded-full flex items-center justify-center text-white disabled:opacity-50 hover:bg-teal-500"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

FAQ.displayName = 'FAQ';

export default FAQ;