import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is Jog & Eat?",
    answer: "Jog & Eat offers healthy, protein-rich breakfast meals for an active lifestyle.",
  },
  {
    question: "Who is Jog & Eat for?",
    answer: "Athletes, gym enthusiasts, busy professionals and residential communities.",
  },
  {
    question: "What food options are available?",
    answer: "Our proposed menu includes chocolate oats, peanut butter dough and avocado smoothies.",
  },
  {
    question: "Can I track calories and protein?",
    answer: "Our planned nutrition tracker helps you monitor your daily calorie and protein intake.",
  },
  {
    question: "How can I place an order?",
    answer: "Ordering details will be available soon.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently Asked <span>Questions</span></h2>
      <p className="faq-subtitle">Everything you need to know about Jog &amp; Eat</p>

      {faqs.map((faq, index) => {
        const isOpen = active === index;

        return (
          <div className={isOpen ? "faq-card active" : "faq-card"} key={faq.question}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setActive(isOpen ? null : index)}
            >
              {faq.question}
              <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <p className="faq-answer" id={`faq-answer-${index}`} hidden={!isOpen}>
              {faq.answer}
            </p>
          </div>
        );
      })}
    </section>
  );
}
