"use client";
import { useCorrecaoIpca } from "@/components/buttons/ipca/useCorrecaoIpca";
import { COLOR } from "@/theme/colors";
import { FormatoValor, MultiSerie } from "@/types/Serie";
import { BarChart, LineChart } from "echarts/charts";
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from "echarts/components";
import type { EChartsCoreOption } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { CSSProperties } from "react";
import EChart from "./EChart";
import { getFormatadorAbreviado, getFormatadorValor } from "./chartFormatters";
import NoDataChart from "./NoDataChart";

type Props = {
  /** resposta "multiseries" da API ({ labels, series: [{ name, values }] }) */
  dados: MultiSerie | null;
  /** tipo de cada série (índice de `labels`); default: todas "bar" */
  tipos?: ("line" | "bar")[];
  /** configuração de tipo e habilitação na legenda */
  seriesConfig?: { tipo?: "line" | "bar"; habilitada?: boolean }[];
  cores?: string[];
  /** barras com valor negativo em vermelho-claro (`#F28B82`), como no site oficial */
  negativoVermelho?: boolean;
  formato?: FormatoValor;
  /**
   * Correção do IPCA: "categoria" usa `series[i].name` como ano (evolução
   * anual); um número usa esse ano para todos os pontos (evolução mensal);
   * false desliga. Default: "categoria" para moeda.
   */
  corrigirIpca?: "categoria" | number | false;
  style?: CSSProperties;
};

const COMPONENTS = [
  BarChart,
  LineChart,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  CanvasRenderer,
];

const CORES_PADRAO = COLOR.padraoRange;

export default function MultiSeriesChart({
  dados,
  tipos,
  seriesConfig,
  cores = CORES_PADRAO,
  negativoVermelho,
  formato = "moeda",
  corrigirIpca = formato === "moeda" ? "categoria" : false,
  style,
}: Props) {
  const corrigir = useCorrecaoIpca();

  if (!dados?.series?.length) return <NoDataChart style={style} />;

  const formatarValor = getFormatadorValor(formato);
  const formatarAbreviado = getFormatadorAbreviado(formato);
  const getAno = (categoria: string) =>
    corrigirIpca === "categoria" ? Number(categoria) : Number(corrigirIpca);

  const legendSelected = seriesConfig
    ? Object.fromEntries(
        dados.labels.map((label, indice) => [
          label,
          seriesConfig[indice]?.habilitada !== false,
        ])
      )
    : undefined;

  const options: EChartsCoreOption = {
    color: cores,
    grid: { bottom: 30, left: 60, right: 20, top: 40 },
    legend: {
      top: 0,
      ...(legendSelected ? { selected: legendSelected } : {}),
    },
    tooltip: {
      confine: true,
      trigger: "axis",
      valueFormatter: (valor: number) => formatarValor(valor),
    },
    xAxis: { type: "category", data: dados.series.map((serie) => serie.name) },
    yAxis: {
      type: "value",
      axisLabel: { formatter: (valor: number) => formatarAbreviado(valor) },
    },
    series: dados.labels.map((label, indice) => ({
      name: label,
      type: tipos?.[indice] ?? seriesConfig?.[indice]?.tipo ?? "bar",
      data: dados.series.map((serie) => {
        const valor = serie.values[indice];
        if (valor === null || valor === undefined) return null;
        const ano = getAno(serie.name);
        const ajustado =
          corrigirIpca !== false && !Number.isNaN(ano)
            ? corrigir(valor, ano)
            : valor;
        return negativoVermelho && ajustado < 0
          ? {
              value: ajustado,
              itemStyle: { color: COLOR["chart-barra-negativa"] },
            }
          : ajustado;
      }),
    })),
  };

  return (
    <EChart
      components={COMPONENTS}
      options={options}
      style={{ height: "280px", ...style }}
    />
  );
}
