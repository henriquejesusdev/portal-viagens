import Link from "next/link";
import styles from "./CardDestino.module.css";

type CardDestinoProps = {
  id: string;
  nome: string;
  imagem: string;
};

export default function CardDestino({ id, nome, imagem }: CardDestinoProps) {
  return (
    <Link href={`/destinos/${id}`} className={styles.card}>
      <img src={imagem} alt={nome} />
      <h3>{nome}</h3>
    </Link>
  );
}
