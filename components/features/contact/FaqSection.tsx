'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How quickly do you reply?',
    answer: 'Usually within 24-48 hours. If something is urgent, put "URGENT" in the subject line and I\'ll bump it to the top.',
  },
  {
    question: 'Do you take on freelance projects?',
    answer: 'Yes, when the project fits what I do well. Tell me what you\'re building and roughly when you need it, and I\'ll tell you honestly whether I can help.',
  },
  {
    question: 'Do you work remotely?',
    answer: 'Yes. I\'ve worked with people across different time zones and I\'m used to async communication — clear notes, short meetings, and solid documentation.',
  },
  {
    question: 'What does a project usually cost?',
    answer: 'It depends on scope and timeline, so I don\'t have a flat rate. Share a few details about what you need and I\'ll give you a real estimate.',
  },
  {
    question: 'Can you jump into an existing codebase?',
    answer: 'That\'s actually my favorite kind of work. I\'m comfortable picking up existing code, getting up to speed quickly, and fitting in with your team\'s process.',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <h2 className="h-section mb-8 font-display font-bold text-paper">Questions</h2>

      <div className="border-b border-line">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="border-t border-line">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className="font-medium text-paper">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-lime transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <p className="max-w-[65ch] pb-6 leading-relaxed text-fog">{faq.answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
