/* When the 2027 tracks and sponsors are announced. The applications dates are
   APPLICATIONS_OPEN and APPLICATIONS_CLOSE in hackathon.ts.

   Imported by vite.config.ts as well as the site, so it must stay free of
   imports.

   Null means no date is set: pages say "to be announced" and every build keeps
   the embargoed arrays out. The date moved four times (November 22, November
   30, December 14, December 20, 2026) and the last one passed without a
   reveal, after which any build would have published the arrays. Tracks wait on
   Apple's answer, so the reveal now needs a date set here on purpose.

   To schedule it, set both parts together: the label is what every page shows,
   the timestamp is what the countdown and the embargo gate use. Give the real
   hour with an explicit Pacific offset (-08:00 until March 14, 2027), e.g.
   { label: "January 15", atMs: Date.parse("2027-01-15T12:00:00-08:00") }. */
export const REVEAL: { label: string; atMs: number } | null = null;
