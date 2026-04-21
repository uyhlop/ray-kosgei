import { ArrowRight, BriefcaseBusiness, Scissors, ShipWheel, Truck } from "lucide-react";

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
              Behind-the-scenes operations for businesses that need structure without exposure.
            </h1>
            <p className="max-w-3xl text-lg font-light leading-relaxed text-slate-300 md:text-xl">
              Sentinel is the public-facing overview of how Ray can help run company operations quietly, consistently, and with clear decision paths—without exposing the internal system itself.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <p className="text-sm font-light leading-7 text-slate-200">
                The idea is straightforward: you tell Ray what needs to happen, what needs approval, and what needs to stay moving. Sentinel provides the operating layer behind that work so communication stays clear, execution stays organized, and the real system remains private.
              </p>
            </div>
            <div className="rounded-[28px] border border-amber-500/20 bg-[linear-gradient(180deg,rgba(251,191,36,0.10),rgba(251,191,36,0.03))] p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <p className="text-xs uppercase tracking-[0.24em] text-amber-200/75">What stays private</p>
              <p className="mt-4 text-sm font-light leading-7 text-amber-50/90">
                Internal workflows, approval logic, dashboard structure, and the actual mechanics of Sentinel are not exposed on this page. This is intentionally a capability overview, not a product teardown.
              </p>
            </div>
          </div>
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
            <h2 className="text-3xl font-light tracking-tight md:text-4xl">Enough to show the capability. Not enough to give away the engine.</h2>
            <p className="text-base font-light leading-8 text-slate-300">
              This page is meant to show that Ray can support operations from behind the scenes with a disciplined system, thoughtful approvals, and practical execution. It is not meant to reveal the dashboard, the operating model in full, or the details that create the edge.
            </p>
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-10 text-center backdrop-blur-xl shadow-[0_28px_90px_rgba(0,0,0,0.35)]">
          <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Interested?</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-light tracking-tight md:text-4xl">
            If your company needs quiet operational leverage, contact Ray.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-7 text-slate-300">
            For partnership, operator support, or a private conversation about Sentinel&apos;s fit, reach out directly.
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
