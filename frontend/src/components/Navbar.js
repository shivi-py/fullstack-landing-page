import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="logo">
                    <h2>MyCompany</h2>
                </div>
                
                <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
                    <a href="#home">Home</a>
                    <a href="#projects">Projects</a>
                    <a href="#clients">Clients</a>
                    <a href="#contact">Contact</a>
                </div>
                
                <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;