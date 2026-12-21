export type HouseSymbol =
  | "lion"
  | "tree"
  | "eagle"
  | "sun";

export interface House {
  id: string;
  name: string;
  symbol: HouseSymbol;
  motto: string;
  description: string;
  color: string;
  background: string;
  values: string[];
}