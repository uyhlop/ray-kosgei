import { ArrowUpRight, Github, Instagram, Mail, Linkedin, Heart } from "lucide-react";

/**
 * Ray Kosgei Links Page
 * 
 * Design Philosophy: Quiet Operations Deck
 * - Restrained dark mode with muted amber accents
 * - Practical routing system, not personal branding
 * - Humble messaging: focus on work and access, not titles or claims
 * - Mental health community acknowledgment: brief, honest, no drama
 */

export default function Home() {
  const links = {
    connect: [
      {
        label: "Instagram",
        href: "https://instagram.com/ray_kosgei",
        icon: Instagram,
        description: "Personal updates",
      },
      {
        label: "Instagram (ThinkRN)",
        href: "https://instagram.com/think.bsn",
        icon: Instagram,
        description: "ThinkRN community",
      },
      {
        label: "Email",
        href: "mailto:ray.kosgei1@gmail.com",
        icon: Mail,
        description: "Direct contact",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/ray-kosgei",
        icon: Linkedin,
        description: "Professional profile (coming soon)",
      },
    ],
    support: [
      {
        label: "Patreon",
        href: "https://patreon.com/thinkrn",
        icon: Heart,
        description: "Support the work (coming soon)",
      },
    ],
    projects: [
      {
        label: "ThinkRN",
        href: "https://thinkrn-zeta.vercel.app",
        description: "Main app",
      },
      {
        label: "ThinkRN Exams",
        href: "https://thinkrnexams-e5pfpnkg.manus.space/",
        description: "Cohort-based learning",
      },
      {
        label: "Sentinel Dashboard",
        href: "https://uyhlop.github.io/sentinel/",
        description: "Clinical workflow tool",
      },
      {
        label: "GitHub",
        href: "https://github.com/uyhlop",
        icon: Github,
        description: "Code and projects",
      },
    ],
  };

  const LinkCard = ({ item, index }: { item: any; index: number }) => (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block p-4 rounded-lg border border-amber-900/20 bg-slate-950/40 hover:bg-slate-900/60 hover:border-amber-700/40 transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {item.icon && (
              <item.icon className="w-4 h-4 text-amber-600 flex-shrink-0" />
            )}
            <span className="text-sm font-medium text-slate-200 group-hover:text-amber-400 transition-colors">
              {item.label}
            </span>
          </div>
          <p className="text-xs text-slate-500 group-hover:text-slate-400">
            {item.description}
          </p>
        </div>
        <ArrowUpRight className="w-4 h-4 text-amber-700/50 group-hover:text-amber-500 flex-shrink-0 transition-colors" />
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

          {/* Mental Health Acknowledgment */}
          <div className="mt-6 p-4 rounded-lg bg-slate-900/50 border border-slate-800/50">
            <p className="text-sm text-slate-400 leading-relaxed">
              The mental health focus exists because my community told me when I was doing too much and grounded me. They're the only reason any of this exists.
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
