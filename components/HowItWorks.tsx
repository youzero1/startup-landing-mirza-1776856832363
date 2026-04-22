const steps = [
  {
    step: '01',
    title: 'Create your workspace',
    description: 'Sign up in seconds. Set up your team workspace, invite members, and configure your project settings with our guided onboarding.',
    color: 'from-primary-500 to-cyan-500',
  },
  {
    step: '02',
    title: 'Connect your tools',
    description: 'Integrate with 100+ tools you already use. Slack, GitHub, Figma, and more — all connected in one place with no code required.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    step: '03',
    title: 'Build & collaborate',
    description: 'Manage tasks, track progress, and collaborate in real-time. Use our AI assistant to automate repetitive work and focus on what matters.',
    color: 'from-green-500 to-teal-500',
  },
  {
    step: '04',
    title: 'Ship with confidence',
    description: 'Deploy with one click, monitor performance, and gather user feedback — all from your LaunchKit dashboard.',
    color: 'from-orange-500 to-red-500',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Up and running in minutes
          </h2>
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto">
            No lengthy setup. No complex configurations. Just sign up and start shipping.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 via-purple-500 to-orange-500 opacity-30" style={{ left: '12.5%', right: '12.5%' }} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.step} className="relative text-center">
                <div className="relative inline-block mb-6">
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto shadow-lg`}>
                    <span className="text-3xl font-black text-white">{step.step}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute -right-4 top-1/2 -translate-y-1/2 text-slate-600">
                      {/* arrow hidden on mobile */}
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white text-lg font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
          >
            Get started for free
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
