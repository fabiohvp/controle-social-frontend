"use client";
import MapaEsChart, { SelectedRegion } from "@/components/charts/MapaEsChart";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { useCallback, useId, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import type { ConcessaoSumario, EsferasConcessao } from "./concessaoApi";

type Props = {
  ano: number;
  esferas: EsferasConcessao | null;
  sumario: ConcessaoSumario[];
};

const TODOS = "Todos os serviços";
const SEM_DADOS = "#F0F0F0";

/**
 * Mapa "Desestatização nos municípios": cada município com contrato recebe a
 * cor da sua microrregião (faixas de GetEsferasConcessao). O filtro por tipo de
 * serviço e situação (Geral/Ativos) é aplicado sobre o sumário das concessões.
 */
export default function MapaDesestatizacao({ ano, esferas, sumario }: Props) {
  const id = useId();
  const [servico, setServico] = useState(TODOS);
  const [situacao, setSituacao] = useState<"Geral" | "Ativos">("Geral");

  const servicos = useMemo(
    () =>
      [...new Set(sumario.flatMap((c) => c.subfuncoesGovernos ?? []))].sort(
        (a, b) => a.localeCompare(b, "pt-BR")
      ),
    [sumario]
  );

  const corMicrorregiao = useMemo(() => {
    const cores = new Map<string, string>();
    for (const faixa of esferas?.faixas ?? []) cores.set(faixa.rotulo, faixa.cor);
    return cores;
  }, [esferas]);

  const regions = useMemo<SelectedRegion[]>(() => {
    const contagem = new Map<string, { quantidade: number; micro?: string }>();
    for (const c of sumario) {
      if (servico !== TODOS && !(c.subfuncoesGovernos ?? []).includes(servico))
        continue;
      if (situacao === "Ativos" && c.situacao !== "Ativo") continue;
      (c.localizacao ?? []).forEach((municipio, i) => {
        const atual = contagem.get(municipio) ?? { quantidade: 0 };
        atual.quantidade++;
        atual.micro ??= c.microrregioes?.[i] ?? c.microrregioes?.[0];
        contagem.set(municipio, atual);
      });
    }
    return (esferas?.esferas ?? []).map((esfera) => {
      const dados = contagem.get(esfera.nome);
      const cor = dados
        ? (dados.micro && corMicrorregiao.get(dados.micro)) ||
          esfera.cor.slice(0, 7)
        : SEM_DADOS;
      return {
        name: esfera.nome,
        itemStyle: { color: cor },
        silent: false,
        tooltip: {
          formatter: `${esfera.nome}<br/>Quantidade: ${dados?.quantidade ?? 0}`,
        },
      };
    });
  }, [corMicrorregiao, esferas, servico, situacao, sumario]);

  const legends = useMemo(
    () =>
      (esferas?.faixas ?? []).map((faixa, value) => ({
        color: faixa.cor,
        name: faixa.rotulo,
        value,
      })),
    [esferas]
  );

  const getUrlMunicipio = useCallback(
    (nomeNormalizado: string) =>
      `/municipio/${ano}/${nomeNormalizado}/visao-geral`,
    [ano]
  );

  const botao = (valor: typeof situacao) => (
    <button
      type="button"
      className={twMerge(
        "px-2 py-0.5 text-xs border rounded",
        situacao === valor ? "bg-gray-600 text-white" : "bg-white"
      )}
      onClick={() => setSituacao(valor)}
    >
      {valor}
    </button>
  );

  return (
    <PanelWithTitle
      header="Desestatização nos municípios"
      legend={<label htmlFor={id}>Filtrar por tipo de serviço</label>}
      bodyProps={{ className: "flex-col gap-2" }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <select
          id={id}
          className="border rounded px-2 py-1 text-sm"
          value={servico}
          onChange={(e) => setServico(e.target.value)}
        >
          {[TODOS, ...servicos].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <span className="flex gap-1">
          {botao("Geral")}
          {botao("Ativos")}
        </span>
      </div>
      <div className="w-full" style={{ height: 440 }}>
        <MapaEsChart
          chartGeoOptions={{ tooltip: { show: true } }}
          getUrlMunicipio={getUrlMunicipio}
          selectedRegions={regions}
        />
      </div>
      <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs">
        {legends.map((legenda) => (
          <li key={legenda.name} className="flex items-center gap-1">
            <span
              className="inline-block size-3 rounded-sm"
              style={{ backgroundColor: legenda.color }}
            />
            {legenda.name}
          </li>
        ))}
      </ul>
    </PanelWithTitle>
  );
}
