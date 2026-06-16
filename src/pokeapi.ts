export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`failed to fetch locations: ${response.status}`);
    }

    return response.json() as Promise<ShallowLocations>;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const response = await fetch(
      `${PokeAPI.baseURL}/location-area/${locationName}`,
    );

    if (!response.ok) {
      throw new Error(`failed to fetch location: ${response.status}`);
    }

    return response.json() as Promise<Location>;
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
  pokemon_encounters: unknown[];
};

export type NamedAPIResource = {
  name: string;
  url: string;
};
