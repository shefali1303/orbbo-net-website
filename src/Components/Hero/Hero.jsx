import React from "react";
import { FiCheck, FiChevronRight } from "react-icons/fi";
import heroImage from "../../assets/hero.png";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="orbbo-hero" id="home">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <span className="hero-subtitle">
            ROOTED IN NATURE
          </span>

          <h1 className="hero-heading">
           Mimosa Hostilis Root Bark
          </h1>

          <p className="hero-description">
            Bark powder is dried, finely ground tree bark used in cooking, traditional wellness, and skincare.
          </p>

          {/* Information Points */}
          <ul className="hero-features">
            <li>
              <FiCheck />
              <span>Orbbo connects manufacturers, laboratories and brands with premium botanical ingredients sourced from trusted suppliers worldwide.</span>
            </li>

            <li>
              <FiCheck />
              <span>Every ingredient is carefully selected, quality tested and supplied with complete documentation, ensuring consistency across every order.</span>
            </li>

            <li>
              <FiCheck />
              <span>Whether you're developing nutraceuticals, cosmetics, herbal products or functional formulations, Orbbo provides reliable sourcing for your business.</span>
            </li>
          </ul>

          {/* Discover More */}
          {/* <a href="#about" className="hero-button">
            Discover More
            <FiChevronRight size={22} />
          </a> */}

        </div>

        {/* Right Image */}
        <div className="hero-image">
          <img
            src={heroImage}
            alt="Natural botanical foliage"
            fetchPriority="high" 
          />
        </div>

        {/* <img
            src={heroImage}
            alt="Natural botanical foliage"
            fetchPriority="high" 
            className="mimosa"
          /> */}

      </div>
    </section>
  );
};

export default Hero;