import Link from "next/link";

export default function Home() {
  return (
    <section>
      <h2>Bem-vindo ao Portal de Viagens</h2>

      <p>
        Conheça destinos turísticos incríveis e veja informações detalhadas
        sobre cada lugar.
      </p>

      <Link href="/destinos">Ver destinos</Link>
    </section>
  );
}
