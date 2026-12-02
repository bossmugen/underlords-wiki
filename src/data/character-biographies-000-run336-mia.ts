import { allNarrativeCharacterBios } from "./character-biographies-all";

const current = allNarrativeCharacterBios.mia;

export const run336MiaNarrative = {
  mia: {
    ...current,
    sections: [
      ...current.sections,
      {
        title: "Petty Crimes",
        paragraphs: [
          "Mia can turn a typo repair into a second exhibit: `I DIDNT MEAN TO`, then `HOW BOT HOE`, `NOT`, and `NOT BOT`. The correction is trying very hard; the room is not going to let it leave quietly.",
          "In April, Mugen points out a detail in Mia’s attachment-only post. Mia answers `LMAOO I JUST NOTICED THATTT`, then turns the discovery into a search premise: `MAYBE I SHOULD SEARCH MORGAN MAXWELL DESIGHER`. Another receipt appears less than two minutes later. Embarrassment does not stop the bit; it gives her the next move.",
          "Gabu and Mugen both send the escalating joke toward Whiskey. Mia can be the immediate exhibit and still choose what happens next."
        ],
      },
    ],
  },
};
