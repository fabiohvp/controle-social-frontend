"use client";

import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { MultiSerie } from "@/types/Serie";
import { useState } from "react";
import GaugeSituacao, { FAIXAS_TEMPO_FALTANTE } from "./GaugeSituacao";

export type EstatisticaItem = {
  quantidade?: MultiSerie;
  remuneracao?: MultiSerie;
  idadeMedia?: MultiSerie;
  idadeMediaProjetada?: MultiSerie;
};

/** Anos que faltam para a aposentadoria por tipo de servidor (Comum, Professor) */
export type TempoFaltante = { descricao: string; valor: number };

type Props = {
  labels: [string, string, string];
  servidores?: EstatisticaItem;
  aposentados?: EstatisticaItem;
  pensionistas?: EstatisticaItem;
  /** até 2019 (avaliação atuarial): idade projetada e tempo faltante na aba de servidores */
  exibirProjecaoAposentadoria?: boolean;
  tempoFaltante?: TempoFaltante[];
};

const CORES_GENERO = ["#8AA2AD", "#9D8AAC"];

function toTitleCase(texto: string) {
  return texto.toLowerCase().replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
}

export default function SeguradosTabs({
  labels,
  servidores,
  aposentados,
  pensionistas,
  exibirProjecaoAposentadoria,
  tempoFaltante = [],
}: Props) {
  const [tabIndex, setTabIndex] = useState(0);

  const selecionado = [servidores, aposentados, pensionistas][tabIndex];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex border-b border-gray-200">
        {labels.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setTabIndex(idx)}
            className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              tabIndex === idx
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <PanelWithDescription
          titulo="Quantidade"
          descricao="A classificação entre tipos de aposentadoria está baseada na contagem de tempo de contribuição. Professores possuem contagem diferenciada para aposentadoria. Na categoria Especial foram incluídos os Magistrados, Membros de Ministério Público e Membros do Tribunal de Contas."
        >
          <MultiSeriesChart
            dados={selecionado?.quantidade ?? null}
            cores={CORES_GENERO}
            formato="numero"
            corrigirIpca={false}
          />
        </PanelWithDescription>

        <PanelWithDescription
          titulo="Remuneração média"
          descricao="A média considera a soma da remuneração bruta dividida pela quantidade de servidores. O resultado não tem a finalidade de comparação entre os sexos, mas demonstrar a média da remuneração bruta de um grupo."
        >
          <MultiSeriesChart
            dados={selecionado?.remuneracao ?? null}
            cores={CORES_GENERO}
            formato="moeda"
            corrigirIpca="categoria"
          />
        </PanelWithDescription>

        <PanelWithDescription
          titulo="Idade média"
          descricao="Demonstra a idade média do grupo de servidores selecionados por sexo."
        >
          <MultiSeriesChart
            dados={selecionado?.idadeMedia ?? null}
            cores={CORES_GENERO}
            formato="numero"
            corrigirIpca={false}
          />
        </PanelWithDescription>

        {tabIndex === 0 && exibirProjecaoAposentadoria && (
          <>
            <PanelWithDescription titulo="Idade média projetada para aposentadoria">
              <MultiSeriesChart
                dados={servidores?.idadeMediaProjetada ?? null}
                cores={CORES_GENERO}
                formato="numero"
                corrigirIpca={false}
              />
            </PanelWithDescription>
            <PanelWithDescription
              className="md:col-span-2"
              titulo="Tempo médio faltante para aposentadoria"
            >
              {tempoFaltante.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {tempoFaltante.map((item) => (
                    <GaugeSituacao
                      key={item.descricao}
                      faixas={FAIXAS_TEMPO_FALTANTE}
                      legenda={false}
                      rodape="Tempo em anos"
                      titulo={toTitleCase(item.descricao)}
                      valor={item.valor}
                    />
                  ))}
                </div>
              ) : (
                <span className="center min-h-[120px] text-gray-light text-sm">
                  Informação indisponível
                </span>
              )}
              {tempoFaltante.length > 0 && (
                <ul className="mt-2 flex flex-wrap justify-center gap-x-3 text-sm text-gray-dark">
                  {FAIXAS_TEMPO_FALTANTE.map((faixa) => (
                    <li key={faixa.nome} className="flex items-center gap-1">
                      <span
                        aria-hidden
                        className="inline-block h-3 w-3 rounded-sm"
                        style={{ backgroundColor: faixa.cor }}
                      />
                      {faixa.nome}
                    </li>
                  ))}
                </ul>
              )}
            </PanelWithDescription>
          </>
        )}
      </div>
    </div>
  );
}
