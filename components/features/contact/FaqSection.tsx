'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-400">Quick answers to common questions</p>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-sm font-medium text-white">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}