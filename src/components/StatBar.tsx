import { StyleSheet, View } from 'react-native';
import { ProgressBar, Text } from 'react-native-paper';
import { cores } from '../styles/cores';

interface Props {
  nome: string;
  valor: number;
  cor: string;
}

export default function StatBar({ nome, valor, cor }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.linha}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.valor}>{valor}/100</Text>
      </View>
      <ProgressBar progress={valor / 100} color={cor} style={styles.barra} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  nome: {
    fontWeight: 'bold',
    color: cores.texto,
  },
  valor: {
    color: cores.cinza,
  },
  barra: {
    height: 12,
    borderRadius: 6,
    backgroundColor: '#DDDDDD',
  },
});
