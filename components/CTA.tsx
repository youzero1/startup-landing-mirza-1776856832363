export default function CTA() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-primary-600 via-purple-600 to-indigo-700 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 70%)' }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/20 border border-white/30 rounded-full text-white text-sm font-medium mb-8">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l14 9-14 9V3z" />
          </svg>
          Start building today — it\'s free
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
          Ready to ship faster?<br />
          <span className="text-white/80">Your team will love it.</span>
        </h2>

        <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
          Join 10,000+ teams who use LaunchKit to collaborate better and ship great products. Get started in minutes, no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 text-lg font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Get Started Free
          </a>
          <a
            href="#"
            className="w-full sm:w-auto px-8 py-4 bg-white/15 text-white text-lg font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all"
          >
            Book a Demo
          </a>
        </div>

        <p className="text-white/60 text-sm">
          Free forever on Starter plan · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
