export interface Pokemon {
  id: number;
  nome: string;
  imagem: string;
  tipos: string[];
  altura: number;
  peso: number;
}

export interface Atributos {
  fome: number;
  felicidade: number;
  energia: number;
  higiene: number;
}
