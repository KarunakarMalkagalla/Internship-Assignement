import React from 'react';
import './../styles.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Leo9</div>
      <div className="nav-links">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#clients">Clients</a>
        <a href="#about">About</a>
        <a href="#knowledge">Knowledge</a>
      </div>
      <button className="contact-btn">Contact</button>
    </nav>
  );
};

export default Navbar;