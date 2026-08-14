import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Minha Nova Página Inicial</h1>
      <p>Bem-vindo ao novo sistema.</p>

      {/* O componente Link substitui a tag <a> no Next.js */}
      <Link
        href="/painel"
        style={{ color: "blue", textDecoration: "underline" }}
      >
        Ir para o Painel
      </Link>
    </main>
  );
}
