import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import SingleSeriesChart from "@/components/charts/SingleSeriesChart";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { formatCurrency, formatInt, formatMoneyKMB } from "@/formatters/number";
import { MultiSerie, SerieItem } from "@/types/Serie";
import { ReactNode } from "react";
import { FolhaDePagamentoFiltros, getFolhaDePagamento } from "../../folhaDePagamentoApi";
import { acumularMultiSerie, acumularSerie } from "../acumular";
import FolhaBarChart from "../visao-geral/FolhaBarChart";
import FolhaDonutChart, { FolhaChartItem } from "../visao-geral/FolhaDonutChart";

type Props = { filtros: FolhaDePagamentoFiltros };

const CORES_DONUT = ["#2a333b", "#3d4c57", "#607d8b", "#8aa2ad", "#c5d7e0", "#F4B351"];
const CORES_HOMEM_MULHER = ["#9D8AAC", "#8AA2AD"];

export async function OcupacoesPorVinculoWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<FolhaChartItem[]>("GetQuantidadePorTipoVinculo", filtros);
  return (
    <PanelWithTitle header="Ocupações por vínculo">
      {data?.length ? (
        <FolhaDonutChart items={data} tipo="inteiro" colors={CORES_DONUT} />
      ) : (
        <div className="m-auto opacity-60 p-8 text-center">Sem dados para o filtro</div>
      )}
    </PanelWithTitle>
  );
}

export async function OcupacoesPorCargoWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<FolhaChartItem[]>("GetQuantidadePorCargo", filtros);
  return (
    <PanelWithTitle header="Ocupações por cargo">
      {data?.length ? (
        <FolhaDonutChart items={data} tipo="inteiro" colors={CORES_DONUT} />
      ) : (
        <div className="m-auto opacity-60 p-8 text-center">Sem dados para o filtro</div>
      )}
    </PanelWithTitle>
  );
}

export async function PagamentosPorVinculoWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<FolhaChartItem[]>("GetPagamentosPorTipoVinculo", filtros);
  return (
    <PanelWithTitle header="Pagamentos por vínculo">
      {data?.length ? (
        <FolhaDonutChart items={data} tipo="moeda" colors={CORES_DONUT} />
      ) : (
        <div className="m-auto opacity-60 p-8 text-center">Sem dados para o filtro</div>
      )}
    </PanelWithTitle>
  );
}

export async function PagamentosPorCargoWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<FolhaChartItem[]>("GetPagamentosPorTipoCargo", filtros);
  return (
    <PanelWithTitle header="Pagamentos por cargo">
      {data?.length ? (
        <FolhaDonutChart items={data} tipo="moeda" colors={CORES_DONUT} />
      ) : (
        <div className="m-auto opacity-60 p-8 text-center">Sem dados para o filtro</div>
      )}
    </PanelWithTitle>
  );
}

export async function FaixaEtariaAtivosWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<{ nome: string; valor: number }[]>("GetQuantidadePorFaixaEtaria", filtros);
  const items: FolhaChartItem[] = (data ?? []).map((d) => ({ name: d.nome, value: d.valor }));
  return (
    <PanelWithTitle header="Faixa etária - em anos">
      {items.length ? (
        <FolhaBarChart items={items} />
      ) : (
        <div className="m-auto opacity-60 p-8 text-center">Sem dados para o filtro</div>
      )}
    </PanelWithTitle>
  );
}

export async function EvolucaoQuantidadePorVinculoWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<MultiSerie>("GetEvolucaoMensalQuantidadePorTipoVinculo", filtros);
  return (
    <PanelWithTitle header="Evolução mensal da quantidade de agentes públicos por tipo de vínculo">
      <MultiSeriesChart dados={data} formato="numero" corrigirIpca={false} />
    </PanelWithTitle>
  );
}

export async function EvolucaoPagamentosAtivosWidget({
  filtros,
  acumulado = false,
}: Props & { acumulado?: boolean }) {
  const data = await getFolhaDePagamento<SerieItem[]>("GetEvolucaoMensalPagamentos", filtros);
  return (
    <PanelWithTitle
      header={
        acumulado
          ? "Evolução mensal acumulada do pagamento"
          : "Evolução mensal do pagamento"
      }
    >
      <SingleSeriesChart
        dados={acumulado ? acumularSerie(data) : data}
        formato="moeda"
        tipo="line"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

export async function EvolucaoPagamentosPorVinculoWidget({
  filtros,
  acumulado = false,
}: Props & { acumulado?: boolean }) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetEvolucaoMensalPagamentosPorTipoVinculo",
    filtros
  );
  return (
    <PanelWithTitle
      header={
        acumulado
          ? "Evolução mensal acumulada do pagamento por vínculo"
          : "Evolução mensal do pagamento por vínculo"
      }
    >
      <MultiSeriesChart
        dados={acumulado ? acumularMultiSerie(data) : data}
        tipos={data?.labels.map(() => "line")}
        formato="moeda"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

export async function EvolucaoQuantidadeAgentesWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetEvolucaoMensalAgentesPublicosAtivos",
    filtros
  );
  return (
    <PanelWithTitle header="Evolução mensal da quantidade de agentes públicos">
      <MultiSeriesChart
        dados={data}
        tipos={data?.labels.map(() => "line")}
        formato="numero"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

export async function HomensMulheresAtivosWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetQuantidadeHomensEMulheres",
    filtros
  );
  return (
    <PanelWithTitle header="Mulheres e Homens">
      <MultiSeriesChart
        dados={data}
        cores={CORES_HOMEM_MULHER}
        formato="numero"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

function Linha({ rotulo, valor }: { rotulo: ReactNode; valor: string }) {
  return (
    <div className="flex justify-between gap-2 text-sm">
      <span>{rotulo}</span>
      <span className="font-semibold">{valor}</span>
    </div>
  );
}

/** Cartões "Pagamentos", "Agentes públicos ativos" e "Cessões" do topo da página. */
export async function CardsAtivosWidget({ filtros }: Props) {
  const [pagamentos, agentes, cessoes] = await Promise.all([
    getFolhaDePagamento<{
      totalBruto: number;
      totalDescontos: number;
      totalLiquido: number;
    }>("GetPagamentos", filtros),
    getFolhaDePagamento<{
      valores: { servidores: number; cargos: number; funcoes: number };
    }>("GetAgentesPublicosAtivos", filtros),
    getFolhaDePagamento<{ valores: { cedidos: number; recebidos: number } }>(
      "GetQuantidadeCedidosERecebidos",
      filtros
    ),
  ]);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <PanelWithTitle header="Pagamentos">
        <div className="flex w-full flex-col gap-1">
          <span className="text-2xl font-bold">
            R$ {formatMoneyKMB(pagamentos?.totalBruto ?? 0)}
          </span>
          <Linha rotulo="Valor Bruto:" valor={`R$${formatCurrency(pagamentos?.totalBruto ?? 0)}`} />
          <Linha rotulo="Descontos:" valor={`R$${formatCurrency(pagamentos?.totalDescontos ?? 0)}`} />
          <Linha rotulo="Líquido:" valor={`R$${formatCurrency(pagamentos?.totalLiquido ?? 0)}`} />
        </div>
      </PanelWithTitle>
      <PanelWithTitle header="Agentes públicos ativos">
        <div className="flex w-full flex-col gap-1">
          <span className="text-2xl font-bold">
            {formatInt(agentes?.valores.servidores ?? 0)}
          </span>
          <span className="text-sm">
            Ocupam<b className="mx-1">{formatInt(agentes?.valores.cargos ?? 0)}</b>cargos
          </span>
          <span className="text-sm">
            Ocupam<b className="mx-1">{formatInt(agentes?.valores.funcoes ?? 0)}</b>
            funções gratificadas
          </span>
        </div>
      </PanelWithTitle>
      <PanelWithTitle header="Cessões">
        <div className="flex w-full justify-around text-center">
          <div>
            <div className="text-sm">Cedidos</div>
            <div className="text-2xl font-bold">
              {formatInt(cessoes?.valores.cedidos ?? 0)}
            </div>
          </div>
          <div>
            <div className="text-sm">Recebidos</div>
            <div className="text-2xl font-bold">
              {formatInt(cessoes?.valores.recebidos ?? 0)}
            </div>
          </div>
        </div>
      </PanelWithTitle>
    </div>
  );
}
