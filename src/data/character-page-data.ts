import type { Character } from "./wiki";
import { getCharacterBio, type CharacterBio } from "./character-bios";
import type { CharacterNarrative } from "./character-biographies-narrative";
import { acoryuieNarrativeCharacterBios } from "./character-biographies-acoryuie";
import { grimleeNarrativeCharacterBios } from "./character-biographies-grimlee";
import { doraNarrativeCharacterBios } from "./character-biographies-dora";
import { ansunNarrativeCharacterBios } from "./character-biographies-ansun";
import { wolfphenixNarrativeCharacterBios } from "./character-biographies-wolfphenix";
import { hishiroNarrativeCharacterBios } from "./character-biographies-hishiro";
import { confidentKittenNarrativeCharacterBios } from "./character-biographies-confident-kitten";
import { photoLenaTamikaNarrative } from "./character-biographies-photo-submissions-lena-tamika";
import { shimokoNarrativeCharacterBios } from "./character-biographies-backroom-shimoko";
import { syvNarrativeCharacterBios } from "./character-biographies-syv";
import { lailaNarrativeCharacterBios } from "./character-biographies-laila";
import { photoQuietProfilesNarrative } from "./character-biographies-photo-submissions-quiet-profiles";
import { photoValantinaNarrative } from "./character-biographies-photo-valantina";
import { bishopNarrativeCharacterBios } from "./character-biographies-bishopthaguru";
import { mariaMoonNarrativeCharacterBios } from "./character-biographies-mariamoon";
import { run39NarrativeCharacterBios } from "./character-biographies-run39";
import { run410NarrativeCharacterBios } from "./character-biographies-run410";
import { run354SnowNarrative } from "./character-biographies-run75-000-run354-snow";
import { candyNarrativeCharacterBios } from "./character-biographies-candy";
import { backroomQuietVisitorNarratives } from "./character-biographies-backroom-quiet-visitors";

export type CharacterClaim = { text: string; evidence?: string; date?: string };
export type PublicCharacterBio = CharacterBio & {
  claims?: CharacterClaim[];
  relatedPeople?: string[];
};

type LooseModule = Record<string, unknown>;

const richModules = import.meta.glob("./character-bios*.ts", { eager: true }) as Record<string, LooseModule>;
const narrativeModules = import.meta.glob("./character-biographies*.ts", { eager: true }) as Record<string, LooseModule>;
const explicitNarrativeOverrides: Record<string, CharacterNarrative> = {
  ...acoryuieNarrativeCharacterBios,
  ...backroomQuietVisitorNarratives,
  ...grimleeNarrativeCharacterBios,
  ...doraNarrativeCharacterBios,
  ...ansunNarrativeCharacterBios,
  ...wolfphenixNarrativeCharacterBios,
  ...hishiroNarrativeCharacterBios,
  ...confidentKittenNarrativeCharacterBios,
  ...photoLenaTamikaNarrative,
  ...shimokoNarrativeCharacterBios,
  ...syvNarrativeCharacterBios,
  ...lailaNarrativeCharacterBios,
  ...photoQuietProfilesNarrative,
  ...photoValantinaNarrative,
  ...bishopNarrativeCharacterBios,
  ...mariaMoonNarrativeCharacterBios,
  anayss: run39NarrativeCharacterBios.anayss,
  snow: run354SnowNarrative.snow,
  tae: run410NarrativeCharacterBios.tae,
  candy: candyNarrativeCharacterBios.candy,
  // Keep Acoryuie above the generic archive fallback and all later narrative overlays.
  acoryuie: acoryuieNarrativeCharacterBios.acoryuie,
};

const richScore = (path: string): number => {
  const ranking: Array<[RegExp, number]> = [
    [/character-bios-run608-canon\.ts$/, 1800],
    [/character-bios-run608-intake\.ts$/, 1700],
    [/character-bios-run581\.ts$/, 1500],
    [/character-bios-run572\.ts$/, 1400],
    [/character-bios-run571\.ts$/, 1300],
    [/character-bios-run39\.ts$/, 1000],
    [/leader-deep/, 980],
    [/officers-core-deep/, 970],
    [/officers-(anayss|ansun|wolf)-deep/, 960],
    [/officers-late/, 950],
    [/officers-deep/, 940],
    [/officers\.ts$/, 930],
    [/ritha-deep/, 920],
    [/retired-late/, 910],
    [/retired\.ts$/, 900],
    [/snipers/, 890],
    [/directors/, 880],
    [/game-officers/, 870],
    [/staff-last/, 860],
    [/staff-late/, 850],
    [/staff\.ts$/, 840],
    [/platelets-late/, 830],
    [/platelets-deep/, 820],
    [/platelets\.ts$/, 810],
    [/vip-late/, 800],
    [/vip-deep/, 790],
    [/vip\.ts$/, 780],
    [/archive-deep/, 770],
    [/archive\.ts$/, 760],
    [/extended/, 750],
    [/character-bios\.ts$/, 100],
  ];
  return ranking.find(([pattern]) => pattern.test(path))?.[1] ?? 500;
};

const narrativeScore = (path: string): number => {
  if (/character-biographies-run572\.ts$/.test(path)) return 1400;
  if (/character-biographies-run571\.ts$/.test(path)) return 1300;
  if (/run427/.test(path)) return 1040;
  if (/run413/.test(path)) return 1030;
  if (/run410/.test(path)) return 1020;
  if (/run409/.test(path)) return 1010;
  if (/run75/.test(path)) return 1000;
  if (/run39/.test(path)) return 990;
  if (/character-biographies-narrative\.ts$/.test(path)) return 100;
  return 900;
};

const recordFor = <T>(module: LooseModule, id: string): T | undefined => {
  for (const value of Object.values(module)) {
    if (!value || typeof value !== "object" || Array.isArray(value)) continue;
    const candidate = (value as Record<string, unknown>)[id];
    if (candidate && typeof candidate === "object") return candidate as T;
  }
  return undefined;
};

const resolveFromModules = <T>(modules: Record<string, LooseModule>, id: string, score: (path: string) => number): T | undefined => {
  const ordered = Object.entries(modules).sort(([left], [right]) => score(right) - score(left) || left.localeCompare(right));
  for (const [, module] of ordered) {
    const candidate = recordFor<T>(module, id);
    if (candidate) return candidate;
  }
  return undefined;
};

const richRequired = new Set([
  "acoryuie", "mugen", "gabu", "anayss", "ansun", "wolfphenix", "ritha",
  "scar", "dyingfox", "ryo", "dean", "tae", "zoshaa", "candy", "cele", "eos",
  "rich", "zyrcant", "woohyuk", "syv", "woosung", "beowulf",
  "new", "aeshleen", "panda", "rose", "laila", "marsy", "hamittey", "crystalia", "miihi", "lena", "tamika",
]);

const narrativeRequired = new Set([
  "acoryuie", "sye", "syv", "wolfphenix", "tae", "gilli", "oyasumi", "snow", "anthos", "ansun", "daya", "ren", "ephxs", "reiinnaa",
  "hyaluna", "ritha", "suzimasu", "shiki", "yumi", "key", "nelph", "kaede", "hishiro", "eos", "crystalia", "miihi", "qin-mu",
  "bobareii", "candy", "ricochet",
  "dean", "gabu", "hamittey", "laila", "grimlee", "dora", "confident-kitten-50951", "yochan9", "kuroaren", "lena", "tamika", "shimoko", "lilly", "ten", "valantina", "bishopthaguru", "mariamoon", "cele", "amexistir",
]);

export const resolveCharacterPageData = (character: Character) => {
  const resolvedRich = resolveFromModules<PublicCharacterBio>(richModules, character.id, richScore);
  const narrative = explicitNarrativeOverrides[character.id] ?? resolveFromModules<CharacterNarrative>(narrativeModules, character.id, narrativeScore);
  const bio = resolvedRich ?? (getCharacterBio(character) as PublicCharacterBio);

  if (richRequired.has(character.id) && !resolvedRich) {
    throw new Error(`Priority character ${character.id} lost its archive-backed biography.`);
  }
  if (narrativeRequired.has(character.id) && !narrative) {
    throw new Error(`Priority character ${character.id} lost its person-first narrative biography.`);
  }

  return { bio, narrative };
};
