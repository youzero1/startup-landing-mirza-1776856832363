const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at Velocity Labs',
    avatar: 'SC',
    avatarColor: 'from-pink-400 to-rose-500',
    quote: 'LaunchKit has completely transformed how our engineering team operates. We shipped 3x more features in Q3 than ever before. The real-time collaboration tools are genuinely game-changing.',
    stars: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Product Lead at NovaTech',
    avatar: 'MJ',
    avatarColor: 'from-blue-400 to-indigo-500',
    quote: 'The automation workflows alone save us 20+ hours per week. The integrations work flawlessly and the support team is incredibly responsive. Best investment we\'ve made this year.',
    stars: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Engineering Manager at Stackr',
    avatar: 'PP',
    avatarColor: 'from-green-400 to-teal-500',
    quote: 'We evaluated 5 different platforms and LaunchKit won on every metric. The analytics dashboard gives us exactly the visibility we need to keep projects on track and teams accountable.',
    stars: 5,
  },
  {
    name: 'David Kim',
    role: 'Founder at Buildloop',
    avatar: 'DK',
    avatarColor: 'from-purple-400 to-violet-500',
    quote: 'As a solo founder, LaunchKit is like having an entire ops team at my fingertips. The AI assistant handles the busywork so I can focus on building things users love.',
    stars: 5,
  },
  {
    name: 'Emma Rodriguez',
    role: 'VP Engineering at Cloudshift',
    avatar: 'ER',
    avatarColor: 'from-orange-400 to-amber-500',
    quote: 'Migration from our old tools was seamless. The team was onboarded in a day, not weeks. Six months in, our deployment frequency is up 400% and incidents are down 60%.',
    stars: 5,
  },
  {
    name: 'James Liu',
    role: 'Head of Product at Morphic',
    avatar: 'JL',
    avatarColor: 'from-cyan-400 to-sky-500',
    quote: 'The reporting features are exceptional. Board meetings are so much smoother when everyone can see live dashboards. LaunchKit pays for itself 10x over every single month.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Loved by teams worldwide
          </h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            Join thousands of teams who use LaunchKit to build better products, faster.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {/* Quote */}
              <p className="text-gray-700 leading-relaxed flex-1 mb-6">&ldquo;{t.quote}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {[
            { value: '10,000+', label: 'Teams worldwide' },
            { value: '4.9/5', label: 'Average rating' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '3x', label: 'Faster shipping' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-purple-600">{stat.value}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
