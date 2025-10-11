import React from 'react';
import './About.css';
import black from "../assets/black.jpg"

const About = () => {
  return (
    <div className="about-page">
      
      {/* Hero-style About Introduction */}
      <section className="about-hero section-padding text-center">
        <div className="container">
          <h1 className="text-primary">OUR FIRE, YOUR STRENGTH</h1>
          <p className="about-subtitle">
            We are more than just a gym. We are a community built on discipline, dedication, and transformation.
          </p>
          <div className="about-hero-divider"></div>
        </div>
      </section>

      {/* Mission & Vision Section (Two Column Layout) */}
      <section className="mission-vision section-padding">
        <div className="container mission-grid">
          
          <div className="mission-text">
            <h2>THE FIREWOLF MISSION</h2>
            <p>
              Founded on the belief that fitness is the ultimate power, FireWolf is dedicated to helping you **unleash your inner beast**. Our mission is to provide state-of-the-art facilities, expert coaching, and a high-energy environment that pushes you past your perceived limits.
            </p>
            <p>
              We focus on holistic development, combining **intense physical training** with **sound nutritional guidance**. Whether you're a beginner or a seasoned athlete, we have the programs and the passion to fuel your journey.
            </p>
            <button className="btn-primary">MEET OUR TEAM</button>
          </div>

          <div className="mission-image-wrapper">
            {/* Replace with your impactful image URL */}
            <img 
              src={black}
              alt="Motivated fitness athlete lifting weights"
              className="mission-image" 
            />
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="core-values section-padding text-center">
        <div className="container">
          <h2 className="text-primary">OUR CORE VALUES</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>DEDICATION</h3>
              <p>Commitment to the grind and continuous improvement.</p>
            </div>
            <div className="value-card">
              <h3>DISCIPLINE</h3>
              <p>The foundation of all fitness success and mental toughness.</p>
            </div>
            <div className="value-card">
              <h3>COMMUNITY</h3>
              <p>Supporting each other to achieve collective and personal goals.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;