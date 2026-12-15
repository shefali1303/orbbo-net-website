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
        <h1>Customer Support</h1>
        {/* <p>We would love to hear from you.</p> */}
        <h3>We’re Here to Help</h3>
        <p>Our dedicated team is at your service for any inquiries regarding – orders, products, or assistance. Simply reach out and we’ll respond with utmost promptness and care.</p>
        <div className="contact-child">
        <p>Phone number: +15672000077</p>
        <p>Email: orbboco@gmail.com</p>
        <p>Timings: M-F 9am to 4pm ET</p>
        </div>
        
      </div>

      {/* Zoho Form */}
      <div className="contact-container">
       
         {/* <iframe
        title="Orbbo Enquiry Form"
        aria-label="Orbbo Enquiry Form"
        className="zoho-form"
      
        src="https://forms.zohopublic.in/medikonda/form/OrbboEnquiryForm/formperma/oMuEqTk8fsthlXGy2qXmqsjqPK9GB-NUmkI5OWIgWDY"
      /> */}


      <iframe aria-label='Orbbo Customer Support' frameborder="0" className="zoho-form" src='https://forms.zohopublic.in/medikonda/form/OrbboCustomerSupport/formperma/MlKoLNESCJnohDPCOJ4dRplcNdVmIkeouRsVyD0wJec' >
</iframe>
        
      </div>

   
    </section>
  );
};

export default Contact;
