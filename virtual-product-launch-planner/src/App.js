import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import AdditionalContent from './components/AdditionalContent';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import SamplePlan from './components/SamplePlan';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <AdditionalContent />
      <Features />
      <Testimonials />
      <SamplePlan />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
