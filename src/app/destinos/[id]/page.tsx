import { destinos } from "@/data/destinos";
import Link from "next/link";

type Props = {
  params: {
    id: string;
  };
};

export default function DetalheDestinoPage({ params }: Props) {
  const destino = destinos.find((item) => item.id === params.id);

  if (!destino) {
    return <h2>Destino não encontrado</h2>;
  }

  return (
    <section>
      <h2>{destino.nome}</h2>

      <img
        src={destino.imagem}
        alt={destino.nome}
        style={{
          width: "100%",
          maxWidth: "700px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      />

      <p style={{ marginTop: "20px", fontSize: "18px" }}>
        {destino.descricao}
      </p>

      <Link href="/destinos">Voltar para destinos</Link>
    </section>
  );
}
