import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";

const MINT = "#3DDC97";

const due = [
  { name: "Jake M.", car: "BMW 3 Series", gap: "7 weeks", tone: "amber" },
  { name: "Sarah T.", car: "Audi A3", gap: "3 months", tone: "amber" },
  { name: "Dan R.", car: "Range Rover", gap: "5 months", tone: "red" },
  { name: "Priya K.", car: "Tesla Model 3", gap: "6 months", tone: "red" },
] as const;

const steps = ["Add your customers", "See who’s gone quiet", "Message them in one tap"];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-[#F4F4F0]">
      <div className="mx-auto w-full max-w-[520px] px-5 pb-12 pt-5">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">R</div>
            <span className="text-2xl font-bold tracking-tight">Repeatr</span>
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-white/70 px-4 py-2 text-base font-medium transition hover:bg-white/10"
          >
            Sign in
          </Link>
        </header>

        {/* Tag */}
        <span className="mt-8 inline-block rounded-full border border-white/40 bg-white/5 px-3.5 py-1.5 text-sm">
          For car detailers &amp; valeters
        </span>

        {/* Headline */}
        <h1 className="mt-5 text-[2.6rem] font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
          Your old customers are your{" "}
          <span style={{ color: MINT }}>easiest bookings.</span>
        </h1>

        {/* Money callout */}
        <div
          className="mt-7 rounded-2xl border-2 bg-[#06140e] px-5 py-3.5"
          style={{ borderColor: MINT, boxShadow: `0 0 22px ${MINT}55, inset 0 0 18px ${MINT}14` }}
        >
          <p className="text-5xl font-black leading-none tracking-tight" style={{ color: MINT }}>£1,200</p>
          <p className="mt-2 text-[0.9rem] leading-snug text-zinc-400">
            sitting in your phone — 20 lapsed customers × £60 a clean
          </p>
        </div>

        <Cta />

        {/* Who's due */}
        <section className="mt-8 rounded-3xl border border-white/10 bg-[#0d0d0d] p-3 sm:p-4">
          <h2 className="px-2 pb-3 pt-2 text-2xl font-black tracking-tight">Who’s due</h2>
          <ul className="rounded-2xl border border-white/10 bg-black/40">
            {due.map((c) => (
              <li
                key={c.name}
                className="flex min-w-0 items-center gap-2 border-b border-white/10 px-2 py-2 last:border-b-0 sm:gap-3 sm:px-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1f4d36] text-sm font-bold">
                  {c.name[0]}
                </span>
                <span className="flex min-w-0 flex-1 items-baseline gap-1 overflow-hidden whitespace-nowrap text-[0.8rem]">
                  <span className="min-w-0 shrink-0 truncate font-bold max-[359px]:shrink">{c.name}</span>
                  <span className="hidden min-w-0 truncate text-zinc-300 min-[360px]:inline">· {c.car}</span>
                </span>
                <span
                  className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[0.68rem] min-[400px]:px-2 font-medium ${
                    c.tone === "amber"
                      ? "border-amber-500/70 bg-amber-900/60 text-amber-100"
                      : "border-red-500/70 bg-red-900/60 text-red-100"
                  }`}
                >
                  {c.gap}
                </span>
                <span
                  className="flex shrink-0 items-center gap-1 rounded-lg border-[1.5px] px-1.5 py-1 min-[400px]:px-2 text-[0.72rem] font-semibold"
                  style={{ borderColor: MINT, color: MINT }}
                >
                  <WhatsAppIcon />
                  Message
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section className="mt-6 rounded-3xl border border-white/10 bg-[#0d0d0d] px-6 py-3">
          <ol>
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 border-b border-white/10 py-3.5 last:border-b-0">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-black"
                  style={{ background: MINT }}
                >
                  {i + 1}
                </span>
                <span className="text-[1.05rem] font-medium">{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <Cta />
      </div>
      <Analytics />
    </main>
  );
}

function Cta() {
  return (
    <div className="mt-6">
      <Link
        href="/signup"
        className="flex w-full items-center justify-center gap-3 rounded-full bg-[#F4F4F0] px-6 py-4 text-lg font-extrabold text-black transition hover:bg-white"
      >
        Start your free month <span aria-hidden>→</span>
      </Link>
      <p className="mt-3 text-center text-[0.8rem] text-zinc-400">
        Free for 30 days, then £79/month. Two rebooked customers pay for it.
      </p>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
