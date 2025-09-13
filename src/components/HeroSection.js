import React from 'react';
import './../styles.css';
import lionAvatar from './../lion-avatar.png'; // Make sure to add your image in src folder

const HeroSection = () => {
  return (
    <div className="hero-section">
      <h1 className="hero-text">
        Let's create a measurable impact on your business.
      </h1>
      <button className="hero-btn">
        Design A Quote
      </button>
      
      <img 
        src={lionAvatar} 
        alt="Leo9 Studio Lion Avatar" 
        className="lion-avatar" 
      />
    </div>
  );
};

export default HeroSection;