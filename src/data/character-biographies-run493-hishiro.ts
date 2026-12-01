import type { CharacterNarrative, NarrativeSection } from "./character-biographies-narrative";
import { run282HishiroNarrativeCharacterBios } from "./character-biographies-run282-hishiro";

const hishiroBase = run282HishiroNarrativeCharacterBios.hishiro;

function appendToSection(
  sections: NarrativeSection[],
  title: string,
  paragraph: string,
): NarrativeSection[] {
  return sections.map((section) =>
    section.title === title
      ? { ...section, paragraphs: [...section.paragraphs, paragraph] }
      : section,
  );
}

export const run493HishiroNarrativeCharacterBios: Record<string, CharacterNarrative> = {
  hishiro: {
    ...hishiroBase,
    sections: appendToSection(
      appendToSection(
        appendToSection(
          hishiroBase.sections,
          "SHE DOES NOT NEED A SPEECH TO BE PRESENT",
          "The Wall turns that economy into a filing style. When Anthos is wrestling with screenshot edits, Hishiro points out that Android can edit a screenshot right away; Anthos says she is on a Mac, and Hishiro instantly adjusts with `oh emulator`. Problem reframed, no speech required. Her own Wall filings get even shorter: most of the surviving attachment drops arrive without captions, and twice on separate dates the image lands first and `:Hehe:` follows a few seconds later. Apparently that is a complete legal brief. The same woman who knows how the screenshot machinery works is perfectly happy to let the screenshot do the talking once it exists — practical about the mechanics, gleeful about the consequences.",
        ),
        "SHE DOES NOT NEED A SPEECH TO BE PRESENT",
        "That economy works when the room's names stop behaving, too. On September 18, 2020, Hishiro says `too many anthos`, then gives the mess a game-shaped diagnosis: `just like the game among us, there's 3 impostors and the real one :Hehe:`. One familiar game, one compact line, and the room has a way to laugh at the identity tangle. The later Tumbleweed map gives the running joke a longer afterlife; Hishiro caught it while it was still happening.",
      ),
      "SHE DOES NOT NEED A SPEECH TO BE PRESENT",
      "The same practical streak shows up when the subject is somebody else's class. When someone complains about an hour-long professor video, Hishiro answers from the teaching side: video material for related topics is familiar territory, and `it keeps my students stress level low so its a win win`. The point is not that long videos are always good; it is that Hishiro is thinking about the people on the other side of the lesson. The care is in the reason, not a speech about being caring.",
    ),
  },
};
