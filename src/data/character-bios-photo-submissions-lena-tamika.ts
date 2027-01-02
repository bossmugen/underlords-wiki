import type { CharacterBio } from "./character-bios";

type PhotoBio = CharacterBio & {
  claims?: Array<{ text: string; evidence?: string; date?: string }>;
};

export const photoLenaTamikaBios: Record<string, PhotoBio> = {
  lena: {
    dek: "Tiny observations, emergency witnesses, and a jury summons when she needs one.",
    overview: [
      "Lena notices the small thing other people might leave alone and gives it a public name. A post-rain find becomes her `moss friend`; the baby sitting on his own feet becomes breaking news for Souta and Ren; a Tinder pose gets a verdict before the room has time to object.",
      "She can also hand the room a social message with `How the hell do respond to this` and ask for help. The same person can be quick with the verdict and honest about needing a second opinion."
    ],
    history: [
      { date: "2021-02-16", title: "Already naming Underlords", text: "At the Lobby welcome desk, Lena answered with `Aelena /underlords/`. Anthos confirmed the role assignment and pointed her toward the Discord Tour." },
      { date: "2021-03-11", title: "Flowers", text: "Lena posted a blank-captioned entry to the Flowers Photoshoot." },
      { date: "2021-03-13–19", title: "The jury gets a turn", text: "Lena delivered a quick verdict on a Tinder pose, then brought the room a social message with `How the hell do respond to this`." },
      { date: "2021-03-23", title: "The moss friend", text: "Lena captioned a small post-rain find `My little moss friend after the rain 🙂`." },
      { date: "2021-03-24", title: "The apartment-listing cat", text: "While looking at apartments, Lena stopped to complain that a listing had badly Photoshopped a cat's face." }
    ],
    characterNotes: [
      { title: "Moss friend", text: "A post-rain detail got a name and an affectionate little place in the chat." },
      { title: "Emergency witnesses", text: "The baby sitting on his own feet earned an all-caps update to Souta and Ren." },
      { title: "The jury gets a turn", text: "Lena can prosecute a Tinder pose in one line and still ask the room how to answer a social message." }
    ],
    claims: [
      { date: "2021-02-16", evidence: "lobby", text: "On February 16, 2021, Lena answered the Lobby intake with `Aelena /underlords/`; Anthos confirmed role assignment and pointed her toward Discord Tour." },
      { date: "2021-03-11", evidence: "photo-submissions", text: "On March 11, 2021, Lena posted a blank-captioned Flowers Photoshoot entry." },
      { date: "2021-03-13–19", evidence: "whiskey", text: "On March 13, Lena posted a Tinder screenshot with `Look at this dumb mf on tinder he’s literally doing the fuck boy pose`; on March 19 she posted another screenshot with `How the hell do respond to this`." },
      { date: "2021-03-23", evidence: "whiskey", text: "On March 23, 2021, Lena posted an image captioned `My little moss friend after the rain 🙂`." },
      { date: "2021-03-24", evidence: "whiskey", text: "On March 24, 2021, Lena said an apartment listing had badly Photoshopped a cat's face." },
      { date: "2021-03–2021-04", evidence: "whiskey", text: "Across March and April 2021, Lena used affectionate `baby` language in image-bearing posts and tagged Souta and Ren with `HES SITTING ON HIS FEET`." }
    ],
    canonNotes: [
      "Lena / Aelena is distinct from Aeshleen.",
      "The February 16 Lobby scene is Discord orientation and self-identification, not proven first in-game admission.",
      "Do not publish the age field or third-party screenshot identities/content.",
      "The Flowers attachment is POSTED BY Lena; no maker, capturer, or featured-person credit is assigned."
    ]
  },
  tamika: {
    dek: "A quick Lobby introduction, then a Flowers entry five days later.",
    overview: [
      "Tamika gets through the Lobby intake in two answers: `Ok`, then `Ign: tamika` and `Club: Underlords`. Five days later, the same account posts to Flowers. It's a small, clean entrance: hello, self-identification, creative participation."
    ],
    history: [
      { date: "2021-03-09", title: "The Lobby form", text: "MEE6 welcomed Tamika. After `Ok`, Tamika supplied `Ign: tamika` and `Club: Underlords`." },
      { date: "2021-03-14", title: "Flowers", text: "Tamika posted a blank-captioned Flowers Photoshoot entry." }
    ],
    characterNotes: [
      { title: "The first answer", text: "The welcome desk got an `Ok` before it got the actual details." },
      { title: "Flowers, no caption", text: "The March 14 entry arrived without a caption; the post itself was the little introduction." }
    ],
    claims: [
      { date: "2021-03-09", evidence: "lobby", text: "On March 9, 2021, Tamika answered the Lobby welcome with IGN tamika and Club Underlords." },
      { date: "2021-03-14", evidence: "photo-submissions", text: "On March 14, 2021, Tamika posted a blank-captioned Flowers Photoshoot image." }
    ],
    canonNotes: [
      "March 9 is the Discord welcome and self-identification, not a proven in-game admission date.",
      "Do not publish the age field.",
      "The Flowers attachment is POSTED BY Tamika; no maker, capturer, or featured-person credit is assigned."
    ]
  }
};
