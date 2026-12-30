/* Single source for this year's hackathon. Every hackathon page reads from
   here, so a decision made in a planning meeting is a one-line change.

   Sourced from the fall 2026 planning meeting notes. Anything marked OPEN is
   still undecided; keep it off the pages until it is settled. */

import { REVEAL } from "./reveal";

export const EVENT = {
  year: 2027,
  /** Route of this edition. Every edition lives under /hackathon/<year>. */
  path: "/hackathon/2027",
  /* Decided October 2026. "Hack the AM" was the 2026 name; do not reuse it. */
  name: "Bark to Reality",
  /* Moved from January 23 to January 30 in October 2026, then to February 20
     in December 2026. Tentative: confirm before anything is printed. */
  date: "Saturday, February 20, 2027",
  hours: "9 a.m. to 9 p.m.",
  location: "UW Seattle campus",
  teamSize: "Teams of 1 to 4",
};

/* End of the closing ceremony. The home page summary hides itself after this,
   so the front page never advertises a finished event. Keep in step with
   EVENT.date and EVENT.hours. */
export const EVENT_ENDS = new Date("2027-02-20T21:00:00-08:00");
export const isEventUpcoming = () => new Date() < EVENT_ENDS;

export const DISCORD = "https://discord.gg/4hvsCDhb5p";
export const EMAIL = "xra@uw.edu";

/* The partner pitch is the design team's own site, not a page here. Every
   "support the hackathon" link points at it, and the retired /sponsors and
   /partners URLs forward to it (LEGACY_REDIRECTS in src/seo.ts). Change it
   here, in LEGACY_REDIRECTS and in deploy/htaccess if it moves to a custom
   domain. */
export const PARTNER_SITE = "https://barktoreality.vercel.app/";

/* Replace with the real form URL once it exists. Until then the button falls
   back to a prefilled email, so the page works today. */
export const MENTOR_FORM_URL: string | null = "https://forms.gle/YKpHWDKBdzCUCfDc6";

export const mentorContactHref =
  MENTOR_FORM_URL ??
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Mentoring at ${EVENT.name}`)}`;

/* Participant applications run on Devpost, January 4 to January 31. The opening
   moved from December 31 on December 30, 2026, because the team was away over
   winter break. Labels only: nothing opens or hides on these
   dates. Tentative. */
export const APPLICATIONS_OPEN = "January 4";
export const APPLICATIONS_CLOSE = "January 31";

/* Null hides the Apply button and keeps the "applications open January 4"
   wording. Once the Devpost page is published, set this to its public URL
   (https://bark-to-reality-2027.devpost.com/): the button appears and the copy
   switches to "open now". Set it back to null when applications close. */
export const APPLY_URL: string | null = null;

/** One sentence on applications, shared by every page that mentions them. */
export const applicationsStatus = APPLY_URL
  ? `Applications are open on Devpost until ${APPLICATIONS_CLOSE}.`
  : `Applications open ${APPLICATIONS_OPEN} on Devpost and close ${APPLICATIONS_CLOSE}.`;

/* From the December 2026 Devpost settings. */
export const ELIGIBILITY = "Open to UW students 18 or older";

/** Null while no reveal date is set; pages then say "to be announced". */
export const REVEAL_DATE: string | null = REVEAL?.label ?? null;

/* Public dates only. The internal timeline (merch, catering, card access,
   signage) belongs in the planning doc, not on the website. So does the
   sponsor funds due date, December 1: it is a payment term for confirmed
   sponsors and goes in their confirmation email or agreement. The November 20
   partner confirmation deadline was dropped in November 2026; partnerships
   stay open without a published cutoff. */
export const keyDates: [string, string][] = [
  [APPLICATIONS_OPEN, "Participant applications open on Devpost (tentative)"],
  [APPLICATIONS_CLOSE, "Participant applications close (tentative)"],
  ["February 20", "Hackathon day (tentative)"],
  [REVEAL_DATE ?? "Date to come", "Tracks and supporters announced"],
];

export interface SponsorTier {
  /** What the gift supports. Also heads each group on the logo wall. */
  label: string;
  amount: string;
  /** What the gift helps make possible. */
  description: string;
}

/* Visitors read "supporter", never "sponsor" or "partner" (December 2026); the
   older words survive only in code names and the forwarding URLs.

   Contributions are donations, not purchases: a supporter is not buying a track,
   an award, a table, or a logo. Describe what each gift helps students do, and
   keep any thanks (website, communications, the event itself) worded as
   something we may do, never as a benefit owed. Highest first; the logo wall
   follows the same order. */
export const sponsorTiers: SponsorTier[] = [
  {
    label: "Main Track Support",
    amount: "$5,000",
    description:
      "Supports a main track, helping students explore an XR challenge, develop prototypes, and share what they build.",
  },
  {
    label: "Student Achievement Support",
    amount: "$2,500",
    description:
      "Supports a student achievement award that encourages creative problem solving and recognizes student work in XR.",
  },
  {
    label: "Project Development Support",
    amount: "$1,000",
    description:
      "Helps provide resources for project development so students can test ideas, refine prototypes, and build practical XR skills.",
  },
  {
    label: "Student Participation Support",
    amount: "Under $1,000",
    description:
      "Helps meet shared event needs and create a welcoming environment where students can collaborate and learn.",
  },
];

export interface Sponsor {
  name: string;
  /** Index into sponsorTiers: 0 is the top tier. Drives order and logo size. */
  tier: number;
  logo?: string;
  href?: string;
}

/* ── EMBARGOED until the reveal (REVEAL in ./reveal.ts) ──────────────
   Rule: anything announced at the reveal (confirmed sponsors, tracks, track
   prizes) goes in an `embargoed*` array below and nowhere else. Never put it
   straight into page copy, a description in src/seo.ts, or an unguarded
   export.

   The site side is enforced: each public export below is gated on
   __REVEALED__, which a build made before the reveal compiles to false, so
   the arrays are dropped from the build entirely, not merely hidden. Preview
   locally with `REVEAL=1 npm run dev`. To reveal, set the date in REVEAL and
   deploy after that time. While REVEAL is null, nothing is ever published.

   The repo side is not: XRA-UW/uw-xra-site is public, so anything pushed to
   GitHub is readable there. Keep embargoed edits on a local branch until
   the reveal. */

/* Confirmed sponsors. The logo wall sorts them by tier. */
const embargoedSponsors: Sponsor[] = [];

export interface Track {
  name: string;
  blurb: string;
  /** Sponsor running the track, if any. */
  sponsor?: string;
}

const embargoedTracks: Track[] = [];

export const sponsors: Sponsor[] = __REVEALED__ ? embargoedSponsors : [];
export const tracks: Track[] = __REVEALED__ ? embargoedTracks : [];

/* Times follow the UW Brand editorial guide, as on the 2026 page. */
export const schedule: [string, string][] = [
  ["9 a.m.", "Arrive and demo headsets"],
  ["9:30 a.m.", "Opening ceremony"],
  ["10 a.m.", "Headset checkout opens and teams start building"],
  /* One block on purpose, so several workshops and speakers can run while
     people eat when it suits them. OPEN: the hours are tentative. */
  ["11 a.m. to 2 p.m.", "Workshops, speakers, and lunch: drop in and grab food whenever you like"],
  /* Due before dinner so nobody has to choose between eating and submitting. */
  ["6:30 p.m.", "Projects due"],
  ["6:35 p.m.", "Dinner"],
  /* OPEN: the length of each demo slot. */
  ["7 p.m.", "Judging: teams demo at their own stations, science-fair style"],
  ["8:30 p.m.", "Closing ceremony"],
];

/* Named by part of day, with times as the secondary line. Not "Noon": under
   the UW editorial guide that means 12 p.m. exactly, not a 1 to 5 p.m. block.
   Evening runs past the 6:30 p.m. project deadline on purpose: after it,
   mentors network with students over dinner and demos. */
export const mentorShifts = [
  { name: "Morning", time: "9 a.m. to 1 p.m." },
  { name: "Afternoon", time: "1 to 5 p.m." },
  { name: "Evening", time: "5 to 9 p.m." },
];

export const mentorDoes = [
  "Give feedback on ideas and demos",
  "Help teams debug and answer their questions",
  "Walk the floor, check in with teams, and get to know the students",
  "Answer questions in the mentor channel of the XRA Discord",
];

export const mentorDoesNot = [
  "Judge a team they mentored",
  "Work directly on a team's project",
  "Take part as a participant on the same day",
];

export const mentorRequirements = [
  "Experience with XR development. The application asks about it.",
  "At least one shift. Pick as many as you like.",
];
