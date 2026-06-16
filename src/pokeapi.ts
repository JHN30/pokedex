import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(cacheInterval = 60 * 60 * 1000) {
    this.#cache = new Cache(cacheInterval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
    return this.#fetch<ShallowLocations>(url);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    return this.#fetch<Location>(url);
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    return this.#fetch<Pokemon>(url);
  }

  async #fetch<T>(url: string): Promise<T> {
    const cached = this.#cache.get<T>(url);

    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`failed to fetch ${url}: ${response.status}`);
    }

    const data = (await response.json()) as T;
    this.#cache.add(url, data);
    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: unknown[];
  location: NamedAPIResource;
  names: unknown[];
  pokemon_encounters: PokemonEncounter[];
};

export type NamedAPIResource = {
  name: string;
  url: string;
};

export type PokemonEncounter = {
  pokemon: NamedAPIResource;
  version_details: unknown[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: PokemonStat[];
  types: PokemonType[];
};

export type PokemonStat = {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
};

export type PokemonType = {
  slot: number;
  type: NamedAPIResource;
};
