import { skin } from "../theme";
import type { CharacterSpec } from "./types";

/** Eight original toy-style characters. Names are placeholders; pass your own spec for new ones. */
export const cast = {
  shopOwner: {
    name: "Mohan", role: "shop owner", skin: skin.medium, hair: "sidepart", hairColor: "#2B1E1A",
    outfit: "kurtaVest", top: "#FFF1D6", accent: "#E0703A", bottom: "#F3E6CF", shoes: "#7A4A2E", moustache: true,
  },
  customer: {
    name: "Lata", role: "customer", skin: skin.wheat, hair: "bun", hairColor: "#24171A",
    outfit: "saree", top: "#F0567A", accent: "#FFC23D", bottom: "#F0567A", shoes: "#C2475F", bindi: true,
  },
  worker: {
    name: "Ravi", role: "worker", skin: skin.tan, hair: "short", hairColor: "#22181A", hat: "hardhat",
    outfit: "overalls", top: "#F4F1EA", accent: "#3F6FD8", bottom: "#3F6FD8", shoes: "#4A3A33", beard: true,
  },
  uncle: {
    name: "Gupta ji", role: "uncle", skin: skin.light, hair: "bald", hairColor: "#EDE7E0",
    outfit: "kurta", top: "#FFF7E6", accent: "#C9A86A", bottom: "#FFF7E6", shoes: "#8A5A3C",
    moustache: true, glasses: "round", belly: true,
  },
  student: {
    name: "Aarav", role: "student", skin: skin.wheat, hair: "curly", hairColor: "#1E1616",
    outfit: "uniform", top: "#FFFFFF", accent: "#2E4FA8", bottom: "#4A5A78", shoes: "#2A2A33",
    glasses: "square", backpack: "#FF8A3D",
  },
  banker: {
    name: "Mr. Iyer", role: "banker", skin: skin.deep, hair: "sidepart", hairColor: "#1B1518",
    outfit: "suit", top: "#2F3D66", accent: "#D94F4F", bottom: "#2F3D66", shoes: "#1E1A22", glasses: "square",
  },
  supplier: {
    name: "Kartar", role: "supplier", skin: skin.medium, hair: "short", hairColor: "#251A17", hat: "cap",
    outfit: "deliveryVest", top: "#5ED3A8", accent: "#FFE14D", bottom: "#56607A", shoes: "#3B3030", beard: true,
  },
  narrator: {
    name: "Meera", role: "narrator", skin: skin.light, hair: "bob", hairColor: "#2A1C22",
    outfit: "blazer", top: "#7C4DDB", accent: "#FFF5E8", bottom: "#3B2E5A", shoes: "#2A2037", bindi: true,
  },
} satisfies Record<string, CharacterSpec>;

export type CastKey = keyof typeof cast;
