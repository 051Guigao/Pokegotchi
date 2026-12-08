import { Pokemon } from '../types/Pokemon';

const URL_BASE = 'https://pokeapi.co/api/v2/pokemon/';

export async function buscarPokemon(nome: string): Promise<Pokemon> {
  const resposta = await fetch(URL_BASE + nome);
  const dados = await resposta.json();

  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other['official-artwork'].front_default,
    tipos: dados.types.map((t: any) => t.type.name),
    altura: dados.height / 10,
    peso: dados.weight / 10,
  };
}
