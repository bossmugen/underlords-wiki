import type { CharacterNarrative } from "./character-biographies-narrative";
import { chibiterasuNarrativeCharacterBios } from "./character-biographies-chibiterasu";

const base = chibiterasuNarrativeCharacterBios.chibiterasu;

export const chibiterasuRun37NarrativeCharacterBios: Record<string, CharacterNarrative> = {
  chibiterasu: {
    ...base,
    intro: [
      ...base.intro,
      "A December 2023 doorway finally gives one current title an actual room to stand in. Snow welcomes `@Chubi` into DR Game HQ and Wolf immediately welcomes Chibiterasu and Ame. That does **not** date the original Game Officer appointment, but it proves the label had real access and social consequence by then: this was not merely something an exporter happened to list years later."
    ],
    sections: [
      ...base.sections.slice(0, 3),
      {
        period: "December 21, 2023",
        title: "Game Officer becomes a room somebody can enter",
        paragraphs: [
          "DR Game HQ gives Chibi's Game Officer identity a concrete doorway. Snow welcomes `@Chubi` into the room; Wolf immediately follows by welcoming Chibiterasu and Ame. The archive can safely say that Chibi had access to the active-game Officer workspace by this date. It cannot safely say the role began at that second, because room entry is not an appointment letter and exporter roles are not a time machine.",
          "The social detail is better than the metadata anyway. Snow performs the doorway and Wolf performs the human welcome. A permission change becomes a tiny arrival scene: somebody is entering a workroom where other people already know the name. That gives the later 2024 `chu chu` a useful middle chapter. First the room says welcome to Chibi; later another re-entry can be answered in two syllables because recognition has become cheap.",
          "The scene also keeps the Parterre Gardener title in its proper box. We now have an actual Game Officer consequence. We still do **not** have the gardening verb—what Chibi did as Gardener, how she talked about it, whether anybody teased her about it, or what she enjoyed or hated. No ficus-based personality will be issued just because one role finally acquired a door."
        ]
      },
      {
        period: "December 19, 2023 – May 27, 2024",
        title: "The room asks whether she wants the work; later it forgets she already has it",
        paragraphs: [
          "On December 19, Snow raises Chu and Ame for officer consideration because he has been seeing them help and stay active. Sye likes Chu, but remembers that she visits other clubs and may have said no the previous time. Noether does not treat that as a disqualification. She says to ask whether they want the role now and whether they can stay longer. Two days later Snow welcomes Chubi into the officer room.",
          "That exchange gives the role a human shape without pretending to know the exact appointment timestamp. Chubi’s club-visiting is not framed as disloyalty; it is a practical question about whether the commitment fits her life. Noether’s contribution is small but telling: a nomination is not the same thing as consent.",
          "On May 27, 2024, Anayss proposes Chuutan for officer. Sye answers that she was already officer. Anayss goes through `Sheeeee isnt?`, `Is she?`, and finally admits `I really need to sleep, my brain is tired. Yes she is XD`. The stable account and the user-confirmed Chuutan = Chubi bridge keep this in the same biography. It is a tired repeat nomination, not a second promotion."
        ]
      },
      ...base.sections.slice(3)
    ]
  }
};
