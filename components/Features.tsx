const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Lightning Fast',
    description: 'Optimized for speed at every layer. Experience blazing-fast load times and instant UI responses that delight your users.',
    color: 'from-yellow-400 to-orange-500',
    bg: 'bg-yellow-50',
    border: 'border-yellow-100',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Real-Time Collaboration',
    description: 'Work together seamlessly with your team. Live cursors, instant sync, and conflict resolution built right in.',
    color: 'from-blue-400 to-primary-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified. End-to-end encryption, SSO, RBAC, and audit logs to keep your data safe and compliant.',
    color: 'from-green-400 to-teal-600',
    bg: 'bg-green-50',
    border: 'border-green-100',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Advanced Analytics',
    description: 'Deep insights into your team\'s performance. Custom dashboards, real-time metrics, and automated reports.',
    color: 'from-purple-400 to-pink-500',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Smart Automation',
    description: 'Automate repetitive tasks with our visual workflow builder. Connect your favorite tools and let LaunchKit do the work.',
    color: 'from-indigo-400 to-blue-600',
    bg: 'bg-indigo-50',
    border: 'border-indigo-100',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Developer-First API',
    description: 'RESTful and GraphQL APIs with comprehensive docs. SDKs for every major language and framework.',
    color: 'from-pink-400 to-red-500',
    bg: 'bg-pink-50',
    border: 'border-pink-100',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Everything your team needs
          </h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            From project management to deployment, LaunchKit has the tools to supercharge your entire workflow.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`relative p-6 rounded-2xl ${feature.bg} border ${feature.border} hover:shadow-lg transition-shadow group`}
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Integration logos */}
        <div className="mt-20 text-center">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-8">Integrates with your favorite tools</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {['Slack', 'GitHub', 'Figma', 'Jira', 'Notion', 'Zapier', 'Linear', 'Vercel'].map((tool) => (
              <div key={tool} className="text-gray-400 hover:text-gray-600 transition-colors">
                <div className="w-20 h-8 bg-gray-100 rounded-md flex items-center justify-center">
                  <span className="text-xs font-semibold">{tool}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
