import React from 'react';
import './Footer.css';
// Agar aapko icons use karne hain, toh aapko koi library (jaise react-icons) install karni hogi.

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container footer-content">
        
        {/* Brand and Copyright */}
        <div className="footer-brand">
          <a href="/" className="logo footer-logo">
            FIRE<span className="logo-accent">WOLF</span>
          </a>
          <p className="copyright">
            &copy; {new Date().getFullYear()} FireWolf Fitness Center. All rights reserved.
          </p>
          <p className="tagline">Unleash Your Inner Beast.</p>
        </div>

        {/* Quick Links Section */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Classes</a></li>
            <li><a href="/plans">Pricing</a></li>
            <li><a href="#faq">FAQs</a></li>
          </ul>
        </div>

        {/* Contact Info Section */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: info@firewolffitness.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: 123 Fitness Ave, Gym City, India</p>
        </div>

        {/* Social Media Section */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            {/* Replace with actual icon components like <FaFacebook /> */}
            <a href="#" aria-label="Facebook" className="social-icon">FB</a>
            <a href="#" aria-label="Instagram" className="social-icon">IG</a>
            <a href="#" aria-label="Twitter" className="social-icon">TW</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;