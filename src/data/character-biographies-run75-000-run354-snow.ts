import { run336SnowNarrative } from "./character-biographies-000-run336-snow";

const current = run336SnowNarrative.snow;

const saberControlIndex = current.sections.findIndex(
  (section) => section.title === "FIVE MINUTES EARLY, NOT FIVE REMINDERS FOREVER",
);
const jagIndex = current.sections.findIndex(
  (section) => section.title === "The boundary instinct gets legal cosplay, while the room starts calling him ancient",
);

const sections = current.sections.map((section, index) => {
  if (index === saberControlIndex) {
    return {
      ...section,
      paragraphs: [
        ...section.paragraphs,
        "The useful part is that this was not only Snow narrating his own design logic after the fact. By January 2021, other people remembered the early-start habit as deliberate arrival slack too: Anthos remembered Snow putting an event a little early so people had time to get online, while Sye/Life remembered a larger original buffer and that automatic reminders had eventually made it unnecessary. The remembered minute count wanders; the motive does not. People needed time to actually arrive, so the schedule bent around people.",
        "That makes the very next day funnier. When the event tooling needs a reset, the same Snow whose timing logic other people remembered says `I just dont recall how lol`, then asks Gabu to `fix stupid bot?`. Competence does not require him to cosplay as a man who remembers every lever forever. He can help build the system, forget the procedure, ask somebody who knows, and keep moving. The structure matters; protecting a technical-authority persona apparently does not.",
      ],
    };
  }

  if (index === jagIndex) {
    return {
      ...section,
      paragraphs: [
        "By August, Snow is drafting the Club Conduct rules and a twenty-four-count `Yeeting charges` code. He opens with the disclaimer that Underlords is `in no way a military organization`; his former Air Force background makes the borrowed register familiar, but the code quickly turns into a very UL problem. Charge 1 is `Malingering`, stretched to cover avoiding `responsiblity` for your own `actions, behaviors, verbal confrontations`. The legal noun is grand. The Discord problem is not: somebody did or said something and now wants to wriggle out of the fallout.",
        "The plain Club Conduct text is less theatrical: real life first, be kind to new players, protect personal information, spend time with family and friends, get some sunshine. Charge 15 then puts privacy and consent into the code, covering nonconsensual private-area viewing, recording and distribution, plus obscene material dropped into DMs without consent. Charges 21–23 move through interference with proceedings, retaliation, and `Conduct unbecoming an officer and a gentleman`; Snow extends that last clause to `officer, Staff, or Intern`. The phrase arrives wearing its formal uniform, then catches the interns too. Charge 24 finally drops the wig: `Be a decent human being.`",
        "The chargebook doesn't only point down at the membership. It turns back toward the people with access: abuse of special trust, retaliation against reporters, interference, obstruction. Snow has put the keyholders in the defendant's chair. For all the fake court's machinery, its final instruction is still the least complicated one.",
        "Meanwhile, the room is building a second Snow dossier out of age jokes. In September, Ansun calls him `our beloved old man Snow` and proposes a `happy 50th birthday`; Shiki immediately answers `I thought snow was 26`. In October, Sye says he doesn't sound like an old man. The numbers keep changing because nobody is filing a birth certificate; they're seeing how long they can keep the bit alive. Snow is simultaneously the man drafting twenty-four charges and the server's resident archaeological finding. UL has range.",
        ...section.paragraphs.slice(4),
      ],
    };
  }

  return section;
});

export const run354SnowNarrative = {
  snow: {
    ...current,
    sections,
  },
};
