import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaUsers, FaChartLine, FaShieldAlt, FaMobileAlt, FaCloud } from 'react-icons/fa';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <FaBrain />,
      title: 'AI-Powered Insights',
      description: 'Leverage advanced AI to generate personalized launch strategies and predict success metrics.'
    },
    {
      icon: <FaUsers />,
      title: 'Team Collaboration',
      description: 'Seamlessly collaborate with your team in real-time, assign tasks, and track progress.'
    },
    {
      icon: <FaChartLine />,
      title: 'Analytics Dashboard',
      description: 'Monitor launch performance with detailed analytics, engagement metrics, and ROI tracking.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security ensures your data is protected with end-to-end encryption.'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile Optimized',
      description: 'Access your launch plans on-the-go with our fully responsive mobile application.'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Integration',
      description: 'Integrate with popular cloud services for seamless data synchronization and backups.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="features" className="features">
      <motion.h3
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        Powerful Features
      </motion.h3>
      <motion.div
        className="features-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="feature-item"
            variants={itemVariants}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
          >
            <div className="feature-icon">
              {feature.icon}
            </div>
            <h4>{feature.title}</h4>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Features;
