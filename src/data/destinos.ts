export const destinos = [
  {
    id: "rio-de-janeiro",
    nome: "Rio de Janeiro",
    imagem: "/rio.png",
    descricao: "Cidade famosa pelas praias, Cristo Redentor e Pão de Açúcar.",
  },
  {
    id: "gramado",
    nome: "Gramado",
    imagem: "/gramado.png",
    descricao: "Destino turístico conhecido pelo clima europeu e gastronomia.",
  },
  {
    id: "salvador",
    nome: "Salvador",
    imagem: "/salvador.png",
    descricao: "Cidade histórica com cultura forte, praias e culinária baiana.",
  },
  {
    id: "foz-do-iguacu",
    nome: "Foz do Iguaçu",
    imagem: "/foz.png",
    descricao: "Destino conhecido pelas Cataratas do Iguaçu.",
  },
];

export type Destino = (typeof destinos)[number];

export function getDestinoById(id: string) {
  return destinos.find((destino) => destino.id === id);
}
