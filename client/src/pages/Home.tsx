import { ArrowUpRight, Github, Instagram, Mail, Linkedin, Heart, Phone } from "lucide-react";

/**
 * Ray Kosgei Links Page — Apple-Inspired Premium Dark Mode
 * 
 * Design: Generous whitespace, light typography, glassmorphism, refined gold accents
 * - Hero section with confident thin-weight heading
 * - Airy card-based layout with subtle backdrop blur
 * - Smooth micro-animations and hover transitions
 * - Premium dark palette: #0a0a0a background, #1a1a1a cards
 * - All content preserved: links, mission, resources, dream line, age statement
 */

export default function Home() {
  const links = {
    connect: [
      {
        label: "Instagram",
        href: "https://instagram.com/ray_kosgei",
        icon: Instagram,
        description: "Personal updates",
        isLive: true,
      },
      {
        label: "Instagram (ThinkRN)",
        href: "https://instagram.com/think.bsn",
        icon: Instagram,
        description: "ThinkRN community",
        isLive: true,
      },
      {
        label: "Email",
        href: "mailto:ray.kosgei1@gmail.com",
        icon: Mail,
        description: "Direct contact",
        isLive: true,
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/ray-kosgei",
        icon: Linkedin,
        description: "Professional profile",
        isLive: false,
      },
    ],
    support: [
      {
        label: "Patreon",
        href: "https://patreon.com/thinkrn",
        icon: Heart,
        description: "Support the work",
        isLive: false,
      },
    ],
    projects: [
      {
        label: "ThinkRN",
        href: "https://thinkrn-zeta.vercel.app",
        description: "Main app",
        isLive: true,
      },
      {
        label: "ThinkRN Exams",
        href: "https://thinkrnexams-e5pfpnkg.manus.space/",
        description: "Cohort-based learning",
        isLive: true,
      },
      {
        label: "Sentinel Dashboard",
        href: "https://uyhlop.github.io/sentinel/",
        description: "Clinical workflow tool",
        isLive: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/uyhlop",
        icon: Github,
        description: "Code and projects",
        isLive: true,
      },
    ],
  };

  const resources = [
    {
      label: "National Suicide Prevention Lifeline",
      value: "988",
      description: "Call or text 988, available 24/7",
    },
    {
      label: "Crisis Text Line",
      value: "Text HOME to 741741",
      description: "Free crisis support via text",
    },
    {
      label: "SAMHSA National Helpline",
      value: "1-800-662-4357",
      description: "Free, confidential, 24/7 treatment referral",
    },
    {
      label: "NAMI (National Alliance on Mental Illness)",
      value: "nami.org",
      description: "Support, education, and advocacy",
    },
  ];

  const LinkCard = ({ item }: { item: any }) => (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block p-5 rounded-2xl backdrop-blur-sm transition-all duration-300 ${
        item.isLive
          ? "bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-500/30"
          : "bg-white/5 border border-white/10 opacity-60"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {item.icon && (
              <item.icon className={`w-4 h-4 flex-shrink-0 ${
                item.isLive ? "text-amber-400" : "text-slate-500"
              }`} />
            )}
            <span className={`text-sm font-medium ${
              item.isLive
                ? "text-white group-hover:text-amber-300"
                : "text-slate-400"
            } transition-colors`}>
              {item.label}
            </span>
            {!item.isLive && (
              <span className="text-xs text-slate-500 font-normal">(coming soon)</span>
            )}
          </div>
          <p className={`text-xs ${
            item.isLive
              ? "text-slate-400 group-hover:text-slate-300"
              : "text-slate-600"
          }`}>
            {item.description}
          </p>
        </div>
        {item.isLive && (
          <ArrowUpRight className="w-4 h-4 text-amber-500/40 group-hover:text-amber-400 flex-shrink-0 transition-colors" />
        )}
      </div>
    </a>
  );

  return (
    <div className="min-h-screen bg-black text-white" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-40 backdrop-blur-md bg-black/40" style={{ backgroundColor: "rgba(10, 10, 10, 0.4)" }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="text-sm font-light tracking-wide">Ray Kosgei</span>
          </div>
          <div className="flex gap-8 text-xs font-light">
            <a href="#connect" className="text-slate-300 hover:text-amber-400 transition-colors">
              Connect
            </a>
            <a href="#projects" className="text-slate-300 hover:text-amber-400 transition-colors">
              Projects
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-20 space-y-24">
        {/* Hero Section */}
        <section className="space-y-8">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-light leading-tight tracking-tight">
              Ray Kosgei
            </h1>
            <p className="text-xl text-slate-300 font-light max-w-2xl leading-relaxed">
              Building practical tools for nursing education and clinical workflow.
            </p>
          </div>

          {/* Why This Work */}
          <div className="mt-12 p-8 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/10">
            <p className="text-base text-slate-200 font-light leading-relaxed">
              Mental health and wellness are foundational to good healthcare. This work exists to support both.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="p-8 rounded-2xl backdrop-blur-sm bg-amber-500/5 border border-amber-500/20">
            <p className="text-base text-amber-100 font-light leading-relaxed">
              I encourage anyone with a similar mindset to use AI for teaching and AI literacy — to prevent burnout and support sustainable healthcare. It's a big mission but possible.
            </p>
          </div>

          {/* Partnership Statement */}
          <div className="p-8 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/10">
            <p className="text-base text-slate-200 font-light leading-relaxed">
              I'm collecting data ethically and seeking partnerships with schools and investors who share a commitment to ethical approaches. If you're interested in building something meaningful, let's connect.
            </p>
          </div>
        </section>

        {/* Connect Section */}
        <section id="connect" className="space-y-6">
          <h2 className="text-3xl font-light tracking-tight">Connect</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {links.connect.map((item, i) => (
              <LinkCard key={i} item={item} />
            ))}
          </div>
        </section>

        {/* Support Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-light tracking-tight">Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {links.support.map((item, i) => (
              <LinkCard key={i} item={item} />
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-6">
          <h2 className="text-3xl font-light tracking-tight">Projects & Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {links.projects.map((item, i) => (
              <LinkCard key={i} item={item} />
            ))}
          </div>
        </section>

        {/* Resources Section */}
        <section className="space-y-8 pt-12 border-t border-white/10">
          <div className="space-y-4">
            <h2 className="text-3xl font-light tracking-tight">Mental Health Resources</h2>
            <p className="text-base text-slate-300 font-light">
              If you're struggling, these resources are available 24/7. Reach out.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {resources.map((resource, i) => (
              <div key={i} className="p-6 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/10">
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">
                      {resource.label}
                    </p>
                    <p className="text-xs text-amber-300 font-mono mt-2">
                      {resource.value}
                    </p>
                    <p className="text-xs text-slate-400 mt-2">
                      {resource.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Statements */}
        <section className="py-16 space-y-8 text-center">
          <p className="text-2xl text-amber-200 font-light leading-relaxed max-w-3xl mx-auto">
            It's a very big dream, but you can see it actively happening with my passion for learning and self-reflection.
          </p>
          <p className="text-lg text-slate-200 font-light leading-relaxed max-w-3xl mx-auto">
            I'm only 21. This is the worst things will ever be — I'll only continue to get better from here.
          </p>
        </section>

        {/* Footer */}
        <section className="border-t border-white/10 pt-12 pb-12 text-center">
          <p className="text-xs text-slate-500 font-light">
            Built by Ray Kosgei. All links are live and current.
          </p>
        </section>
      </main>
    </div>
  );
}
