import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <motion.div
        className="about-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h3>About the AI Tool</h3>
        <p>
          Our AI Virtual Product Launch Planner uses advanced prompts to generate comprehensive event plans for new product launches.
          It creates detailed timelines and activity lists to ensure successful virtual events.
        </p>
        <ul>
          <li>Automated timeline generation</li>
          <li>Customizable event activities</li>
          <li>AI-driven insights for engagement</li>
        </ul>
      </motion.div>
    </section>
  );
};

export default About;
