export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-sans">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 min-h-screen">
        <p className="text-sm font-semibold tracking-widest uppercase text-indigo-400 mb-4">
          DongJin Studio
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold leading-tight tracking-tight text-white max-w-4xl">
          We Build Digital Products
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl">
          A tech agency turning bold ideas into production-ready software — fast, clean, and at scale.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
          >
            Start a Project
          </a>
          <a
            href="#services"
            className="px-8 py-3 rounded-full border border-white/20 hover:border-white/50 text-zinc-300 font-semibold transition-colors"
          >
            Our Services
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-[#111111]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4">What We Do</h2>
          <p className="text-zinc-400 text-center mb-16 max-w-xl mx-auto">
            End-to-end digital solutions built with modern technology stacks.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Web",
                icon: "🌐",
                desc: "High-performance web apps and marketing sites built with Next.js, React, and modern CSS.",
              },
              {
                title: "App",
                icon: "📱",
                desc: "Cross-platform mobile apps for iOS and Android using React Native and native toolchains.",
              },
              {
                title: "API",
                icon: "⚡",
                desc: "Scalable REST and GraphQL APIs, microservices, and backend infrastructure that handle production load.",
              },
              {
                title: "AI",
                icon: "🤖",
                desc: "LLM integrations, AI-powered features, and custom machine-learning pipelines for your product.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-indigo-500/50 transition-colors"
              >
                <span className="text-3xl">{service.icon}</span>
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">About DongJin Studio</h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-4">
            DongJin Studio is a lean, senior-led tech agency. We partner with startups and established companies
            to design, build, and ship digital products that matter.
          </p>
          <p className="text-zinc-400 text-lg leading-relaxed">
            We believe great software is clear, fast, and maintainable. Every engagement is hands-on — no
            outsourcing, no offshore relay. Just focused engineers who care about your outcome.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-[#111111]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Let&apos;s Work Together</h2>
          <p className="text-zinc-400 mb-10">
            Have a project in mind? Drop us a message and we&apos;ll get back to you within 24 hours.
          </p>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
            />
            <textarea
              rows={4}
              placeholder="Tell us about your project"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 resize-none"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-600 text-sm border-t border-white/5">
        © {new Date().getFullYear()} DongJin Studio. All rights reserved.
      </footer>
    </div>
  );
}
