import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaBullhorn, FaRocket, FaComments } from 'react-icons/fa';
import './SamplePlan.css';

const SamplePlan = () => {
  const plan = {
    timeline: [
      { phase: 'Pre-Launch', weeks: '4-2 weeks before', activities: ['Teaser campaign', 'Social media buzz'], icon: <FaBullhorn /> },
      { phase: 'Launch Week', weeks: 'Week of launch', activities: ['Live demo', 'Q&A session', 'Giveaways'], icon: <FaRocket /> },
      { phase: 'Post-Launch', weeks: '1-4 weeks after', activities: ['Feedback collection', 'Follow-up content'], icon: <FaComments /> }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="sample" className="sample-plan">
      <motion.h3
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <FaClock /> Sample AI-Generated Launch Event Plan
      </motion.h3>
      <motion.div
        className="timeline"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {plan.timeline.map((item, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            variants={itemVariants}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
          >
            <div className="phase-header">
              {item.icon}
              <h4>{item.phase}</h4>
            </div>
            <p><strong>{item.weeks}</strong></p>
            <ul>
              {item.activities.map((activity, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {activity}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default SamplePlan;
