import BarrasCorUnicaChart from "@/components/charts/BarrasCorUnicaChart";
import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { formatCurrency, formatInt, formatMoneyKMB } from "@/formatters/number";
import { COLOR } from "@/theme/colors";
import { MultiSerie } from "@/types/Serie";
import { FolhaDePagamentoFiltros, getFolhaDePagamento } from "../../folhaDePagamentoApi";

type Props = { filtros: FolhaDePagamentoFiltros };
type Tipo = "inativos" | "pensionistas";

const CORES_HOMEM_MULHER = ["#9D8AAC", "#8AA2AD"];
/** barras de faixa etária do legado */
const COR_FAIXA_ETARIA = COLOR.padraoNivel6;

type PagamentosInativosPensionistas = {
  totalInativo: number;
  totalPensionista: number;
  inativo: number;
  inativoQueConstaNaFolha: number;
  pensionista: number;
  pensionistaQueConstaNaFolha: number;
};

type QuantidadeInativosPensionistas = {
  valores: { servidores: number; inativos: number; pensionistas: number };
};

const ROTULO: Record<Tipo, string> = {
  inativos: "inativos",
  pensionistas: "pensionistas",
};

function Valor({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex justify-between gap-2 text-sm">
      <span>{rotulo}</span>
      <span className="font-semibold">{valor}</span>
    </div>
  );
}

/** Cartões "Pagamentos a inativos/pensionistas" + quantidade (topo de cada bloco). */
export async function CardsBeneficiariosWidget({
  filtros,
  tipo,
}: Props & { tipo: Tipo }) {
  const [pagamentos, quantidade] = await Promise.all([
    getFolhaDePagamento<PagamentosInativosPensionistas>(
      "GetPagamentosInativosPensionistas",
      filtros
    ),
    getFolhaDePagamento<QuantidadeInativosPensionistas>(
      "GetQuantidadeServidoresInativosEPensionistas",
      filtros
    ),
  ]);
  const inativos = tipo === "inativos";
  const total = (inativos ? pagamentos?.totalInativo : pagamentos?.totalPensionista) ?? 0;
  const beneficio = (inativos ? pagamentos?.inativo : pagamentos?.pensionista) ?? 0;
  const outras =
    (inativos
      ? pagamentos?.inativoQueConstaNaFolha
      : pagamentos?.pensionistaQueConstaNaFolha) ?? 0;
  const qtd = quantidade?.valores?.[tipo] ?? 0;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <PanelWithTitle header={`Pagamentos a ${ROTULO[tipo]}`}>
        <div className="flex w-full flex-col gap-1">
          <span className="text-2xl font-bold">R$ {formatMoneyKMB(total)}</span>
          <Valor rotulo="Benefício previdenciário:" valor={`R$${formatCurrency(beneficio)}`} />
          <Valor
            rotulo="Exclusivamente outras vantagens:"
            valor={`R$${formatCurrency(outras)}`}
          />
        </div>
      </PanelWithTitle>
      <PanelWithTitle header={inativos ? "Inativos" : "Pensionistas"}>
        <span className="m-auto text-2xl font-bold">{formatInt(qtd)}</span>
      </PanelWithTitle>
    </div>
  );
}

export async function HomensMulheresBeneficiariosWidget({
  filtros,
  tipo,
}: Props & { tipo: Tipo }) {
  const data = await getFolhaDePagamento<Record<Tipo, MultiSerie>>(
    "GetQuantidadeServidoresInativosEPensionistasHomensEMulheres",
    filtros
  );
  return (
    <PanelWithTitle header={`Mulheres e Homens ${ROTULO[tipo]}`}>
      <MultiSeriesChart
        dados={data?.[tipo] ?? null}
        cores={CORES_HOMEM_MULHER}
        formato="numero"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

export async function FaixaEtariaBeneficiariosWidget({
  filtros,
  tipo,
}: Props & { tipo: Tipo }) {
  const data = await getFolhaDePagamento<{ nome: string; valor: number }[]>(
    tipo === "inativos"
      ? "GetQuantidadePorFaixaEtariaInativos"
      : "GetQuantidadePorFaixaEtariaPensionistas",
    filtros
  );
  return (
    <PanelWithTitle header={`Faixa etária ${ROTULO[tipo]} - em anos`}>
      <BarrasCorUnicaChart items={data ?? []} cor={COR_FAIXA_ETARIA} />
    </PanelWithTitle>
  );
}

export async function EvolucaoBeneficiariosPorVinculoWidget({
  filtros,
  tipo,
}: Props & { tipo: Tipo }) {
  const data = await getFolhaDePagamento<MultiSerie>(
    tipo === "inativos"
      ? "GetEvolucaoMensalInativosPorTipoVinculo"
      : "GetEvolucaoMensalPensionistasPorTipoVinculo",
    filtros
  );
  return (
    <PanelWithTitle
      header={`Evolução mensal da quantidade de agentes públicos ${ROTULO[tipo]} por tipo de vínculo`}
    >
      <MultiSeriesChart
        dados={data}
        tipos={data?.labels.map(() => "line")}
        formato="numero"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

/** Soma acumulada mês a mês de cada série. */
function acumular(dados: MultiSerie | null): MultiSerie | null {
  if (!dados) return null;
  const somas = dados.labels.map(() => 0);
  return {
    labels: dados.labels,
    series: dados.series.map((serie) => ({
      name: serie.name,
      values: serie.values.map((v, i) => (somas[i] += v ?? 0)),
    })),
  };
}

export async function EvolucaoPagamentosBeneficiariosWidget({
  filtros,
  acumulado = false,
}: Props & { acumulado?: boolean }) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetEvolucaoMensalPagamentosInativosPensionistas",
    filtros
  );
  const dados = acumulado ? acumular(data) : data;
  return (
    <PanelWithTitle
      header={
        acumulado
          ? "Evolução mensal do pagamento acumulado para agentes inativos e pensionistas"
          : "Evolução mensal do pagamento para agentes inativos e pensionistas"
      }
    >
      <MultiSeriesChart
        dados={dados}
        tipos={["line", "line"]}
        formato="moeda"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

export async function EvolucaoQuantidadeBeneficiariosWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetEvolucaoMensalInativosEPensionistas",
    filtros
  );
  return (
    <PanelWithTitle header="Evolução mensal da quantidade de agentes inativos e pensionistas">
      <MultiSeriesChart
        dados={data}
        tipos={["line", "line"]}
        formato="numero"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}
