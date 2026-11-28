import { useState, type FormEvent, type ReactNode } from "react";
import { ShieldCheck, FlaskConical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/Logo";

const columns = [
  { title: "Popular", links: ["Semaglutide", "Tirzepatide", "NAD+", "Sermorelin", "Finasteride"] },
  { title: "Company", links: ["About", "How it works", "Careers", "Reviews", "Contact"] },
  { title: "Legal", links: ["Terms of Service", "Privacy Policy", "Telehealth Consent", "HIPAA Notice", "Accessibility"] },
];

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    {children}
  </svg>
);

const socials: { name: string; icon: ReactNode }[] = [
  { name: "Facebook", icon: <Svg><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" /></Svg> },
  { name: "Instagram", icon: <Svg><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.12.66.66 1.33 1.08 2.12 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.12-1.38 5.86 5.86 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.12A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88" /></Svg> },
  { name: "X", icon: <Svg><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.48 3.24H4.3z" /></Svg> },
  { name: "TikTok", icon: <Svg><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03a10.7 10.7 0 0 1-4.2-.97 12.4 12.4 0 0 1-1.62-.93c-.01 2.92.01 5.84-.02 8.75a7.64 7.64 0 0 1-1.35 3.94 7.45 7.45 0 0 1-5.91 3.21 7.29 7.29 0 0 1-4.08-1.03 7.55 7.55 0 0 1-3.65-5.71c-.02-.5-.03-1-.01-1.49a7.53 7.53 0 0 1 8.73-6.67c.02 1.48-.04 2.96-.04 4.44a3.43 3.43 0 0 0-4.38 2.12c-.21.51-.15 1.07-.14 1.61a3.41 3.41 0 0 0 3.51 2.88 3.37 3.37 0 0 0 2.78-1.6c.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07" /></Svg> },
  { name: "LinkedIn", icon: <Svg><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0" /></Svg> },
  { name: "YouTube", icon: <Svg><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81M9.55 15.57V8.43L15.82 12z" /></Svg> },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) setDone(true);
  };

  return (
    <footer id="more" className="bg-zinc-900 text-white">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="max-w-md space-y-6">
            <Logo className="text-2xl" />
            <p className="text-lg text-white/80">Get wellness tips, new treatments and member-only offers.</p>
            {done ? (
              <p className="rounded-full bg-white/10 px-5 py-3 text-sm" role="status">
                Thanks — you're on the list.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="flex gap-2">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <Input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 border-white/20 bg-white/5 text-white placeholder:text-white/50 focus-visible:ring-white focus-visible:ring-offset-zinc-900"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 rounded-full bg-white px-6 text-sm font-medium text-zinc-900 transition-colors hover:bg-white/90"
                >
                  Subscribe
                </button>
              </form>
            )}
            <p className="text-xs text-white/50">
              By subscribing you agree to our Privacy Policy and consent to receive updates. Unsubscribe anytime.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">{c.title}</h3>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-white/80 transition-colors hover:text-white">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="my-12 h-px bg-white/10" />

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href="#"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2">
              <ShieldCheck className="h-5 w-5 text-green-400" />
              <span className="text-xs leading-tight">
                <span className="block font-semibold">LegitScript</span>
                <span className="text-white/60">Certified</span>
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2">
              <FlaskConical className="h-5 w-5 text-[#84a9fa]" />
              <span className="text-xs leading-tight">
                <span className="block font-semibold">503A Compounding</span>
                <span className="text-white/60">Licensed U.S. Pharmacy</span>
              </span>
            </div>
          </div>
        </div>

        <p className="mt-12 text-xs leading-relaxed text-white/40">
          *Compounded medications are prepared by licensed pharmacies and are not reviewed by the FDA for safety,
          effectiveness or quality. Prescriptions require an online consultation with a licensed medical provider who
          will determine if treatment is appropriate. Results may vary. Ozempic® and Wegovy® are registered trademarks
          of their respective owners and are not affiliated with this site. © {new Date().getFullYear()} Logo, Inc. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
