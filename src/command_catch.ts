import type { State } from "./state.js";

const catchThreshold = 40;

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const pokemonName = args[0];

  if (!pokemonName) {
    console.log("you must provide a pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
  const roll = Math.random() * pokemon.base_experience;

  if (roll > catchThreshold) {
    console.log(`${pokemon.name} escaped!`);
    return;
  }

  state.pokedex[pokemon.name] = pokemon;
  console.log(`${pokemon.name} was caught!`);
  console.log("You may now inspect it with the inspect command.");
}
