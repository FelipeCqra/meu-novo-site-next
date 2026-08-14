"use client";

import Link from "next/link";
import { use } from "react";

export default function DetalhesItem({ params }) {
  // No Next.js moderno, os parâmetros da URL vêm através de params
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Detalhes do Item</h1>
      <p>Você está acessando a página do ID único:</p>
      <code
        style={{
          background: "#333",
          color: "#fff",
          padding: "5px 10px",
          borderRadius: "4px",
          display: "inline-block",
          margin: "10px 0",
        }}
      >
        {id}
      </code>

      <div style={{ marginTop: "20px" }}>
        <Link
          href="/painel"
          style={{ color: "blue", textDecoration: "underline" }}
        >
          Voltar para a lista do Painel
        </Link>
      </div>
    </main>
  );
}
