'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How does the free plan work?',
    answer: 'The Starter plan is completely free, forever. You get access to core features including 5 projects, up to 3 team members, and 5 GB of storage. No credit card required. Upgrade anytime as your team grows.',
  },
  {
    question: 'Can I switch plans at any time?',
    answer: 'Yes! You can upgrade, downgrade, or cancel your plan at any time. When you upgrade, you\'ll be charged a prorated amount for the remainder of your billing cycle. Downgrades take effect at the next renewal date.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We take security seriously. LaunchKit is SOC 2 Type II certified, uses end-to-end encryption for sensitive data, offers SSO and SAML, and maintains detailed audit logs. Your data is backed up daily and stored in geo-redundant locations.',
  },
  {
    question: 'How does the 30-day money-back guarantee work?',
    answer: 'If you\'re not 100% satisfied with LaunchKit within 30 days of upgrading to a paid plan, just reach out to our support team and we\'ll issue a full refund — no questions asked.',
  },
  {
    question: 'Do you offer discounts for startups or non-profits?',
    answer: 'Yes! We offer a 50% discount for eligible startups (< 2 years old, < $1M raised) and non-profit organizations. Contact our sales team with your details and we\'ll set you up.',
  },
  {
    question: 'What integrations are available?',
    answer: 'LaunchKit integrates with 100+ tools including Slack, GitHub, GitLab, Bitbucket, Figma, Notion, Jira, Linear, Zapier, and many more. Enterprise customers can also build custom integrations using our REST and GraphQL APIs.',
  },
  {
    question: 'How does the AI assistant work?',
    answer: 'Our AI assistant (available on Pro and Enterprise plans) helps you automate repetitive tasks, generate project summaries, draft communications, suggest task priorities, and predict project risks — all within your existing workflow.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Starter plans get community support via our forums and documentation. Pro plans include priority email support with a 24-hour response time. Enterprise plans get a dedicated success manager and a guaranteed 4-hour SLA.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            Can\'t find what you\'re looking for?{' '}
            <a href="#" className="text-primary-600 hover:text-primary-700 underline">Chat with our team</a>.
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    openIndex === index
                      ? 'bg-primary-100 text-primary-600 rotate-45'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
