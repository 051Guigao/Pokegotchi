import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { ActivityIndicator, Text } from 'react-native-paper';
import PokemonCard from '../components/PokemonCard';
import { INICIAIS } from '../data/pokemons';
import { buscarPokemon } from '../services/pokeApi';
import { Pokemon } from '../types/Pokemon';
import { cores } from '../styles/cores';
import { estilos } from '../styles/estilos';

interface Props {
  onEscolher: (pokemon: Pokemon) => void;
}

export default function SelecaoPage({ onEscolher }: Props) {
  const [iniciais, setIniciais] = useState<Pokemon[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      const lista = await Promise.all(INICIAIS.map((nome) => buscarPokemon(nome)));
      setIniciais(lista);
      setCarregando(false);
    }
    carregar();
  }, []);

  if (carregando) {
    return (
      <View style={estilos.carregando}>
        <ActivityIndicator size="large" color={cores.vermelho} />
        <Text>Carregando Pokémon...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Pokégotchi</Text>
        <Text style={estilos.subtitulo}>Escolha o seu Pokémon inicial!</Text>
      </View>

      {iniciais.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} onPress={() => onEscolher(pokemon)} />
      ))}
    </ScrollView>
  );
}
