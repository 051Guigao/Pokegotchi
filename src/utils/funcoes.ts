import { Atributos } from '../types/Pokemon';

export function limitar(valor: number): number {
  return Math.max(0, Math.min(100, valor));
}

export function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function formatarNumero(id: number): string {
  return '#' + String(id).padStart(3, '0');
}

export function mensagemEstado(atributos: Atributos): string {
  if (atributos.fome >= 70) return 'Estou com fome!';
  if (atributos.energia <= 30) return 'Estou cansado.';
  if (atributos.higiene <= 30) return 'Preciso de um banho.';
  if (atributos.felicidade <= 30) return 'Estou triste.';
  return 'Estou ótimo!';
}
