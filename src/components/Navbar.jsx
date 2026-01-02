import React from 'react';
import './Navbar.css';
import logo from '../assets/logo.png';
import { FaMoon, FaSun, FaGlobe } from 'react-icons/fa';

function Navbar({ toggleTheme, currentTheme }) {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <div className="logo">
            <img className="img" src={logo} alt="logo" />
            <span className="logo-text">DOME</span>
          </div>
        </div>

        <ul className="navbar-menu">
          <li><a href="#">Products</a></li>
          <li><a href="#">Coming Soon</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">About Us</a></li>
        </ul>

        <div className="navbar-right">
          <div className="icons">
            <span 
              className="icon-theme" 
              onClick={toggleTheme}
              style={{ cursor: 'pointer' }}
            >
              {currentTheme === 'dark' ? <FaMoon /> : <FaSun />}
            </span>
            <span className="icon-globe"><FaGlobe /></span>
          </div>
          <button className="get-started-btn">Get Started</button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;



  