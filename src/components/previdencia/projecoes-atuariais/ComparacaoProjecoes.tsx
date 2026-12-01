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

const OPCOES: { chave: keyof ComparacaoProjecoesDados; titulo: string }[] = [
  { chave: "receitaPrevidenciaria", titulo: "Receita Previdenciária" },
  { chave: "despesaPrevidenciaria", titulo: "Despesa Previdenciária" },
  { chave: "resultadoPrevidenciario", titulo: "Resultado Previdenciário" },
];

/** Comparação entre projeções com seletor Receita/Despesa/Resultado, como no site oficial */
export default function ComparacaoProjecoes({
  dados,
}: {
  dados: ComparacaoProjecoesDados | null;
}) {
  const id = useId();
  const [chave, setChave] = useState<keyof ComparacaoProjecoesDados>(
    "receitaPrevidenciaria"
  );
  const serie = dados?.[chave] ?? null;

  return (
    <PanelWithTitle
      header="Comparação entre projeções"
      button={
        <select
          aria-label="Tipo de projeção"
          className="border rounded px-1 text-sm"
          onChange={(e) =>
            setChave(e.target.value as keyof ComparacaoProjecoesDados)
          }
          value={chave}
        >
          {OPCOES.map((opcao) => (
            <option key={opcao.chave} value={opcao.chave}>
              {opcao.titulo}
            </option>
          ))}
        </select>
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
