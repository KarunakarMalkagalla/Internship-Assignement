import React from 'react';
import './../styles.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column footer-brand">
          <div className="footer-logo">Leo9 Studio</div>
          <div className="social-icons">
            {/* Replace with your social media icon links */}
            <a href="#">f</a>
            <a href="#">in</a>
            <a href="#">x</a>
            <a href="#">&</a>
          </div>
          <div className="footer-copyright">
            © Leo9Studio. <br /> All rights reserved 2023
          </div>
        </div>

        <div className="footer-column">
          <h4>Services</h4>
          <ul>
            <li>Design</li>
            <li>Technology</li>
            <li>Neuromarketing</li>
            <li>Digital Marketing</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>About</h4>
          <ul>
            <li>About Us</li>
            <li>Team</li>
            <li>Career</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>Work</li>
            <li>Clients</li>
            <li>Knowledge</li>
            <li>Reach Us</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms of use</li>
            <li>Site Map</li>
            <li>Refund Policy</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;