"use client";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import BarrasHorizontais from "@/components/charts/BarrasCorUnicaChart";
import type { ValorQuantidade } from "./concessaoApi";

type Props = {
  titulo: string;
  dados: ValorQuantidade | null;
  /** quantos itens exibir (legado: top 10) */
  limite?: number;
};

/** Painel com alternância "Valor | Quantidade" (botões no cabeçalho, como no legado). */
export default function PainelValorQuantidade({
  titulo,
  dados,
  limite = 10,
}: Props) {
  const [tipo, setTipo] = useState<"valor" | "quantidade">("valor");
  const items = (dados?.[tipo] ?? []).slice(0, limite);

  const botao = (valor: typeof tipo, rotulo: string) => (
    <button
      type="button"
      className={twMerge(
        "px-2 py-0.5 text-xs border rounded",
        tipo === valor ? "bg-gray-600 text-white" : "bg-white"
      )}
      onClick={() => setTipo(valor)}
    >
      {rotulo}
    </button>
  );

  return (
    <PanelWithTitle
      header={titulo}
      legend={
        <span className="flex gap-1">
          {botao("valor", "Valor")}
          {botao("quantidade", "Quantidade")}
        </span>
      }
    >
      <BarrasHorizontais
        items={items}
        formato={tipo === "valor" ? "moeda" : "numero"}
      />
    </PanelWithTitle>
  );
}
