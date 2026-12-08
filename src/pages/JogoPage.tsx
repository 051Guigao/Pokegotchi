import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { ProgressBar, Snackbar, Text } from 'react-native-paper';
import ActionButton from '../components/ActionButton';
import PokemonCard from '../components/PokemonCard';
import StatBar from '../components/StatBar';
import { EVOLUCOES, INTERVALO_TEMPO, NIVEL_INICIAL, XP_POR_NIVEL } from '../data/pokemons';
import { buscarPokemon } from '../services/pokeApi';
import { Atributos, Pokemon } from '../types/Pokemon';
import { cores } from '../styles/cores';
import { estilos } from '../styles/estilos';
import { capitalizar, limitar, mensagemEstado } from '../utils/funcoes';

interface Props {
  pokemonInicial: Pokemon;
}

export default function JogoPage({ pokemonInicial }: Props) {
  const [pokemon, setPokemon] = useState<Pokemon>(pokemonInicial);

  const [nivel, setNivel] = useState(NIVEL_INICIAL);
  const [xp, setXp] = useState(0);

  const [atributos, setAtributos] = useState<Atributos>({
    fome: 20,
    felicidade: 80,
    energia: 80,
    higiene: 80,
  });

  const [aviso, setAviso] = useState('');

  useEffect(() => {
    const intervalo = setInterval(() => {
      setAtributos((anterior) => ({
        fome: limitar(anterior.fome + 2),
        felicidade: limitar(anterior.felicidade - 1),
        energia: limitar(anterior.energia - 1),
        higiene: limitar(anterior.higiene - 1),
      }));
    }, INTERVALO_TEMPO);

    return () => clearInterval(intervalo);
  }, []);

  useEffect(() => {
    const evolucao = EVOLUCOES[pokemon.nome];

    if (evolucao && nivel >= evolucao.nivel) {
      const nomeAntigo = pokemon.nome;
      const proximo = evolucao.proximo;

      const evoluir = async () => {
        const novoPokemon = await buscarPokemon(proximo);
        setPokemon(novoPokemon);
        setAviso(`${capitalizar(nomeAntigo)} evoluiu para ${capitalizar(novoPokemon.nome)}!`);
      };
      evoluir();
    }
  }, [nivel, pokemon]);

  function ganharXp(quantidade: number) {
    let novoXp = xp + quantidade;
    let novoNivel = nivel;

    while (novoXp >= XP_POR_NIVEL) {
      novoXp = novoXp - XP_POR_NIVEL;
      novoNivel = novoNivel + 1;
    }

    if (novoNivel > nivel) {
      setAviso(`${capitalizar(pokemon.nome)} subiu para o nível ${novoNivel}!`);
    }

    setXp(novoXp);
    setNivel(novoNivel);
  }

  function alimentar() {
    setAtributos({ ...atributos, fome: limitar(atributos.fome - 30) });
  }

  function brincar() {
    setAtributos({
      ...atributos,
      felicidade: limitar(atributos.felicidade + 20),
      energia: limitar(atributos.energia - 10),
      fome: limitar(atributos.fome + 10),
    });
    ganharXp(10);
  }

  function dormir() {
    setAtributos({ ...atributos, energia: limitar(atributos.energia + 40) });
  }

  function limpar() {
    setAtributos({ ...atributos, higiene: limitar(atributos.higiene + 40) });
  }

  function treinar() {
    if (atributos.energia < 20) {
      setAviso('Estou cansado demais para treinar!');
      return;
    }
    setAtributos({
      ...atributos,
      energia: limitar(atributos.energia - 20),
      fome: limitar(atributos.fome + 15),
    });
    ganharXp(50);
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={estilos.container}>
        <View style={estilos.cabecalho}>
          <Text style={estilos.titulo}>Pokégotchi</Text>
          <Text style={estilos.subtitulo}>Cuide bem do seu Pokémon!</Text>
        </View>

        <PokemonCard pokemon={pokemon} />

        <View style={estilos.card}>
          <Text style={estilos.mensagem}>"{mensagemEstado(atributos)}"</Text>
        </View>

        <View style={estilos.card}>
          <Text style={estilos.tituloCard}>Nível {nivel}</Text>
          <Text style={{ marginBottom: 4 }}>
            Experiência: {xp}/{XP_POR_NIVEL}
          </Text>
          <ProgressBar
            progress={xp / XP_POR_NIVEL}
            color={cores.amarelo}
            style={{ height: 12, borderRadius: 6, backgroundColor: '#DDDDDD' }}
          />
        </View>

        <View style={estilos.card}>
          <Text style={estilos.tituloCard}>Atributos</Text>
          <StatBar nome="Fome" valor={atributos.fome} cor={cores.vermelho} />
          <StatBar nome="Felicidade" valor={atributos.felicidade} cor={cores.amarelo} />
          <StatBar nome="Energia" valor={atributos.energia} cor={cores.azul} />
          <StatBar nome="Higiene" valor={atributos.higiene} cor={cores.verde} />
        </View>

        <View style={estilos.card}>
          <Text style={estilos.tituloCard}>Ações</Text>
          <View style={estilos.linhaBotoes}>
            <ActionButton titulo="Alimentar" icone="food-apple" cor={cores.vermelho} onPress={alimentar} />
            <ActionButton titulo="Brincar" icone="baseball" cor={cores.amarelo} onPress={brincar} />
            <ActionButton titulo="Dormir" icone="sleep" cor={cores.azul} onPress={dormir} />
            <ActionButton titulo="Limpar" icone="shower" cor={cores.verde} onPress={limpar} />
            <ActionButton titulo="Treinar" icone="arm-flex" cor={cores.roxo} onPress={treinar} />
          </View>
        </View>
      </ScrollView>

      <Snackbar visible={aviso !== ''} onDismiss={() => setAviso('')} duration={3000}>
        {aviso}
      </Snackbar>
    </View>
  );
}
