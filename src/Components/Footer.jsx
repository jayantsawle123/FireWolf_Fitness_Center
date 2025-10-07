import { Link } from "react-router-dom";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* 🔥 Logo */}
        <div className="footer-logo">
          <h2>🔥 FireWolf Fitness</h2>
          <p>Your Transformation, Our Mission 💪</p>

          {/* 🔥 Social Icons */}
          <div className="footer-social">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* 🔥 Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/plans">Plans</Link></li>
            <li><Link to="/trainers">Trainers</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* 🔥 Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@firewolffitness.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Bhopal, India</p>
        </div>
      </div>

      {/* 🔥 Bottom line */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} FireWolf Fitness Center. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
