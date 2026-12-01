"use client";
import EChart from "@/components/charts/EChart";
import NoDataChart from "@/components/charts/NoDataChart";
import { formatFloat } from "@/formatters/number";
import { TreemapChart as TreemapSeries } from "echarts/charts";
import { TooltipComponent } from "echarts/components";
import type { EChartsCoreOption } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";

/** Nó da resposta de `GetTreemap*` da API (aninhado em `data`) */
export type TreemapNo = {
  codigo: string;
  label: string;
  value: number;
  data?: TreemapNo[];
};

const COMPONENTS = [TreemapSeries, TooltipComponent, CanvasRenderer];

/** Cinzas do treemap do site oficial: faixa "Visão geral" e retângulos */
const COR_RAIZ = "#3d4b57";
const COR_NO = "#636e79";
const RAIZ = "Visão geral";

/** "RECEITAS CORRENTES" => "Receitas Correntes" (o site oficial usa toTitleCase) */
function toTitleCase(texto: string) {
  return texto.toLowerCase().replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
}

function getNos(nos: TreemapNo[]): { name: string; value: number; children?: object[] }[] {
  return nos
    .filter((no) => no.value > 0)
    .map((no) => ({
      name: toTitleCase(no.label ?? ""),
      value: no.value,
      children: no.data?.length ? getNos(no.data) : undefined,
    }));
}

/** Treemap com detalhamento por clique (ex.: categoria > grupo > modalidade > elemento) */
export default function TreemapChart({ dados }: { dados: TreemapNo[] | null }) {
  if (!dados?.length) return <NoDataChart style={{ minHeight: 550 }} />;

  const nos = getNos(dados);
  const options: EChartsCoreOption = {
    tooltip: {
      confine: true,
      formatter: ({
        name,
        value,
        treePathInfo,
      }: {
        name: string;
        value: number;
        treePathInfo: { name: string }[];
      }) =>
        `${treePathInfo
          .slice(1)
          .map((p) => p.name)
          .filter((n) => n !== RAIZ)
          .join(" > ") || name}<br/><b>R$ ${formatFloat(value)}</b>`,
    },
    series: [
      {
        type: "treemap",
        data: [{ name: RAIZ, value: nos.reduce((s, n) => s + n.value, 0), children: nos }],
        roam: false,
        nodeClick: "zoomToNode",
        leafDepth: 1,
        width: "100%",
        height: "88%",
        breadcrumb: { show: true, bottom: 0 },
        label: { show: true, formatter: "{b}", overflow: "truncate", color: "#fff" },
        upperLabel: { show: true, height: 22, color: "#fff" },
        itemStyle: { borderColor: "#fff", borderWidth: 1, gapWidth: 1, color: COR_NO },
        levels: [
          { itemStyle: { borderWidth: 0, gapWidth: 2, color: COR_RAIZ } },
          { itemStyle: { color: COR_NO, borderColor: "#fff", borderWidth: 1 } },
          { itemStyle: { color: COR_NO } },
        ],
      },
    ],
  };

  return (
    <EChart
      components={COMPONENTS}
      options={options}
      style={{ height: "550px" }}
    />
  );
}
