import React, { useEffect } from "react";
import "./Contact.css";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="orbbo-contact">
      {/* Contact Banner */}
      <div className="contact-banner">
        <h1>Contact Us</h1>
        <p>We would love to hear from you.</p>
      </div>

      {/* Zoho Form */}
      <div className="contact-container">
       
         <iframe
        title="Orbbo Enquiry Form"
        aria-label="Orbbo Enquiry Form"
        className="zoho-form"
      
        src="https://forms.zohopublic.in/medikonda/form/OrbboEnquiryForm/formperma/oMuEqTk8fsthlXGy2qXmqsjqPK9GB-NUmkI5OWIgWDY"
      />
        
      </div>

   
    </section>
  );
};

export default Contact;
