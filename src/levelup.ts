import { Sprite as OrbSprite } from "@waldrumpus/orb";

export interface Upgrade {
  name: string;
  sprite: OrbSprite;
  maxRank: number;
}
