import { StyleSheet } from 'react-native';
import { cores } from './cores';

export const estilos = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: cores.fundo,
    padding: 16,
    paddingTop: 50,
  },
  cabecalho: {
    backgroundColor: cores.vermelho,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderBottomWidth: 6,
    borderBottomColor: cores.texto,
  },
  titulo: {
    color: cores.amarelo,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: cores.azul,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  subtitulo: {
    color: cores.branco,
    fontSize: 15,
    textAlign: 'center',
    marginTop: 4,
  },
  card: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: cores.azul,
  },
  tituloCard: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.azul,
    marginBottom: 8,
  },
  mensagem: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: cores.texto,
  },
  linhaBotoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: cores.fundo,
  },
});
