import { ArrowUpRight, Github, Instagram, Mail, Linkedin, Heart, Phone } from "lucide-react";

/**
 * Ray Kosgei Links Page
 * 
 * Design Philosophy: Quiet Operations Deck
 * - Restrained dark mode with muted amber accents
 * - Professional with heart — trustworthy, grounded, not oversharing
 * - Practical routing system, not personal branding
 * - Tone: LinkedIn energy — relatable but professional
 * - Mission statement: AI literacy and teaching as prevention
 * - Partnership invitation: ethical data, right collaborators
 * - Resources section: genuine care for healthcare professionals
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

  const LinkCard = ({ item, index }: { item: any; index: number }) => (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block p-4 rounded-lg border transition-all duration-200 ${
        item.isLive
          ? "border-amber-900/20 bg-slate-950/40 hover:bg-slate-900/60 hover:border-amber-700/40"
          : "border-slate-800/40 bg-slate-950/20 hover:bg-slate-950/40 hover:border-slate-700/40 opacity-75"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {item.icon && (
              <item.icon className={`w-4 h-4 flex-shrink-0 ${
                item.isLive ? "text-amber-600" : "text-slate-600"
              }`} />
            )}
            <span className={`text-sm font-medium ${
              item.isLive
                ? "text-slate-200 group-hover:text-amber-400"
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
              ? "text-slate-500 group-hover:text-slate-400"
              : "text-slate-600"
          }`}>
            {item.description}
          </p>
        </div>
        {item.isLive && (
          <ArrowUpRight className="w-4 h-4 text-amber-700/50 group-hover:text-amber-500 flex-shrink-0 transition-colors" />
        )}
      </div>
    </a>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800/50 sticky top-0 z-40 bg-slate-950/95 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-600" />
            <span className="text-sm font-medium text-slate-300">Ray Kosgei</span>
          </div>
          <nav className="flex gap-6 text-xs">
            <a href="#connect" className="text-slate-400 hover:text-amber-400 transition-colors">
              Connect
            </a>
            <a href="#projects" className="text-slate-400 hover:text-amber-400 transition-colors">
              Projects
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12 space-y-16">
        {/* Introduction */}
        <section className="space-y-4">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-slate-50 leading-tight">
              Ray Kosgei
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl">
              Building practical tools for nursing education and clinical workflow. This page connects you to the work, the community, and the ways to reach me.
            </p>
          </div>

          {/* Why This Work */}
          <div className="mt-6 p-4 rounded-lg bg-slate-900/50 border border-slate-800/50">
            <p className="text-sm text-slate-300 leading-relaxed">
              Mental health and wellness are foundational to good healthcare. This work exists to support both.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="mt-4 p-4 rounded-lg bg-amber-950/20 border border-amber-900/30">
            <p className="text-sm text-amber-200/90 leading-relaxed">
              I encourage anyone with a similar mindset to use AI for teaching and AI literacy — to prevent burnout and support sustainable healthcare. It's a big mission but possible.
            </p>
          </div>

          {/* Partnership Statement */}
          <div className="mt-4 p-4 rounded-lg bg-slate-900/50 border border-slate-800/50">
            <p className="text-sm text-slate-300 leading-relaxed">
              I'm collecting data ethically and seeking partnerships with schools and investors who share a commitment to ethical approaches. If you're interested in building something meaningful, let's connect.
            </p>
          </div>
        </section>

        {/* Connect Section */}
        <section id="connect" className="space-y-4">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-4 bg-amber-600/60" />
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
              Connect
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {links.connect.map((item, i) => (
              <LinkCard key={i} item={item} index={i} />
            ))}
          </div>
        </section>

        {/* Support Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-4 bg-amber-600/60" />
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
              Support
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {links.support.map((item, i) => (
              <LinkCard key={i} item={item} index={i} />
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-4">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-4 bg-amber-600/60" />
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
              Projects & Tools
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {links.projects.map((item, i) => (
              <LinkCard key={i} item={item} index={i} />
            ))}
          </div>
        </section>

        {/* Resources Section */}
        <section className="space-y-6 border-t border-slate-800/50 pt-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-amber-600/60" />
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                Mental Health Resources
              </h2>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              If you're struggling, these resources are available 24/7. Reach out.
            </p>
          </div>

          {/* Mental Health Resources */}
          <div className="grid grid-cols-1 gap-3">
            {resources.map((resource, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/50">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200">
                      {resource.label}
                    </p>
                    <p className="text-xs text-amber-400 font-mono mt-1">
                      {resource.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {resource.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Statement */}
        <section className="py-12 text-center space-y-6">
          <p className="text-lg text-amber-200/80 leading-relaxed max-w-2xl mx-auto">
            It's a very big dream, but you can see it actively happening with my passion for learning and self-reflection.
          </p>
          <p className="text-base text-slate-200 leading-relaxed max-w-2xl mx-auto">
            I'm only 21. This is the worst things will ever be — I'll only continue to get better from here.
          </p>
        </section>

        {/* Footer Note */}
        <section className="border-t border-slate-800/50 pt-8 pb-12">
          <p className="text-xs text-slate-500 text-center">
            Built by Ray Kosgei. All links are live and current.
          </p>
        </section>
      </main>
    </div>
  );
}
