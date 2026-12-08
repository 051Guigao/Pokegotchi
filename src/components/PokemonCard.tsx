import { Image, StyleSheet, View } from 'react-native';
import { Card, Chip, Text } from 'react-native-paper';
import { Pokemon } from '../types/Pokemon';
import { cores } from '../styles/cores';
import { capitalizar, formatarNumero } from '../utils/funcoes';

interface Props {
  pokemon: Pokemon;
  onPress?: () => void;
}

export default function PokemonCard({ pokemon, onPress }: Props) {
  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.topo}>
        <Text style={styles.nome}>{capitalizar(pokemon.nome)}</Text>
        <Text style={styles.numero}>{formatarNumero(pokemon.id)}</Text>
      </View>

      <View style={styles.circulo}>
        <Image source={{ uri: pokemon.imagem }} style={styles.imagem} />
      </View>

      <View style={styles.tipos}>
        {pokemon.tipos.map((tipo) => (
          <Chip key={tipo} style={styles.chip} textStyle={styles.textoChip}>
            {capitalizar(tipo)}
          </Chip>
        ))}
      </View>

      <Text style={styles.info}>
        Altura: {pokemon.altura} m  |  Peso: {pokemon.peso} kg
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: cores.amarelo,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.azul,
  },
  numero: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.cinza,
  },
  circulo: {
    alignSelf: 'center',
    backgroundColor: cores.fundo,
    borderRadius: 90,
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  imagem: {
    width: 160,
    height: 160,
  },
  tipos: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  chip: {
    marginHorizontal: 4,
    backgroundColor: cores.azul,
  },
  textoChip: {
    color: cores.branco,
    fontWeight: 'bold',
  },
  info: {
    textAlign: 'center',
    color: cores.cinza,
  },
});
