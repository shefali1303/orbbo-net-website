import React from "react";
import { FiInstagram, FiFacebook, FiMail, FiYoutube } from "react-icons/fi";
import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="orbbo-footer" id="contact">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            ORBBO
          </Link>
          <p>
            Bark powder is dried, finely ground tree bark used in cooking,
            traditional wellness, and skincare. Different trees offer different
            uses—from cinnamon and arjun to neem, bel, and slippery elm.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            {/* <li>
              <a href="#about">About</a>
            </li> */}
            <li>
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <a href="#sourcing">Sourcing</a>
            </li>
            <li>
              <Link to="/contact">Customer Support</Link>
            </li>
          </ul>
        </div>

        {/* Information */}
        <div className="footer-section">
          <h3>Information</h3>

          <ul className="footer-links">
            {/* <li>
              <Link to="/about">About Us</Link>
            </li> */}
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-and-conditions">Terms & Conditions</Link>
            </li>
            <li>
              <Link to="/shipping-policy">Shipping Policy</Link>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="footer-socials">
            {/* <span>
              <FiYoutube size={20} />
            </span> */}

            <a
              href="https://www.youtube.com/@Orbbo-com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch video on YouTube"
            >
              <FiYoutube size={20} />
            </a>
            <span>
              <FiFacebook size={20} />
            </span>
            <span>
              <FiMail size={20} />
            </span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ORBBO All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
