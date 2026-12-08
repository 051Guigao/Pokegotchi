import { MD3LightTheme } from 'react-native-paper';

export const cores = {
  vermelho: '#E3350D',
  amarelo: '#FFCB05',
  azul: '#3B4CCA',
  azulEscuro: '#2A3A9E',
  verde: '#4CAF50',
  roxo: '#9C27B0',
  fundo: '#F2F2F2',
  branco: '#FFFFFF',
  texto: '#222222',
  cinza: '#777777',
};

export const tema = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: cores.vermelho,
    secondary: cores.azul,
    background: cores.fundo,
  },
};
