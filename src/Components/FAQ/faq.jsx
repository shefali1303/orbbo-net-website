
import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import "./faq.css";

const faqData = [
  {
    question: "What is Mimosa Hostilis Root Bark?",
    answer:
      "Mimosa Hostilis Root Bark is a botanical material obtained from the root bark of Mimosa tenuiflora.",
  },
  {
    question: "What are its botanical applications?",
    answer:
      "The bark has traditional applications in natural textile dyeing.",
  },
  {
    question: "How should the material be stored?",
    answer:
      "Follow the storage instructions supplied with the material.",
  },
  {
    question: "How can I contact your team?",
    answer:
      "You can reach our team through the Customer support page.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((previousIndex) =>
      previousIndex === index ? null : index
    );
  };

  return (
    <section className="orbbo-faq" id="faq">
      <div className="faq-container">

        {/* Section Heading */}
        <div className="faq-header">
          <span className="faq-subtitle">
            HAVE QUESTIONS?
          </span>

          <h2>Frequently Asked Questions</h2>

          <p>
            Find answers to commonly asked questions.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="faq-list">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <span>{item.question}</span>

                {activeIndex === index ? (
                  <FiMinus size={22} />
                ) : (
                  <FiPlus size={22} />
                )}
              </button>

              <div
                className="faq-answer"
                id={`faq-answer-${index}`}
                aria-labelledby={`faq-question-${index}`}
                aria-hidden={activeIndex !== index}
              >
                <div className="faq-answer-inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
