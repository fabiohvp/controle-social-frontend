"use client";
import EChart from "@/components/charts/EChart";
import NoDataChart from "@/components/charts/NoDataChart";
import { SerieItem } from "@/types/Serie";
import { BarChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import { getCorNota } from "./NotaCirculo";

const COMPONENTS = [TooltipComponent, GridComponent, BarChart, CanvasRenderer];

/**
 * Barras verticais com a nota (A-D) de cada período: altura pelo valor numérico
 * da API e rótulo/cor pela letra em `displayValue`, como nos gráficos do legado.
 */
export default function NotasBarChart({ dados }: { dados: SerieItem[] }) {
  if (!dados.length) return <NoDataChart />;

  return (
    <EChart
      components={COMPONENTS}
      options={{
        grid: { bottom: 8, containLabel: true, left: 8, right: 8, top: 24 },
        series: [
          {
            data: dados.map((item) => ({
              name: item.nome,
              value: item.valor,
              itemStyle: { color: getCorNota(item.displayValue) },
              label: { formatter: item.displayValue ?? "-" },
            })),
            label: { position: "top", show: true, fontWeight: "bold" },
            type: "bar",
          },
        ],
        tooltip: {
          formatter: (p: { name: string; dataIndex: number }) =>
            `${p.name}<br/><b>${dados[p.dataIndex]?.displayValue ?? "-"}</b>`,
          trigger: "item",
        },
        xAxis: { axisTick: { show: false }, data: dados.map((d) => d.nome), type: "category" },
        yAxis: { show: false, type: "value" },
      }}
      style={{ height: "220px" }}
    />
  );
}
