import React, { useEffect } from "react";
import "./Pages.css";

const PageLayout = ({ title, children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <section className="orbbo-info-page">
      <div className="info-page-container">
        <h1>{title}</h1>

        {children}
      </div>
    </section>
  );
};

export default PageLayout;