import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    // State to handle mobile menu visibility
    const [isOpen, setIsOpen] = useState(false);

    // Function to toggle the menu state
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        // Header with fixed positioning and dark background
        <header className="navbar-header">
            <div className="container nav-content">
                {/* Logo / Brand Name */}
                <a href="/" className="logo">
                    FIRE<span className="logo-accent">WOLF</span>
                </a>

                {/* Navigation Links */}
                {/* 'open' class will be added for mobile menu when isOpen is true */}
                <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
                    <ul>
                        <li><a href="/" onClick={toggleMenu}>HOME</a></li>
                        <li><a href="/about" onClick={toggleMenu}>ABOUT</a></li>
                        <li><a href="/services" onClick={toggleMenu}>SERVICES</a></li>
                        <li><a href="/plans" onClick={toggleMenu}>PLANS</a></li>
                        <li><a href="/trainers" onClick={toggleMenu}>TRAINERS</a></li>
                        <li><a href="/contact" onClick={toggleMenu}>CONTACT</a></li>
                        {/* Call to Action Button in Navbar */}
                        <li><button className="btn-nav">JOIN US</button></li>
                    </ul>
                </nav>

                {/* Hamburger Icon for Mobile */}
                <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;