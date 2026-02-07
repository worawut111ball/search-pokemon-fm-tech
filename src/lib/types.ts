// Pokemon GraphQL Types
// Based on: https://graphql-pokemon2.vercel.app

export interface PokemonDimension {
  minimum: string;
  maximum: string;
}

export interface PokemonAttack {
  name: string;
  type: string;
  damage: number;
}

export interface PokemonAttacks {
  fast: PokemonAttack[];
  special: PokemonAttack[];
}

export interface PokemonEvolutionRequirement {
  amount: number;
  name: string;
}

export interface Pokemon {
  id: string;
  number: string;
  name: string;
  weight: PokemonDimension;
  height: PokemonDimension;
  classification: string;
  types: string[];
  resistant: string[];
  weaknesses: string[];
  fleeRate: number;
  maxCP: number;
  maxHP: number;
  image: string;
  attacks: PokemonAttacks;
  evolutions: Pokemon[] | null;
  evolutionRequirements: PokemonEvolutionRequirement | null;
}

export interface PokemonQueryResult {
  pokemon: Pokemon | null;
}

export interface PokemonsQueryResult {
  pokemons: Pokemon[];
}
