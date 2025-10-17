import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager at TechCorp',
      content: 'This AI launch planner revolutionized our product launches. We saw a 40% increase in engagement!',
      rating: 5
    },
    {
      name: 'Mike Chen',
      role: 'Marketing Director at InnovateInc',
      content: 'The automated timelines and AI insights saved us weeks of planning time. Highly recommended.',
      rating: 5
    },
    {
      name: 'Emily Davis',
      role: 'Startup Founder',
      content: 'As a small team, this tool leveled the playing field. Our virtual launch was a massive success.',
      rating: 5
    }
  ];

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
    <section id="testimonials" className="testimonials">
      <motion.h3
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        What Our Users Say
      </motion.h3>
      <motion.div
        className="testimonials-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="testimonial-item"
            variants={itemVariants}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
          >
            <FaQuoteLeft className="quote-icon" />
            <p className="testimonial-content">"{testimonial.content}"</p>
            <div className="rating">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <div className="testimonial-author">
              <h5>{testimonial.name}</h5>
              <span>{testimonial.role}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;
