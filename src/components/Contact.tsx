"use client";

import { useState, type FormEvent } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/lib/site";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const inputClass =
  "rounded-xl border border-white/[.16] bg-white/5 px-[18px] py-4 text-[15px] text-[#efe7dc] outline-none placeholder:text-[#8a8074] focus:border-accent";

/**
 * Say hello: LinkedIn/GitHub direct links plus a contact form that posts
 * to /api/contact (validated, honeypotted, Turnstile-verified,
 * rate-limited — the email address never appears client-side).
 */
export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string>();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
      turnstileToken,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setError("Please complete the verification first.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error ?? "Something went wrong — please try again.");
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setError("Network hiccup — please try again.");
      setStatus("idle");
    }
  }

  return (
    <section
      id="contact"
      className="relative bg-plum px-[7vw] pb-[12vh] pt-[16vh] text-[#efe7dc]"
    >
      <Reveal>
        <div className="mb-4 font-mono text-xs tracking-[.3em] text-accent">
          (07) — SAY HELLO
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mb-[50px] mt-0 font-display text-[clamp(40px,8vw,120px)] font-normal leading-[.94]">
          Let&apos;s make
          <br />
          something <em>together</em>.
        </h2>
      </Reveal>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-12">
        <Reveal delay={0.12}>
          <p className="mb-[26px] mt-0 max-w-[360px] text-base leading-relaxed text-[#c7bcae]">
            The fastest way to reach me — connect, and let&apos;s talk
            projects, research, or roles.
          </p>
          <div className="flex gap-3.5">
            <Magnetic>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on LinkedIn"
                className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-[14px] bg-accent text-[#26211c] no-underline"
              >
                <span className="text-xl font-bold tracking-[-.02em]">in</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-[14px] bg-accent no-underline"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#26211c"
                  aria-hidden
                >
                  <path d="M12 .5C5.65.5.5 5.66.5 12.03c0 5.1 3.29 9.42 7.86 10.95.57.11.78-.25.78-.56 0-.27-.01-1.16-.02-2.11-3.2.7-3.87-1.37-3.87-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.27 5.68.42.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.79.56A10.53 10.53 0 0 0 23.5 12.03C23.5 5.66 18.35.5 12 .5Z" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          {status === "sent" ? (
            <div className="rounded-[18px] border border-white/[.14] p-10 text-center">
              <div className="font-display text-[34px] text-accent">
                Thank you ✦
              </div>
              <p className="mb-0 mt-3 text-[#c7bcae]">
                Your message landed. I&apos;ll be in touch soon.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
              <input
                name="name"
                placeholder="Your name"
                autoComplete="name"
                maxLength={100}
                required
                className={inputClass}
              />
              <input
                name="email"
                type="email"
                placeholder="Your email"
                autoComplete="email"
                maxLength={200}
                required
                className={inputClass}
              />
              <textarea
                name="message"
                placeholder="Say something…"
                rows={4}
                maxLength={5000}
                required
                className={`${inputClass} resize-y`}
              />
              {/* Honeypot: hidden from humans, tempting to bots. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px opacity-0"
              />
              {TURNSTILE_SITE_KEY && (
                <Turnstile
                  siteKey={TURNSTILE_SITE_KEY}
                  onSuccess={setTurnstileToken}
                  onExpire={() => setTurnstileToken(undefined)}
                  options={{ theme: "dark" }}
                />
              )}
              {error && (
                <p role="alert" className="m-0 text-sm text-[#f2a0a0]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="self-start rounded-xl border-none bg-[#efe7dc] px-[30px] py-4 text-[15px] font-semibold text-[#26211c] disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message →"}
              </button>
            </form>
          )}
        </Reveal>
      </div>

      <footer className="mt-[14vh] flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-[26px] font-mono text-xs text-[#8a8074]">
        <span>© 2026 ISABELLA</span>
        <span>DESIGNED &amp; BUILT WITH ✦</span>
      </footer>
    </section>
  );
}
