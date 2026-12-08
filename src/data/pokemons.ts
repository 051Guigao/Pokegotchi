export const INICIAIS = ['froakie', 'gastly', 'dratini'];

export const EVOLUCOES: Record<string, { nivel: number; proximo: string }> = {
  froakie: { nivel: 16, proximo: 'frogadier' },
  frogadier: { nivel: 36, proximo: 'greninja' },
  gastly: { nivel: 25, proximo: 'haunter' },
  haunter: { nivel: 38, proximo: 'gengar' },
  dratini: { nivel: 30, proximo: 'dragonair' },
  dragonair: { nivel: 55, proximo: 'dragonite' },
};

export const NIVEL_INICIAL = 5;
export const XP_POR_NIVEL = 100;
export const INTERVALO_TEMPO = 3000;
