'use client';

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for individuals and small projects.',
    features: [
      '5 active projects',
      'Up to 3 team members',
      '5 GB storage',
      'Basic analytics',
      'Community support',
      'Core integrations (5)',
    ],
    cta: 'Start for Free',
    ctaHref: '#',
    highlight: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    yearlyPrice: 23,
    description: 'For growing teams who need more power and flexibility.',
    features: [
      'Unlimited projects',
      'Up to 25 team members',
      '100 GB storage',
      'Advanced analytics',
      'Priority support',
      'All integrations (100+)',
      'AI assistant',
      'Custom workflows',
    ],
    cta: 'Start Pro Trial',
    ctaHref: '#',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: 'For large organizations with advanced security and compliance needs.',
    features: [
      'Unlimited everything',
      'Unlimited team members',
      '1 TB storage',
      'Custom analytics & reports',
      'Dedicated support & SLA',
      'All integrations + custom',
      'Advanced AI features',
      'SSO & SAML',
      'SOC 2 & compliance',
    ],
    cta: 'Contact Sales',
    ctaHref: '#',
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Pricing</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            No hidden fees. No surprises. Start free and scale as you grow.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 bg-gray-100 p-1 rounded-full">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                !yearly ? 'bg-white text-gray-900 shadow-md' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                yearly ? 'bg-white text-gray-900 shadow-md' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Yearly
              <span className="ml-1.5 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 ${
                plan.highlight
                  ? 'bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl scale-105 border-0'
                  : 'bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-gradient-to-r from-primary-500 to-purple-600 text-white text-xs font-bold rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-1 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.highlight ? 'text-slate-400' : 'text-gray-500'}`}>{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className={`text-5xl font-black ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                    ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  {(plan.monthlyPrice > 0 || plan.yearlyPrice > 0) && (
                    <span className={`text-sm mb-2 ${plan.highlight ? 'text-slate-400' : 'text-gray-500'}`}>/mo</span>
                  )}
                </div>
                {yearly && plan.monthlyPrice > 0 && (
                  <p className={`text-xs mt-1 ${plan.highlight ? 'text-slate-400' : 'text-gray-400'}`}>
                    Billed annually (${plan.yearlyPrice * 12}/yr)
                  </p>
                )}
              </div>

              <a
                href={plan.ctaHref}
                className={`block text-center w-full py-3 px-6 rounded-xl font-semibold text-sm transition-all mb-8 ${
                  plan.highlight
                    ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white hover:opacity-90 shadow-md'
                    : 'bg-gray-900 text-white hover:bg-gray-700'
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlight ? 'text-primary-400' : 'text-green-500'
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`text-sm ${plan.highlight ? 'text-slate-300' : 'text-gray-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Money-back guarantee */}
        <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            30-day money-back guarantee
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            No credit card required to start
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Cancel anytime
          </div>
        </div>
      </div>
    </section>
  );
}
