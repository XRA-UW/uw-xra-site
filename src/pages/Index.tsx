import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { XMark, XraWordmark } from "@/components/Logo";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import buildspaceQr from "@/assets/buildspace-qr.svg";
import cseedLogo from "@/assets/cseed-logo-white.png";
import allenSchoolMark from "@/assets/allen-school-mark-white.svg";
import {
  BUILDSPACE_APPLY,
  BUILDSPACE_FORM,
  CSEED,
  isBuildspaceOpen,
} from "@/data/buildspace";
import {
  APPLICATIONS_OPEN,
  EVENT,
  PARTNER_SITE,
  isEventUpcoming,
} from "@/data/hackathon";
import {
  OFFICER_APPLICATION_DUE,
  OFFICER_APPLICATION_FORM,
  isOfficerApplicationOpen,
} from "@/data/officer-application";

/* The Allen School's public student-organizations page, deep-linked to our own
   entry. Deliberately not the 26-27 Google Sites page: that one is the
   affiliated-org policy document for officers, not something to send visitors
   to. */
const ALLEN_SCHOOL =
  "https://www.cs.washington.edu/academics/undergraduate/student-life/student-organizations/#h-extended-reality-association-xra";

const buildspaceFacts = [
  "Priority deadline Oct 7",
  "6 weeks, Oct 15 to Nov 17",
  "Weekly in-person build nights",
  "Demo Day Nov 17",
  "Solo or with a team",
];

const keywords = [
  { word: "Future", tilt: "-rotate-6" },
  { word: "Community", tilt: "rotate-3" },
  { word: "Reality", tilt: "-rotate-2" },
  { word: "Explore", tilt: "rotate-6" },
  { word: "Create", tilt: "-rotate-3" },
  { word: "Build", tilt: "rotate-2" },
  { word: "Experience", tilt: "-rotate-1" },
];

const pillars = [
  {
    title: "Explore",
    accent: "bg-primary text-primary-foreground",
    text: "Get hands-on with the latest headsets and demos at our meetups — from Vision Pro to Quest — and see what spatial computing can really do.",
  },
  {
    title: "Build",
    accent: "bg-accent text-accent-foreground",
    text: "Ship XR projects with other students using Unity, Unreal, WebXR, and everything in between — no prior experience required.",
  },
  {
    title: "Community",
    accent: "bg-secondary text-secondary-foreground",
    text: "Meet designers, developers, and researchers from across campus, and hear from guest speakers working in the XR industry.",
  },
];

const Index = () => {
  const buildspaceOpen = isBuildspaceOpen();
  const hackathonUpcoming = isEventUpcoming();
  const officerApplicationOpen = isOfficerApplicationOpen();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Background: brand gradient wash + faint tiled X pattern */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" />
      <div className="pointer-events-none absolute inset-0 x-pattern" />

      <div className="relative">
        <Header />

        {/* Hero */}
        <section className="container px-4 pb-16 pt-20 text-center md:pt-28">
          <div className="mx-auto max-w-4xl">
            <h1 className="animate-fade-up mb-6 flex flex-col items-center">
              <XraWordmark
                className="w-56 text-foreground md:w-80"
                title="XRA — Extended Reality Association"
              />
              <span className="mt-6 text-3xl font-light tracking-tight md:text-5xl">
                Extended Reality Association
              </span>
              <span className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-brand-green sm:text-sm sm:tracking-[0.25em]">
                at the University of Washington
              </span>
            </h1>
            <p className="animate-fade-up mx-auto mb-10 max-w-2xl text-lg font-light text-muted-foreground md:text-xl">
              A community of builders and designers exploring the frontiers of
              virtual reality, augmented reality &amp; spatial intelligence.
            </p>

            <div className="animate-fade-up flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="https://discord.gg/4hvsCDhb5p"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-lg font-medium text-primary-foreground shadow-[0_8px_24px_hsl(var(--brand-blue)/0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_12px_44px_hsl(var(--brand-blue)/0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Join Our Discord
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="https://instagram.com/uw_xra"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-foreground/25 px-8 py-3 text-lg font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green hover:bg-brand-green/10 hover:text-brand-green hover:shadow-[0_12px_44px_hsl(var(--brand-green)/0.25)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Follow on Instagram
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Keyword pills, straight from the brand sheet */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
            {keywords.map(({ word, tilt }) => (
              <span
                key={word}
                className={`${tilt} rounded-full bg-primary px-5 py-2 font-medium text-primary-foreground transition-transform hover:rotate-0 hover:scale-105`}
              >
                {word}
              </span>
            ))}
          </div>
        </section>

        {/* Associate officer application. Hides itself at the due date in
            data/officer-application.ts. */}
        {officerApplicationOpen && (
          <section id="officer-application" className="container px-4 py-16">
            <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 rounded-2xl border border-brand-green/30 bg-card p-8 shadow-[0_0_60px_hsl(var(--brand-green)/0.08)] md:flex-row md:items-center md:p-10">
              <div>
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-brand-green">
                  Join the team · Applications open
                </p>
                <h2 className="mb-3 text-2xl font-medium tracking-tight md:text-4xl">
                  Become an XRA associate officer
                </h2>
                <p className="max-w-xl font-light leading-relaxed text-muted-foreground">
                  Help run XRA alongside the officer team. Apply by{" "}
                  <span className="font-medium text-foreground">
                    {OFFICER_APPLICATION_DUE?.label}
                  </span>
                  .
                </p>
              </div>
              <a
                href={OFFICER_APPLICATION_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-8 py-3 text-lg font-medium text-accent-foreground shadow-[0_8px_24px_hsl(var(--brand-green)/0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-[0_12px_44px_hsl(var(--brand-green)/0.45)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Apply now
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </section>
        )}

        {/* Hackathon summary. The home page only teases the event: details
            live on /hackathon/2027/, and the partner pitch is the design
            team's own site (PARTNER_SITE). Facts come from data/hackathon.ts
            so the three cannot drift. */}
        {hackathonUpcoming && (
          <section id="hackathon" className="container px-4 py-16">
            <div className="mx-auto max-w-5xl rounded-2xl border border-brand-green/30 bg-card p-8 shadow-[0_0_60px_hsl(var(--brand-green)/0.08)] md:p-10">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-brand-green">
                Hackathon · {EVENT.date}
              </p>
              <h2 className="mb-4 text-3xl font-medium tracking-tight md:text-5xl">
                {EVENT.name}
              </h2>
              <p className="mb-8 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">
                Our one-day XR hackathon on the {EVENT.location}. Teams of one
                to four build headset apps for Apple Vision Pro and Meta Quest,
                with workshops and mentors all day. Applications open{" "}
                {APPLICATIONS_OPEN}.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  to={`${EVENT.path}/`}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-lg font-medium text-primary-foreground shadow-[0_8px_24px_hsl(var(--brand-blue)/0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_12px_44px_hsl(var(--brand-blue)/0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  Event details
                  <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={PARTNER_SITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-foreground/25 px-8 py-3 text-lg font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green hover:bg-brand-green/10 hover:text-brand-green hover:shadow-[0_12px_44px_hsl(var(--brand-green)/0.25)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  Become a partner
                  <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* cseed Buildspace collab: XR track run with XRA */}
        {buildspaceOpen && (
          <section id="buildspace" className="container px-4 py-16">
            <div className="mx-auto grid max-w-5xl gap-10 rounded-2xl border border-brand-green/30 bg-card p-8 shadow-[0_0_60px_hsl(var(--brand-green)/0.08)] md:grid-cols-[1fr_auto] md:items-center md:p-10">
              <div>
                {/* XRA x cseed lockup. cseed's mark is their own wordmark font
                    plus the sprout, so it is their artwork here rather than
                    their name set in our type. The white variant is the one
                    they publish for dark backgrounds. */}
                <div className="mb-5 flex items-center gap-4">
                  <XraWordmark
                    className="h-6 w-auto text-foreground"
                    title="XRA"
                  />
                  <span
                    aria-hidden="true"
                    className="text-xl font-light text-muted-foreground"
                  >
                    ×
                  </span>
                  <img
                    src={cseedLogo}
                    alt="cseed"
                    width={640}
                    height={147}
                    className="h-6 w-auto"
                  />
                </div>
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-brand-green">
                  Collab · Applications open
                </p>
                <h2 className="mb-4 text-2xl font-medium tracking-tight md:text-4xl">
                  Build your XR idea at cseed Buildspace
                </h2>
                <p className="mb-4 max-w-xl font-light leading-relaxed text-muted-foreground">
                  <a
                    href={CSEED}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-brand-green/60 underline-offset-4 transition-colors hover:text-brand-green"
                  >
                    cseed
                  </a>{" "}
                  is a builder community at UW and around Seattle. Buildspace is
                  their six-week program for making real progress on the idea you
                  keep thinking about, with mentors and a cohort building
                  alongside you.
                </p>
                <p className="mb-6 max-w-xl font-light leading-relaxed text-muted-foreground">
                  This cohort has an{" "}
                  <span className="font-medium text-foreground">
                    Extended Reality track
                  </span>{" "}
                  run with XRA: AR/VR apps, immersive games, and mixed reality,
                  with access to Apple Vision Pro and Quest 3 headsets. Pick the
                  XR track on the application.
                </p>

                <ul className="mb-8 flex flex-wrap gap-2">
                  {buildspaceFacts.map((fact) => (
                    <li
                      key={fact}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs font-light text-muted-foreground"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <a
                    href={BUILDSPACE_APPLY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3 text-lg font-medium text-accent-foreground shadow-[0_8px_24px_hsl(var(--brand-green)/0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-[0_12px_44px_hsl(var(--brand-green)/0.45)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    Apply to Buildspace
                    <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  <a
                    href={CSEED}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-foreground/25 px-8 py-3 text-lg font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green hover:bg-brand-green/10 hover:text-brand-green active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    About cseed
                    <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <a
                href={BUILDSPACE_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto flex flex-col items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <img
                  src={buildspaceQr}
                  alt="QR code linking to the cseed Buildspace application form"
                  width={192}
                  height={192}
                  className="h-44 w-44 rounded-xl bg-white p-2 md:h-48 md:w-48"
                />
                <span className="text-xs font-light text-muted-foreground">
                  Scan to apply
                </span>
              </a>
            </div>
          </section>
        )}

        {/* Events */}
        <section className="container px-4 py-16">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-medium tracking-tight md:text-4xl">
              Upcoming Events
            </h2>
            <p className="text-lg font-light text-muted-foreground">
              Join us for XR demos, workshops, and networking.
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-card p-4 md:p-6">
            <iframe
              src="https://lu.ma/embed/calendar/cal-rx7JDbb4ZqgZ8lR/events"
              style={{
                border: "none",
                borderRadius: "12px",
                width: "100%",
                height: "500px",
                minHeight: "400px",
              }}
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
              title="XRA events calendar"
            />
          </div>

          <p className="mt-6 text-center">
            <a
              href="https://luma.com/xra_uw"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-muted-foreground transition-colors hover:text-brand-green"
            >
              Browse all events on Luma →
            </a>
          </p>
        </section>

        {/* About */}
        <section className="container px-4 py-16">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-medium tracking-tight md:text-4xl">
              What We Do
            </h2>
            <p className="mx-auto max-w-2xl font-light leading-relaxed text-muted-foreground">
              XRA is a Registered Student Organization affiliated with the Allen
              School.
            </p>
            {/* The school's own white mark, unmodified, from cs.washington.edu.
                It carries the full name, so the sentence above does not repeat
                it, and it is the only link of the pair: two adjacent links to
                the same URL is noise for a screen reader. */}
            <a
              href={ALLEN_SCHOOL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <img
                src={allenSchoolMark}
                alt="Paul G. Allen School of Computer Science & Engineering"
                width={700}
                height={74}
                loading="lazy"
                className="h-7 w-auto sm:h-8"
              />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/10 bg-card p-8 transition-colors hover:border-white/25"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full ${pillar.accent}`}
                >
                  <XMark className="h-5 w-5" />
                </div>
                <h3 className="mb-3 text-xl font-medium">{pillar.title}</h3>
                <p className="font-light leading-relaxed text-muted-foreground">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ICXR */}
        <section className="container px-4 py-16">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 rounded-2xl border border-white/10 bg-card p-10 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-brand-green">
                Beyond UW
              </p>
              <h2 className="mb-3 text-2xl font-medium tracking-tight md:text-3xl">
                Part of a global student XR community
              </h2>
              <p className="max-w-xl font-light leading-relaxed text-muted-foreground">
                Through ICXR — the Intercollegiate Extended Reality community —
                student XR builders across 45+ university chapters worldwide
                share hackathons, events, and industry connections.
              </p>
            </div>
            <a
              href="https://icxr.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground shadow-[0_8px_24px_hsl(var(--brand-blue)/0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_12px_44px_hsl(var(--brand-blue)/0.5)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Visit ICXR
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
