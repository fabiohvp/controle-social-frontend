"use client";
import EChart from "@/components/charts/EChart";
import { BarChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import type { EChartsCoreOption, EChartsType } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { useRouter } from "next/navigation";

export type RankingBarChartItem = {
  color: string;
  label: string;
  link?: string;
  /** Texto do tooltip; padrão: valor formatado. */
  tooltip?: string;
  value: number;
};

type Props = {
  /** Rótulo exibido à direita da barra. Padrão: número com 2 casas + `unit`. */
  formatLabel?: (value: number) => string;
  items: RankingBarChartItem[];
  labelWidth?: number;
  /** Máximo do eixo; `null` calcula pelo maior valor. */
  maxValue?: number | null;
  rowHeight?: number;
  unit?: string;
};

export default function RankingBarChart({
  formatLabel,
  items,
  labelWidth = 230,
  maxValue = 100,
  rowHeight = 22,
  unit = "%",
}: Props) {
  const { push } = useRouter();
  const formatar =
    formatLabel ?? ((value: number) => `${formatNumber(value)}${unit}`);
  const temNegativo = items.some((o) => o.value < 0);

  const options = {
    grid: { bottom: 5, left: labelWidth, right: 70, top: 5 },
    tooltip: {
      axisPointer: { type: "shadow" },
      formatter: (d: any) =>
        d.data?.dica ?? `${d.name}: <b>${formatar(d.value)}</b>`,
      trigger: "item",
    },
    xAxis: {
      max: maxValue ?? undefined,
      min: temNegativo ? undefined : 0,
      splitLine: { show: false },
      type: "value",
      show: false,
    },
    yAxis: {
      axisLabel: {
        overflow: "truncate",
        width: labelWidth - 10,
      },
      axisLine: { show: false },
      axisTick: { show: false },
      data: items.map((o) => o.label),
      inverse: true,
      type: "category",
    },
    series: [
      {
        barCategoryGap: "20%",
        data: items.map((o) => ({
          itemStyle: { color: o.color },
          link: o.link,
          name: o.label,
          dica: o.tooltip,
          value: o.value,
        })),
        label: {
          formatter: (d: any) => formatar(d.value),
          fontWeight: "bold",
          position: "right",
          show: true,
        },
        type: "bar",
      },
    ],
  } as EChartsCoreOption;

  function onInit(chart: EChartsType) {
    chart.on("click", (params: any) => {
      const link = params?.data?.link;
      if (link) {
        push(link);
      }
    });
  }

  return (
    <EChart
      components={[BarChart, CanvasRenderer, GridComponent, TooltipComponent]}
      onInit={onInit}
      options={options}
      style={{ height: `${items.length * rowHeight + 10}px` }}
    />
  );
}

function formatNumber(value: number) {
  return value.toLocaleString("pt-BR", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
}
