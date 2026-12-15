import React from "react";
// import sourcingImage from "../../assets/image.png";
import sourcingImage from "../../assets/mimosa-worldwide.png"
import "./Sourcing.css";

const sourcingData = [
  {
    title: "Supplier selection",
    description:
      "We work with suppliers who can document where the root bark was sourced and how it was processed.",
  },
  {
    title: "Quality review",
    description:
      "We review product specifications and available test results when assessing a lot for supply.",
  },
  {
    title: "Batch traceability",
    description:
      "We use lot numbers to match the material we supply to its batch records, including a certificate of analysis (COA) where available.",
  },
  {
    title: "Bulk supply and shipping",
    description:
      "We confirm availability and shipping options based on the order quantity and destination.",
  },
  
];

const SourcingBanner = () => {
  return (
    <section className="sourcing-banner">
      <div className="sourcing-container">

        {/* Left Content */}
        <div className="sourcing-content" id="sourcing">
          <h2>
            HOW ORBBO APPROACHES BOTANICAL SOURCING
          </h2>

          <ul className="sourcing-list" >
            {sourcingData.map((item, index) => (
              <li key={index}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Image */}
        <div className="sourcing-image">
          <img
            src={sourcingImage}
            alt="Botanical sourcing illustration"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
};


export default SourcingBanner;