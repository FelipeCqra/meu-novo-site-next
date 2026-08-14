"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { db } from "../../lib/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function Painel() {
  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState("");

  async function carregarDados() {
    const querySnapshot = await getDocs(collection(db, "meus-testes"));
    const listaTemporaria = [];

    querySnapshot.forEach((doc) => {
      listaTemporaria.push({ id: doc.id, ...doc.data() });
    });

    setItens(listaTemporaria);
  }

  async function salvarDado() {
    if (novoItem.trim() === "") return;

    await addDoc(collection(db, "meus-testes"), {
      texto: novoItem,
      data_criacao: new Date().toISOString(),
    });

    setNovoItem("");
    carregarDados();
  }

  useEffect(() => {
    carregarDados();
  }, []);

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Meu Painel com Firebase</h1>
      <Link
        href="/"
        style={{
          color: "blue",
          textDecoration: "underline",
          marginBottom: "20px",
          display: "block",
        }}
      >
        Voltar para o Início
      </Link>

      {/* Campo de texto ajustado para fundo claro */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={novoItem}
          onChange={(e) => setNovoItem(e.target.value)}
          placeholder="Digite algo para salvar..."
          style={{
            padding: "10px",
            marginRight: "10px",
            color: "#000",
            backgroundColor: "#fff",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <button
          onClick={salvarDado}
          style={{ padding: "10px 16px", cursor: "pointer" }}
        >
          Salvar no Banco
        </button>
      </div>

      {/* Lista com links dinâmicos */}
      <h2>Itens Salvos:</h2>
      <ul>
        {itens.length === 0 ? <p>Nenhum item salvo ainda.</p> : null}

        {itens.map((item) => (
          <li key={item.id} style={{ padding: "8px 0" }}>
            <Link
              href={`/painel/${item.id}`}
              style={{ color: "blue", textDecoration: "underline" }}
            >
              {item.texto}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
