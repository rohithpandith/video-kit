export type Hair = "short" | "sidepart" | "bun" | "long" | "bob" | "bald" | "curly";
export type Hat = "none" | "hardhat" | "cap";
export type Outfit = "kurtaVest" | "saree" | "overalls" | "kurta" | "uniform" | "suit" | "deliveryVest" | "blazer";
export type Action = "idle" | "walk" | "talk" | "point" | "count" | "shock";

export type CharacterSpec = {
  name: string;
  role: string;
  skin: string;
  hair: Hair;
  hairColor: string;
  hat?: Hat;
  outfit: Outfit;
  top: string;
  accent: string;
  bottom: string;
  shoes: string;
  moustache?: boolean;
  beard?: boolean;
  glasses?: "round" | "square";
  bindi?: boolean;
  belly?: boolean;
  backpack?: string;
};
