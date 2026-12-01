"use client";

import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import LegendaTooltip from "@/components/tooltip/LegendaTooltip";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { MultiSerie } from "@/types/Serie";
import { useId, useState } from "react";

export type ComparacaoProjecoesDados = {
  receitaPrevidenciaria: MultiSerie;
  despesaPrevidenciaria: MultiSerie;
  resultadoPrevidenciario: MultiSerie;
};

type Opcao = { chave: keyof ComparacaoProjecoesDados; titulo: string };

const OPCOES_ESTADO: Opcao[] = [
  { chave: "receitaPrevidenciaria", titulo: "Receita Previdenciária" },
  { chave: "despesaPrevidenciaria", titulo: "Despesa Previdenciária" },
  { chave: "resultadoPrevidenciario", titulo: "Resultado Previdenciário" },
];

/** rótulos do município no site oficial */
const OPCOES_MUNICIPIO: Opcao[] = [
  { chave: "receitaPrevidenciaria", titulo: "Receita Projetada" },
  { chave: "despesaPrevidenciaria", titulo: "Despesa Projetada" },
  { chave: "resultadoPrevidenciario", titulo: "Resultado da Projeção" },
];

/** Comparação entre projeções com seletor Receita/Despesa/Resultado, como no site oficial */
export default function ComparacaoProjecoes({
  dados,
  municipio = false,
}: {
  dados: ComparacaoProjecoesDados | null;
  municipio?: boolean;
}) {
  const opcoes = municipio ? OPCOES_MUNICIPIO : OPCOES_ESTADO;
  const id = useId();
  const [chave, setChave] = useState<keyof ComparacaoProjecoesDados>(
    "receitaPrevidenciaria"
  );
  const serie = dados?.[chave] ?? null;

  return (
    <PanelWithTitle
      header="Comparação entre projeções"
      button={
        <div role="group" aria-label="Tipo de projeção" className="flex flex-wrap gap-1 text-sm">
          {opcoes.map((opcao) => (
            <button
              key={opcao.chave}
              type="button"
              aria-pressed={chave === opcao.chave}
              className={`rounded border px-2 ${chave === opcao.chave ? "bg-gray-200 font-semibold" : ""}`}
              onClick={() => setChave(opcao.chave)}
            >
              {opcao.titulo}
            </button>
          ))}
        </div>
      }
      legend={
        <LegendaTooltip id={`descricao-${id}`}>
          <div className="max-w-xs">
            Gráfico que permite comparação entre a projeção enviada no ano
            escolhido e as quatro projeções anteriores. Cada uma delas faz uma
            projeção para os 75 anos seguintes.
          </div>
        </LegendaTooltip>
      }
    >
      <div className="w-full">
        <MultiSeriesChart
          dados={serie}
          tipos={(serie?.labels ?? []).map(() => "line" as const)}
          corrigirIpca={false}
        />
      </div>
    </PanelWithTitle>
  );
}
