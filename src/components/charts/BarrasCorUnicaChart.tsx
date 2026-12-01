"use client";
import EChart from "@/components/charts/EChart";
import NoDataChart from "@/components/charts/NoDataChart";
import { formatCurrency, formatInt, formatMoneyKMB } from "@/formatters/number";
import { BarChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
type ItemNomeValor = { nome: string; valor: number };

type Props = {
  items: ItemNomeValor[];
  /** cor única das barras (legado: #8AA2AD; fim de vigência: #607D8B) */
  cor?: string;
  formato?: "moeda" | "numero";
  /** barras verticais (eixo X com categorias), como "Fim de vigência" */
  vertical?: boolean;
  height?: number;
};

const COMPONENTS = [TooltipComponent, GridComponent, BarChart, CanvasRenderer];

/** Barras de cor única do painel de Desestatizações (FusionCharts bar2d no legado). */
export default function BarrasCorUnicaChart({
  items,
  cor = "#8AA2AD",
  formato = "numero",
  vertical = false,
  height,
}: Props) {
  if (!items.length) return <NoDataChart />;

  const formatar = (v: number) =>
    formato === "moeda" ? formatCurrency(v) : formatInt(v);
  const abreviar = (v: number) =>
    formato === "moeda" ? formatMoneyKMB(v) : formatInt(v);

  // horizontal: eixo Y de baixo para cima, inverte para o maior ficar no topo
  const ordered = vertical ? items : [...items].reverse();
  const categorias = {
    axisTick: { show: false },
    data: ordered.map((item) => item.nome),
    type: "category",
    ...(vertical
      ? {}
      : {
          axisLabel: {
            width: 180,
            overflow: "truncate",
          },
        }),
  };
  const valores = { show: vertical, type: "value", axisLabel: { formatter: abreviar } };

  return (
    <EChart
      components={COMPONENTS}
      options={{
        grid: { bottom: 8, containLabel: true, left: 8, right: 48, top: 16 },
        series: [
          {
            data: ordered.map((item) => ({
              itemStyle: { color: cor },
              value: item.valor,
            })),
            label: {
              formatter: (p: { value: number }) => abreviar(p.value),
              position: vertical ? "top" : "right",
              show: true,
            },
            type: "bar",
          },
        ],
        tooltip: {
          formatter: (p: { name: string; value: number }) =>
            `${p.name}<br/><b>${formatar(p.value)}</b>`,
          trigger: "item",
        },
        xAxis: vertical ? categorias : valores,
        yAxis: vertical ? valores : categorias,
      }}
      style={{
        height: `${height ?? (vertical ? 300 : Math.max(220, ordered.length * 30 + 30))}px`,
      }}
    />
  );
}
