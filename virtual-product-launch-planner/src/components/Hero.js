import React from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaCalendarAlt, FaLightbulb } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const handleGetStarted = () => {
    document.getElementById('sample').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <FaRocket /> Virtual Product Launch Planner
        </motion.h2>
        <p>AI-powered event planning for new product launches. Generate timelines and activities with simple prompts.</p>
        <motion.button
          className="cta-button"
          whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)' }}
          whileTap={{ scale: 0.9 }}
          onClick={handleGetStarted}
        >
          <FaCalendarAlt /> Get Started
        </motion.button>
      </motion.div>
      <motion.div
        className="hero-image"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.div
          className="icon-placeholder"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <FaLightbulb size={100} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
