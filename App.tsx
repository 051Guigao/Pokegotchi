import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import SelecaoPage from './src/pages/SelecaoPage';
import JogoPage from './src/pages/JogoPage';
import { Pokemon } from './src/types/Pokemon';
import { tema } from './src/styles/cores';

export default function App() {
  const [escolhido, setEscolhido] = useState<Pokemon | null>(null);

  return (
    <PaperProvider theme={tema}>
      <StatusBar style="dark" />
      {escolhido === null ? (
        <SelecaoPage onEscolher={setEscolhido} />
      ) : (
        <JogoPage pokemonInicial={escolhido} />
      )}
    </PaperProvider>
  );
}
