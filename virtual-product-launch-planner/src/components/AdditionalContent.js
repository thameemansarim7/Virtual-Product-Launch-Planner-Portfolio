import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaUsers, FaChartLine } from 'react-icons/fa';
import './AdditionalContent.css';

const AdditionalContent = () => {
  return (
    <section className="additional-content">
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Why Choose Our AI Launch Planner?
      </motion.h3>
      <motion.div className="content-grid" initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.div className="content-item" variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } }}>
          <div className="content-icon">
            <FaBrain />
          </div>
          <h4>AI-Powered Planning</h4>
          <p>Leverage AI to create detailed and customized launch plans quickly and efficiently.</p>
        </motion.div>
        <motion.div className="content-item" variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } }}>
          <div className="content-icon">
            <FaUsers />
          </div>
          <h4>Collaborative Tools</h4>
          <p>Work seamlessly with your team using integrated collaboration features.</p>
        </motion.div>
        <motion.div className="content-item" variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}>
          <div className="content-icon">
            <FaChartLine />
          </div>
          <h4>Insightful Analytics</h4>
          <p>Track your launch progress and engagement with real-time analytics.</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AdditionalContent;
