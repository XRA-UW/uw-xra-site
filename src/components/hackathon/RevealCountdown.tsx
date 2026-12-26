import Countdown from "@/components/Countdown";
import { useNow } from "@/hooks/use-now";
import { DISCORD, REVEAL_DATE, applicationsStatus } from "@/data/hackathon";
import { REVEAL } from "@/data/reveal";
import { card, inlineLink, sectionLabel } from "@/components/hackathon/HackathonLayout";

/* Counts down to the reveal (REVEAL), when tracks and sponsors are announced.
   With no date set it says so and shows no countdown.
   The site only changes when someone deploys, so at zero
   this does not claim the details are out: it settles on the date and points
   at the Discord, where announcements land first. */
const RevealCountdown = () => {
  const now = useNow();
  /* A revealed build shows the tracks and sponsors themselves instead. */
  if (__REVEALED__) return null;
  const revealAt = REVEAL && new Date(REVEAL.atMs);
  const counting = revealAt !== null && now !== null && now < revealAt.getTime();

  return (
    <section className={`${card} md:p-10`}>
      <p className={sectionLabel}>{REVEAL_DATE ? `Planned for ${REVEAL_DATE}` : "Date to be announced"}</p>
      <h2 className="mb-3 text-2xl font-medium tracking-tight md:text-3xl">
        Tracks and supporters
      </h2>
      <p className="mb-6 max-w-3xl font-light leading-relaxed text-muted-foreground">
        {applicationsStatus} Announcements land in the{" "}
        <a href={DISCORD} target="_blank" rel="noopener noreferrer" className={inlineLink}>
          XRA Discord
        </a>{" "}
        first.
      </p>
      {counting && (
        <Countdown to={revealAt} now={now} label="Tracks and supporters revealed in" />
      )}
    </section>
  );
};

export default RevealCountdown;
