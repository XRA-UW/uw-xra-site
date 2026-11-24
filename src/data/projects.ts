export interface Project {
  title: string;
  /** Quarter or academic year the work ran, e.g. "Winter 2026" or "2024–25". */
  period: string;
  blurb: string;
  /** Tools/platforms, e.g. ["Unity", "Quest 3"]. */
  tags?: string[];
  /** Optional link out: repo, itch.io page, demo video, write-up. */
  href?: string;
  /** Recruiting details, shown for projects still building a team. */
  lookingFor?: string;
  commitment?: string;
  /** How to reach the project lead. Entries without href render as text
   *  (e.g. a Discord handle, which has no stable URL). */
  contacts?: { label: string; href?: string }[];
}

/** Projects the club is actively building. Empty is a valid state — the
 *  section renders a "nothing running right now" card. */
export const currentProjects: Project[] = [
  {
    title: "REVA",
    period: "Fall 2026 · from cseed Buildspace",
    blurb:
      "An AR app that rebuilds the original appearance of broken museum artifacts, such as sculptures, pottery and fossils, as 3D models. The prototype runs on the T. rex fossil at the Burke Museum, with hand-grab rotation, an information pop-up and a \"show true size\" button. Next up: image recognition, so the matching model appears when you look at the artifact through the headset, and an AI model to help generate the reconstructions.",
    tags: ["Unity", "Quest 3", "Image recognition", "AI", "Burke Museum"],
    href: "https://canva.link/85movk1jm95vrhc",
    lookingFor:
      "2–3 students with experience in at least one of 3D design, Unity or software development.",
    commitment: "About 5 hours a week, with biweekly meetings (time TBD).",
    contacts: [
      { label: "selinaz7@uw.edu", href: "mailto:selinaz7@uw.edu" },
      { label: "Discord: selinaz_50024" },
    ],
  },
  {
    title: "Traverse",
    period: "Fall 2026 · from cseed Buildspace",
    blurb:
      "Traverse into a different universe: a website where artists display their own 2D artworks and 3D environments, or publish creative 3D interpretations of famous artworks. Visitors explore each artwork's world in a VR headset or with computer game controls. So far there is a demo site and one artwork taken from 2D to 3D to VR.",
    tags: ["WebXR", "Quest 3", "Blender", "Digital art"],
    href: "https://canva.link/7ibjhuale3ksu97",
    lookingFor:
      "Artists passionate about 2D art, 3D modeling or game design, with web development experience.",
    commitment:
      "About 2 hours a week, with biweekly meetings to work on artworks and the website together.",
    contacts: [
      { label: "yang12@uw.edu", href: "mailto:yang12@uw.edu" },
      { label: "Instagram: @huaaxiaa", href: "https://www.instagram.com/huaaxiaa/" },
    ],
  },
  {
    title: "Hadden Cybernetics",
    period: "Fall 2026 · from cseed Buildspace",
    blurb:
      "A new class of wearable gaming console that turns the real world into an extraction-style combat arena, with no infrastructure required. The visuals live on a wristband instead of on your face, leaving your imagination to fill in the gaps. The goal is to turn UW into the arena: every tree, door and vending machine becomes a lootable container, and other players on campus become the enemies whose loot you're after.",
    tags: ["Wearable hardware", "Game design", "Off-the-shelf components"],
    href: "https://youtu.be/uJqoFque8AY",
    lookingFor:
      "About six people, 1–2 per area, to iterate on game mechanics, story, gameplay and hardware: hardware tinkerers, software developers, industrial and UI designers, and game designers and illustrators.",
    commitment:
      "Flexible: about 5 hours a week if you're curious, 10 if you want to commit more.",
    contacts: [
      { label: "alvbogatyrev@gmail.com", href: "mailto:alvbogatyrev@gmail.com" },
      {
        label: "Instagram: @haddencybernetics",
        href: "https://www.instagram.com/haddencybernetics/",
      },
    ],
  },
];

/** Shipped/retired projects. Newest first. */
export const pastProjects: Project[] = [
  {
    title: "AR Virtual RC Car",
    period: "Engineering Discovery Days 2026",
    blurb:
      "An augmented reality RC car built for Engineering Discovery Days, the UW College of Engineering's K-12 outreach event. We ran it to show younger visitors the kind of work the UW Reality Lab, one of our partners, does.",
    tags: ["Augmented reality", "K-12 outreach", "UW Reality Lab"],
    href: "https://www.engr.washington.edu/about/k12/discovery-days",
  },
  {
    title: "Campus 360",
    period: "HUB scan complete",
    blurb:
      "A walkable 3D model of the HUB, captured with Matterport, to improve the building's accessibility. The HUB is finished and open to explore online; the rest of campus hasn't been scanned yet.",
    tags: ["Matterport", "3D scanning", "Accessibility"],
    href: "https://my.matterport.com/show/?m=r5dNEJxndJx",
  },
  {
    title: "CARE: Clinician Augmented Reality Environment",
    period: "2024–25",
    blurb:
      "In minimally invasive surgery, surgeons follow the procedure on monitors whose placement contributes to musculoskeletal disorders affecting 50–85% of practicing surgeons. CARE wirelessly casts any video source into an Apple Vision Pro, directly in the surgeon's field of view, with under 71 ms of latency at 1080p. Led by an XRA member under UW RHLab; XRA helped recruit the team from our members.",
    tags: ["Apple Vision Pro", "Medical AR", "Wireless streaming", "UW RHLab"],
    href: "https://digital.lib.washington.edu/researchworks/items/293ed921-5464-40c3-99cc-2d3f702b215c/full",
  },
  {
    title: "Metaverse Academia",
    period: "Founded 2023 · now independent",
    blurb:
      "Classes held in virtual reality. Metaverse Academia runs a campus on Resonite, a social VR platform, with immersive classrooms that can show things no physical room could. It hosts community classes and weekly workshops for learners around the world, with translators on hand to cross language barriers. XRA helped its founder, a former UW student, create the framework; it now runs independently.",
    tags: ["Resonite", "Social VR", "Education"],
    href: "https://metaverseacademia.org/",
  },
];

/** Shown under the past projects grid. */
export const pastProjectsNote =
  "Plus other member-built projects over the past few years, not written up here yet.";
