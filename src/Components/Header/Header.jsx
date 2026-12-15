import React, { useState } from "react";
import "./Header.css";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    console.log("Search:", searchQuery);
  };

  return (
    <header className="orbbo-header">
      {/* Announcement Bar */}
      <div className="announcement-bar">ORBBO | Rooted in Nature</div>

      {/* Navigation */}
      <nav className="orbbo-navbar">
        <div className="navbar-container">
          {/* Logo */}
          {/* <a href="#home" className="navbar-logo" onClick={closeMenu}>
            ORBBO
          </a> */}

          <Link to="/" onClick={closeMenu} className="navbar-logo">
            ORBBO
          </Link>

          {/* Search Bar */}
          {/* <form className="navbar-search" onSubmit={handleSearch} role="search">
            <input
              type="search"
              placeholder="Search..."
              aria-label="Search website"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button type="submit" aria-label="Search">
              <FiSearch size={20} />
            </button>
          </form> */}

          {/* Navigation Links */}
          <ul
            id="orbbo-nav-links"
            className={`navbar-links ${isMenuOpen ? "active" : ""}`}
          >
            <li>
              <Link to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>
            {/* <li>
              <Link to="/about" onClick={closeMenu}>
                About
              </Link>
            </li> */}
            <li>
              <a href="#faq" onClick={closeMenu}>
                FAQ
              </a>
            </li>
            <li>
              <a href="#sourcing" onClick={closeMenu}>
                Sourcing
              </a>
            </li>
            <li>
              <Link to="/contact" onClick={closeMenu}>
                Customer Support
              </Link>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className={`hamburger ${isMenuOpen ? "active" : ""}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="orbbo-nav-links"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
