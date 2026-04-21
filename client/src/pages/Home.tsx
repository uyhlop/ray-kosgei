import { ArrowUpRight, Github, Instagram, Linkedin, Lock, Mail, Heart, Phone } from "lucide-react";

type LinkItem = {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  description: string;
  isLive: boolean;
  badge?: string;
  privateOnly?: boolean;
};

/**
 * Ray Kosgei Links Page — Apple-Inspired Premium Dark Mode
 * Design direction for this file: generous whitespace, thin confident typography,
 * subtle glass surfaces, refined gold accents, and restrained interaction states.
 * Copy tone: professional, grounded, minimal personal detail. Show Ray is real and focused.
 */
export default function Home() {
  const links: {
    connect: LinkItem[];
    support: LinkItem[];
    projects: LinkItem[];
  } = {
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
        description: "Under Development",
        isLive: true,
        badge: "Shelved",
      },
      {
        label: "ThinkRN Exams",
        href: "https://thinkrnexams-e5pfpnkg.manus.space/",
        description: "Cohort-based learning",
        isLive: true,
      },
      {
        label: "Sentinel Dashboard",
        href: "/sentinel",
        description: "Private system, public overview",
        isLive: true,
        badge: "Overview",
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

  const LinkCard = ({ item }: { item: LinkItem }) => {
    const content = (
      <>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {item.privateOnly ? (
                <Lock className="h-4 w-4 flex-shrink-0 text-amber-400" />
              ) : item.icon ? (
                <item.icon
                  className={`h-4 w-4 flex-shrink-0 ${item.isLive ? "text-amber-400" : "text-slate-500"}`}
                />
              ) : null}
              <span
                className={`text-sm font-medium transition-colors ${
                  item.isLive ? "text-white group-hover:text-amber-300" : "text-slate-300"
                }`}
              >
                {item.label}
              </span>
              {item.badge ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] ${
                    item.privateOnly
                      ? "bg-white/8 text-amber-200 ring-1 ring-white/10"
                      : "bg-amber-500/10 text-amber-200 ring-1 ring-amber-500/20"
                  }`}
                >
                  {item.badge}
                </span>
              ) : null}
              {!item.isLive && !item.privateOnly ? (
                <span className="text-xs text-slate-500 font-normal">(coming soon)</span>
              ) : null}
            </div>
            <p
              className={`text-xs ${
                item.isLive ? "text-slate-400 group-hover:text-slate-300" : "text-slate-500"
              }`}
            >
              {item.description}
            </p>
          </div>
          {item.isLive ? (
            <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-amber-500/40 transition-colors group-hover:text-amber-400" />
          ) : item.privateOnly ? (
            <Lock className="h-4 w-4 flex-shrink-0 text-slate-500" />
          ) : null}
        </div>
      </>
    );

    const classes = `group relative block rounded-2xl p-5 backdrop-blur-sm transition-all duration-300 ${
      item.isLive
        ? "border border-white/10 bg-white/5 hover:border-amber-500/30 hover:bg-white/10"
        : item.privateOnly
          ? "cursor-default border border-white/10 bg-white/[0.04]"
          : "cursor-default border border-white/10 bg-white/5 opacity-60"
    }`;

    if (item.isLive && item.href) {
      return (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
        </a>
      );
    }

    return (
      <div className={classes} aria-disabled="true">
        {content}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white" style={{ backgroundColor: "#0a0a0a" }}>
      <nav
        className="sticky top-0 z-40 border-b border-white/5 bg-black/40 backdrop-blur-md"
        style={{ backgroundColor: "rgba(10, 10, 10, 0.4)" }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="text-sm font-light tracking-wide">Ray Kosgei</span>
          </div>
          <div className="flex gap-8 text-xs font-light">
            <a href="#connect" className="text-slate-300 transition-colors hover:text-amber-400">
              Connect
            </a>
            <a href="#projects" className="text-slate-300 transition-colors hover:text-amber-400">
              Projects
            </a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl space-y-24 px-6 py-20">
        <section className="space-y-8">
          <div className="space-y-6">
            <h1 className="text-6xl font-light leading-tight tracking-tight md:text-7xl">Ray Kosgei</h1>
            <p className="max-w-2xl text-xl font-light leading-relaxed text-slate-300">
              Building practical tools for nursing education and clinical workflow.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <p className="text-base font-light leading-relaxed text-slate-200">
              Mental health and wellness are foundational to good healthcare. This work exists to support both.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-8 backdrop-blur-sm">
            <p className="text-base font-light leading-relaxed text-amber-100">
              I encourage anyone with a similar mindset to use AI for teaching and AI literacy — to prevent burnout and support sustainable healthcare. It&apos;s a big mission but possible.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <p className="text-base font-light leading-relaxed text-slate-200">
              I&apos;m collecting data ethically and seeking partnerships with operators and investors who share a commitment to ethical approaches. If you&apos;re interested in building something meaningful, let&apos;s connect.
            </p>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-8 backdrop-blur-sm">
            <p className="text-sm font-light leading-relaxed text-slate-300">
              Ray is building with more focus by staying grounded and supported by a trusted circle of professionals and family. That sense of community matters here, and others who value thoughtful, steady progress are welcome to be part of it.
            </p>
          </div>
        </section>

        <section id="connect" className="space-y-6">
          <h2 className="text-3xl font-light tracking-tight">Connect</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {links.connect.map((item, i) => (
              <LinkCard key={i} item={item} />
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-light tracking-tight">Support</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {links.support.map((item, i) => (
              <LinkCard key={i} item={item} />
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-light tracking-tight">Projects & Tools</h2>
            <p className="text-sm font-light text-slate-400">
              Public projects stay accessible here. Sentinel opens to a controlled overview page while the actual system remains private.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {links.projects.map((item, i) => (
              <LinkCard key={i} item={item} />
            ))}
          </div>
        </section>

        <section className="space-y-8 border-t border-white/10 pt-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-light tracking-tight">Mental Health Resources</h2>
            <p className="text-base font-light text-slate-300">
              If you&apos;re struggling, these resources are available 24/7. Reach out.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {resources.map((resource, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 flex-shrink-0 text-amber-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{resource.label}</p>
                    <p className="mt-2 font-mono text-xs text-amber-300">{resource.value}</p>
                    <p className="mt-2 text-xs text-slate-400">{resource.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8 py-16 text-center">
          <p className="mx-auto max-w-3xl text-2xl font-light leading-relaxed text-amber-200">
            It&apos;s a very big dream, but you can see it actively happening with my passion for learning and self-reflection.
          </p>
          <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-slate-200">
            I&apos;m only 21. This is the worst things will ever be — I&apos;ll only continue to get better from here.
          </p>
        </section>

        <section className="border-t border-white/10 pb-12 pt-12 text-center">
          <p className="text-xs font-light text-slate-500">Built by Ray Kosgei. Public links are current and private work stays private.</p>
        </section>
      </main>
    </div>
  );
}
