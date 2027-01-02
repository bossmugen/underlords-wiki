import type { CharacterNarrative, NarrativeSection } from "./character-biographies-narrative";
import { narrativeCharacterBios } from "./character-biographies-narrative";

const gabuBase = narrativeCharacterBios.gabu;

const gabuFrontDesk: NarrativeSection = {
  period: "September 2021",
  title: "The front desk has a person on the other side",
  paragraphs: [
    "Gabu's front desk has the same practical warmth as her bot work. On September 9, 2021, she greets Ceen (then displayed as Cen) with `Heeya @Cen uwu`, asks for `ign/club/age for role assignment plsss tks!`, and follows up with `Welcome @Cen !!`, a role assignment and the server map. The `plsss tks!` matters: the request is clear, but it still sounds like Gabu talking to a person rather than processing a ticket.",
    "Ceen fills in the fields with `shy` in the club slot; a month later, Ceen is back with NightLife and Scary Photoshoot entries, both without captions. Gabu gets the details, gives the welcome, hands over the map, and leaves the next step obvious. It is the same practical instinct as keeping Saber on schedule, except this time the handoff is a person, not an event ID."
  ]
};

const gabuPettyCrimes: NarrativeSection = {
  period: "Petty Crimes",
  title: "Petty Crimes",
  paragraphs: [
    "One of Gabu's longest-running personal bits starts with a policy that lasts about one sentence. On September 6, 2021, she opens with `This is why I'm not naked anymoreeee`, then immediately reverses herself: `everyone wants my nipples cold lol so imma strip`. Rich replies `Go for this is strip club`; a few minutes later Gabu adds `:bunpoledance:`. The line grows into house shorthand: in another September exchange she answers an outfit joke with `DAS WHY IM ALWAYS NAKED`, Panda checks the word *always*, and Gabu doubles down instead of retreating. By 2022, `Naked` can function as a WHOMSTF clue; in 2023 she is still volunteering `I'm always naked` and adding that it would be a shame if she used clothes.",
    "The better character tell is the persistence. The woman remembered for event IDs, answers and practical maintenance also keeps one extremely unserious personal brand alive across years. Competence does not make her less ridiculous; apparently it just means the ridiculousness is version-controlled."
  ]
};

export const run406NarrativeCharacterBios: Record<string, CharacterNarrative> = {
  gabu: {
    ...gabuBase,
    sections: [
      ...gabuBase.sections.slice(0, 2),
      gabuFrontDesk,
      ...gabuBase.sections.slice(2, 4),
      gabuPettyCrimes,
      ...gabuBase.sections.slice(4),
    ],
  },
};
