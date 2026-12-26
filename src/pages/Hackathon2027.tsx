import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HackathonLayout, {
  card,
  primaryButton,
  secondaryButton,
  sectionLabel,
} from "@/components/hackathon/HackathonLayout";
import SponsorWall from "@/components/hackathon/SponsorWall";
import RevealCountdown from "@/components/hackathon/RevealCountdown";
import {
  APPLY_URL,
  DISCORD,
  ELIGIBILITY,
  EVENT,
  PARTNER_SITE,
  applicationsStatus,
  keyDates,
  tracks,
} from "@/data/hackathon";

/* Overview of the 2027 edition. Written first for sponsors and the school,
   who see it before participants do: participant details land at the
   reveal (REVEAL in src/data/reveal.ts). Event facts come from src/data/hackathon.ts; keep anything still
   undecided out of the copy. /hackathon itself is the program page, and each
   edition, like /hackathon/2026, keeps its own year. */

/* Date and place are already in the eyebrow above the title. */
const facts = [
  EVENT.hours,
  EVENT.teamSize,
  ELIGIBILITY,
  "Headsets available to check out",
  "Apple Vision Pro and Meta Quest workshops",
];

const audiences = [
  {
    title: "Partners",
    body: "Help about 150 UW students spend a full day building in XR. Contributions support tracks, student awards, project resources, and the event itself.",
    href: PARTNER_SITE,
    cta: "Partnership levels",
  },
  {
    title: "Mentors",
    body: "Spend a shift helping teams shape ideas, debug builds, and get a demo working. Mentors need XR development experience, and a few may be invited to judge.",
    to: `${EVENT.path}/mentors/`,
    cta: "What mentors do",
  },
  {
    title: "Participants",
    body: `${ELIGIBILITY}. ${applicationsStatus} Apply with a team or on your own, and join the Discord to hear first and find teammates.`,
    to: `${EVENT.path}/schedule/`,
    cta: "See the day",
  },
];

const Hackathon2027 = () => (
  <HackathonLayout
    eyebrow={`${EVENT.date} · ${EVENT.location}`}
    title={EVENT.name}
    lead={
      <p>
        A one-day XR hackathon run by the Extended Reality Association at the
        University of Washington. Teams of one to four build useful apps for
        headsets in a single day, with workshops in the morning and mentors on
        the floor throughout.
      </p>
    }
    actions={
      <>
        <ul className="mb-8 flex flex-wrap gap-2">
          {facts.map((fact) => (
            <li
              key={fact}
              className="rounded-full border border-white/15 px-3 py-1 text-xs font-light text-muted-foreground"
            >
              {fact}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4 sm:flex-row">
          {/* Absent until APPLY_URL is set, then takes the primary style. */}
          {APPLY_URL && (
            <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              Apply on Devpost
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          )}
          <a
            href={PARTNER_SITE}
            target="_blank"
            rel="noopener noreferrer"
            className={APPLY_URL ? secondaryButton : primaryButton}
          >
            Support the hackathon
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
            Get announcements
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </>
    }
  >
    <RevealCountdown />

    {/* Empty, and so absent, in any build made before the reveal: tracks are
        embargoed in src/data/hackathon.ts. */}
    {tracks.length > 0 && (
      <section>
        <h2 className={sectionLabel}>Tracks</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {tracks.map((track) => (
            <div key={track.name} className={card}>
              {track.sponsor && (
                <p className="mb-1 text-sm font-light text-muted-foreground">
                  Supported by {track.sponsor}
                </p>
              )}
              <h3 className="mb-3 text-xl font-medium">{track.name}</h3>
              <p className="font-light leading-relaxed text-muted-foreground">{track.blurb}</p>
            </div>
          ))}
        </div>
      </section>
    )}

    <section>
      <h2 className={sectionLabel}>Get involved</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {audiences.map((a) => (
          <div key={a.title} className={`${card} flex flex-col`}>
            <h3 className="mb-3 text-xl font-medium">{a.title}</h3>
            <p className="mb-6 flex-1 font-light leading-relaxed text-muted-foreground">{a.body}</p>
            {"href" in a ? (
              <a
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-medium text-brand-green transition-colors hover:text-foreground"
              >
                {a.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            ) : (
              <Link
                to={a.to}
                className="group inline-flex items-center gap-2 font-medium text-brand-green transition-colors hover:text-foreground"
              >
                {a.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>

    <section>
      <h2 className={sectionLabel}>Key dates</h2>
      <ol className="overflow-hidden rounded-2xl border border-white/10 bg-card">
        {keyDates.map(([date, what]) => (
          <li
            key={date}
            className="flex flex-col gap-1 border-b border-white/10 px-6 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-6"
          >
            <span className="w-32 shrink-0 text-sm font-medium tabular-nums text-brand-green">{date}</span>
            <span className="font-light text-muted-foreground">{what}</span>
          </li>
        ))}
      </ol>
    </section>

    <section>
      <h2 className={sectionLabel}>Partners</h2>
      <SponsorWall />
    </section>

  </HackathonLayout>
);

export default Hackathon2027;
