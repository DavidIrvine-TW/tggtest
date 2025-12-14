'use client';

import { useState } from 'react';
import './FAQ.css';
import Line from '../Line/Line';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How do I determine if I qualify for compensation?",
    answer: "If you've had a finance agreement like PCP or HP before 2021, you may be eligible for compensation due to mis-selling. Check your eligibility by filling out our online form."
  },
  {
    question: "What criteria must I meet to make a claim?",
    answer: "If you've had a finance agreement like PCP or HP before 2021, you may be eligible for compensation due to mis-selling. Check your eligibility by filling out our online form."
  },
  {
    question: "Does the type of agreement matter (PCP vs. HP)?",
    answer: "If you've had a finance agreement like PCP or HP before 2021, you may be eligible for compensation due to mis-selling. Check your eligibility by filling out our online form."
  }
];

interface FAQProps {
  className?: string;
}

export default function FAQ({ className = '' }: FAQProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // First one expanded by default

  const toggleItem = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className={`faq-section ${className}`}>
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        {FAQ_ITEMS.map((item, index) => (
          <div key={index} className="faq-item">
            <button
              className="faq-question-button"
              onClick={() => toggleItem(index)}
              aria-expanded={expandedIndex === index}
            >
              <span className="faq-toggle-icon">
                {expandedIndex === index ? '−' : '+'}
              </span>
              <span className="faq-question-text">{item.question}</span>
            </button>
            {expandedIndex === index && (
              <p className="faq-answer">{item.answer}</p>
            )}
            <Line />
          </div>
        ))}
      </div>
    </div>
  );
}
