import { ArrowRight, BriefcaseBusiness, Scissors, ShipWheel, Truck } from "lucide-react";
import { AnimatedMap } from "@/components/AnimatedMap";

/**
 * Sentinel Overview Page — Apple-Inspired Premium Dark Mode
 * Tone: Practical, grounded, straightforward. Sentinel is a YES/NO logic gate system
 * with agent coordination and token optimization — not superintelligent or godlike.
 * Design: Palantir-style animated map showcase + clear copy about what it actually does.
 * Connection: Ray's track background (relay racing) informs the baton handoff concept.
 */

const verticals = [
  {
    title: "Barber Shops",
    description:
      "Coordinate appointments, follow-ups, team handoffs, and daily operating rhythm without forcing owners to live inside another bloated system.",
    icon: Scissors,
  },
  {
    title: "Coaching Businesses",
    description:
      "Support client onboarding, content delivery, accountability loops, and backend organization so coaching operators can stay focused on outcomes.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Trucking & Logistics",
    description:
      "Create cleaner visibility across requests, approvals, dispatch-style decisions, and repeatable workflows where speed and clarity matter.",
    icon: Truck,
  },
  {
    title: "Maritime & Acquisition Plays",
    description:
      "Bring structure to fragmented operations, portfolio coordination, and behind-the-scenes execution in the style of disciplined acquisition operators.",
    icon: ShipWheel,
  },
];

export default function Sentinel() {
  return (
    <div className="min-h-screen bg-black text-white" style={{ backgroundColor: "#0a0a0a" }}>
      <div className="mx-auto max-w-5xl px-6 py-8">
        <a href="/" className="text-sm font-light text-slate-400 transition-colors hover:text-amber-300">
          Ray Kosgei
        </a>
      </div>

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-10">
        <section className="space-y-8 pb-20 pt-10">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.28em] text-amber-300/80">Sentinel Overview</p>
            <h1 className="max-w-4xl text-5xl font-light leading-[0.95] tracking-tight md:text-7xl">
              YES/NO logic gates that route work through coordinated AI agents.
            </h1>
            <p className="max-w-3xl text-lg font-light leading-relaxed text-slate-300 md:text-xl">
              Sentinel is a practical system Ray built to maximize token efficiency across multiple AI platforms by coordinating agent handoffs. Think of it like relay racing — each agent passes the baton at the right moment to keep momentum and clarity.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <p className="text-sm font-light leading-7 text-slate-200">
                The system works through simple decision gates: you define what needs approval, what stays private, and what moves forward. Sentinel routes each request through the right agent at the right time, keeping execution clean and communication clear. Ray figured out how to coordinate this himself across different AI platforms to get the best output without waste.
              </p>
            </div>
            <div className="rounded-[28px] border border-amber-500/20 bg-[linear-gradient(180deg,rgba(251,191,36,0.10),rgba(251,191,36,0.03))] p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <p className="text-xs uppercase tracking-[0.24em] text-amber-200/75">What stays private</p>
              <p className="mt-4 text-sm font-light leading-7 text-amber-50/90">
                The actual gate logic, approval workflows, and dashboard structure are not exposed here. This page shows what Sentinel can do operationally, not how the engine works.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/8 bg-white/[0.03] p-8 backdrop-blur-sm">
            <p className="text-sm font-light leading-relaxed text-slate-300">
              This project connects Ray's track background, nursing foundation, family, and community — that's what makes it authentic. Every piece of Sentinel is built to serve real operators and real workflows, not to impress.
            </p>
          </div>
        </section>

        <section className="space-y-8 pb-20">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">System Visualization</p>
            <h2 className="text-3xl font-light tracking-tight md:text-4xl">How agents coordinate across platforms.</h2>
            <p className="text-base font-light leading-8 text-slate-300">
              This animation shows the concept of baton handoffs — agents passing work between platforms to optimize token usage and output quality. It's a visual representation of the coordination layer, not the actual system.
            </p>
          </div>

          <AnimatedMap />
        </section>

        <section className="space-y-8 pb-20">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Enterprise Verticals</p>
            <h2 className="text-3xl font-light tracking-tight md:text-4xl">Built to support operators in different environments.</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {verticals.map((vertical) => (
              <article
                key={vertical.title}
                className="rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.06] hover:shadow-[0_20px_70px_rgba(0,0,0,0.35)]"
              >
                <vertical.icon className="h-5 w-5 text-amber-300" />
                <h3 className="mt-6 text-2xl font-light tracking-tight text-white">{vertical.title}</h3>
                <p className="mt-4 text-sm font-light leading-7 text-slate-300">{vertical.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8 pb-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Positioning</p>
            <h2 className="text-3xl font-light tracking-tight md:text-4xl">Simple system. Smart routing. Real results.</h2>
            <p className="text-base font-light leading-8 text-slate-300">
              Sentinel is not magic. It's a practical coordination layer that Ray built to handle approvals, routing, and execution without bloat. The gates are straightforward. The agents are coordinated. The output is clean. That's the whole idea.
            </p>
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-10 text-center backdrop-blur-xl shadow-[0_28px_90px_rgba(0,0,0,0.35)]">
          <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Interested?</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-light tracking-tight md:text-4xl">
            If your operations need cleaner coordination, contact Ray.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-7 text-slate-300">
            For partnership, operator support, or a private conversation about Sentinel's fit, reach out directly.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:ray.kosgei1@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-medium text-black transition-transform duration-300 hover:-translate-y-0.5"
            >
              Contact Ray
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com/ray_kosgei"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-light text-white transition-colors duration-300 hover:bg-white/[0.08]"
            >
              Message on Instagram
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
