import FolhaDonutChart, {
  FolhaChartItem,
} from "@/app/folha-de-pagamento/_components/visao-geral/FolhaDonutChart";
import BarrasCorUnicaChart from "@/components/charts/BarrasCorUnicaChart";
import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import NoDataChart from "@/components/charts/NoDataChart";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { formatCurrency, formatFloat, formatInt, formatMoneyKMB } from "@/formatters/number";
import { ENV } from "@/shared/env";
import { getAnoAtual, getMonthNames } from "@/shared/date";
import { COLOR } from "@/theme/colors";
import { MultiSerie } from "@/types/Serie";
import Link from "next/link";
import { cache } from "react";

/** "inativo" = professores aposentados; "ativo" = profissionais em exercício */
export type TipoProfissional = "ativo" | "inativo";

type Pagamentos = {
  valorBruto: number | null;
  valorDesconto: number | null;
  valorLiquido: number | null;
  valorPerCapita: number | null;
};

type Professores = {
  quantidadeProfessores: number;
  quantidadeProfessoresPorCargo: number;
  valorBrutoMedio: number | null;
  valorLiquidoMedio: number | null;
};

type ItemNomeValor = { nome: string; valor: number };

const CORES_HOMEM_MULHER = ["#9D8AAC", "#8AA2AD"];
const COR_BARRAS = COLOR.padraoNivel6;

/** Exercício exibido (mesmo do legado: último ano fechado, dezembro). */
export function getPeriodoEducacao() {
  return { ano: getAnoAtual() - 1, mes: 12 };
}

const getApi = cache(async (acao: string, query: string): Promise<unknown> => {
  try {
    const res = await fetch(
      `${ENV.apiUrl}/FolhaPagamentoControllers/FolhaPagamento/${acao}?${query}`
    );
    return res.ok && res.status !== 204 ? await res.json() : null;
  } catch {
    return null;
  }
});

function getEducacao<T>(
  acao: string,
  tipo: TipoProfissional,
  { mes = true }: { mes?: boolean | null } = {}
) {
  const { ano, mes: mesAtual } = getPeriodoEducacao();
  const params = new URLSearchParams({
    anoExercicio: String(ano),
    isMunicipio: "todos",
    codigoEsferaAdministrativa: "todos",
  });
  if (mes === true) params.set("mes", String(mesAtual));
  if (mes === null) params.set("mes", "null");
  params.set("tipo", tipo);
  return getApi(acao, params.toString()) as Promise<T | null>;
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex justify-between gap-2 text-sm">
      <span>{rotulo}</span>
      <span className="font-semibold">{valor}</span>
    </div>
  );
}

function CardPagamentos({
  titulo,
  subtitulo,
  dados,
}: {
  titulo: string;
  subtitulo?: string;
  dados: Pagamentos | null;
}) {
  const moeda = (v: number | null | undefined) => `R$${formatCurrency(v ?? 0)}`;
  return (
    <PanelWithTitle header={titulo}>
      <div className="flex w-full flex-col gap-1">
        <span className="text-2xl font-bold">
          R$ {formatMoneyKMB(dados?.valorBruto ?? 0)}
        </span>
        {subtitulo && <span className="text-xs">{subtitulo}</span>}
        <Linha rotulo="Valor Bruto:" valor={moeda(dados?.valorBruto)} />
        <Linha rotulo="Descontos:" valor={moeda(dados?.valorDesconto)} />
        <Linha rotulo="Líquido:" valor={moeda(dados?.valorLiquido)} />
        <Linha rotulo="Por matrícula:" valor={moeda(dados?.valorPerCapita)} />
      </div>
    </PanelWithTitle>
  );
}

function CardProfessores({ dados }: { dados: Professores | null }) {
  return (
    <PanelWithTitle header="Professores">
      <div className="flex w-full flex-col gap-1">
        <span className="text-2xl font-bold">
          {formatInt(dados?.quantidadeProfessores ?? 0)}
        </span>
        <span className="text-sm">
          Ocupam{" "}
          <b>{formatInt(dados?.quantidadeProfessoresPorCargo ?? 0)}</b> cargos
        </span>
        <Linha
          rotulo="Valor bruto médio:"
          valor={`R$${formatCurrency(dados?.valorBrutoMedio ?? 0)}`}
        />
        <Linha
          rotulo="Valor líquido médio:"
          valor={`R$${formatCurrency(dados?.valorLiquidoMedio ?? 0)}`}
        />
      </div>
    </PanelWithTitle>
  );
}

function CardProporcao({
  titulo,
  valor,
  descricao,
  rodape,
}: {
  titulo: string;
  valor: string;
  descricao: string;
  rodape: string;
}) {
  return (
    <PanelWithTitle header={titulo}>
      <div className="flex w-full flex-col gap-1">
        <span className="text-2xl font-bold">{valor}</span>
        <span className="text-sm">{descricao}</span>
        <span className="text-sm">{rodape}</span>
      </div>
    </PanelWithTitle>
  );
}

/** Quatro cartões do topo das páginas Profissionais e Inativos. */
export async function CardsEducacao({ tipo }: { tipo: TipoProfissional }) {
  const { mes } = getPeriodoEducacao();
  const [pagamentos, acumulado, professores, proporcao] = await Promise.all([
    getEducacao<Pagamentos>("GetPagamentosProfissionais", tipo),
    getEducacao<Pagamentos>("GetQuantidadePagamentoProfissionalConsolidado", tipo, {
      mes: null,
    }),
    getEducacao<Professores>("GetPagamentosProfessores", tipo),
    tipo === "inativo"
      ? getEducacao<Record<string, number>[]>("GetQuantidadeAtivoInativo", tipo)
      : getEducacao<{ quantidadeAlunos: number; quantidadeAlunosProfessores: number }>(
          "GetQuantidadeAlunos",
          tipo
        ),
  ]);
  const { ano } = getPeriodoEducacao();
  const nomeMes = getMonthNames()[mes - 1];

  let cardProporcao;
  if (tipo === "inativo") {
    const lista = (proporcao as Record<string, number>[] | null) ?? [];
    const ativos = lista.find((o) => "Ativos" in o)?.Ativos ?? 0;
    const inativos = lista.find((o) => "Inativos" in o)?.Inativos ?? 0;
    cardProporcao = (
      <CardProporcao
        titulo="Proporção ativos x inativos"
        valor={inativos ? formatFloat(ativos / inativos) : "-"}
        descricao="professores ativos para cada aposentado"
        rodape={`Ativos: ${formatInt(ativos)}`}
      />
    );
  } else {
    const alunos = proporcao as {
      quantidadeAlunos: number;
      quantidadeAlunosProfessores: number;
    } | null;
    cardProporcao = (
      <CardProporcao
        titulo="Proporção matrículas x professor"
        valor={formatFloat(alunos?.quantidadeAlunosProfessores ?? 0)}
        descricao="Matrículas atendidas por um professor"
        rodape={`Total de matriculas: ${formatInt(alunos?.quantidadeAlunos ?? 0)}`}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <CardPagamentos titulo="Pagamentos" dados={pagamentos} />
      <CardPagamentos
        titulo="Pagamentos acumulados"
        subtitulo={`até ${nomeMes}/${ano}`}
        dados={acumulado}
      />
      <CardProfessores dados={professores} />
      {cardProporcao}
    </div>
  );
}

type PagamentoPorVinculo = {
  registrosPagamento: FolhaChartItem[];
  registrosOcupacao: FolhaChartItem[];
};

function Pizza({
  items,
  tipo,
}: {
  items: FolhaChartItem[] | null | undefined;
  tipo: "inteiro" | "moeda";
}) {
  return items?.length ? (
    <FolhaDonutChart items={items} tipo={tipo} colors={COLOR.padraoRange} />
  ) : (
    <NoDataChart />
  );
}

/** Gráficos de pagamentos, ocupações, sexo, idade, instrução e evolução. */
export async function GraficosEducacao({ tipo }: { tipo: TipoProfissional }) {
  const [vinculo, sexo, faixaEtaria, duracao, instrucao, evolucao] =
    await Promise.all([
      getEducacao<PagamentoPorVinculo>("GetPagamentoPorVinculoEducacao", tipo),
      getEducacao<MultiSerie>("GetQuantidadeProfessoresPorSexo", tipo),
      getEducacao<ItemNomeValor[]>("GetQuantidadePorFaixaEtariaEducacao", tipo),
      tipo === "ativo"
        ? getEducacao<ItemNomeValor[]>("GetQuantidadeDuracaoVinculoEducacao", tipo)
        : Promise.resolve(null),
      getEducacao<FolhaChartItem[]>("GetQuantidadePorGrauDeInstrucaoEducacao", tipo),
      getEducacao<MultiSerie>("GetEvolucaoMensalPorTipoVinculo", tipo, {
        mes: false,
      }),
    ]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <PanelWithTitle header="Pagamentos por vínculo">
          <Pizza items={vinculo?.registrosPagamento} tipo="moeda" />
        </PanelWithTitle>
        <PanelWithTitle header="Ocupações por vínculo">
          <Pizza items={vinculo?.registrosOcupacao} tipo="inteiro" />
        </PanelWithTitle>
        <PanelWithTitle header="Mulheres e Homens">
          <MultiSeriesChart
            dados={sexo}
            cores={CORES_HOMEM_MULHER}
            formato="numero"
            corrigirIpca={false}
          />
        </PanelWithTitle>
        <PanelWithTitle header="Faixa etária - em anos">
          <BarrasCorUnicaChart items={faixaEtaria ?? []} cor={COR_BARRAS} />
        </PanelWithTitle>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {tipo === "ativo" && (
          <PanelWithTitle header="Duração do vínculo - em anos">
            <BarrasCorUnicaChart items={duracao ?? []} cor={COR_BARRAS} />
          </PanelWithTitle>
        )}
        <PanelWithTitle
          header="Evolução mensal da quantidade de agentes públicos por tipo de vínculo"
          className={tipo === "ativo" ? "" : "lg:col-span-2"}
        >
          <MultiSeriesChart
            dados={evolucao}
            tipos={evolucao?.labels.map(() => "line")}
            formato="numero"
            corrigirIpca={false}
          />
        </PanelWithTitle>
        <PanelWithTitle header="Grau de instrução">
          <Pizza items={instrucao} tipo="inteiro" />
        </PanelWithTitle>
      </div>
    </>
  );
}

/** Top 5 escolas por série "Total" (Professores x Outros profissionais). */
function top5(dados: MultiSerie | null): MultiSerie | null {
  if (!dados?.series?.length) return null;
  const iTotal = dados.labels.indexOf("Total");
  const series = [...dados.series]
    .sort(
      (a, b) =>
        (b.values[iTotal] ?? 0) - (a.values[iTotal] ?? 0)
    )
    .slice(0, 5);
  const manter = dados.labels
    .map((label, i) => ({ label, i }))
    .filter(({ label }) => label !== "Total");
  return {
    labels: manter.map(({ label }) => label),
    series: series.map((s) => ({
      name: s.name,
      values: manter.map(({ i }) => s.values[i]),
    })),
  };
}

/** Bloco "Profissionais da educação nas escolas" (somente ativos). */
export async function ProfissionaisNasEscolas() {
  const [quantidade, pagamentos] = await Promise.all([
    getEducacao<MultiSerie>("GetProfissionaisPorEscola", "ativo"),
    getEducacao<MultiSerie>("GetPagamentoProfissionaisPorEscola", "ativo"),
  ]);
  return (
    <>
      <div>
        <h3 className="text-lg font-bold">Profissionais da educação nas escolas</h3>
        <hr className="my-2" />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PanelWithTitle header="Top 5 - quantidade de profissionais">
          <MultiSeriesChart
            dados={top5(quantidade)}
            formato="numero"
            corrigirIpca={false}
            style={{ height: "320px" }}
          />
        </PanelWithTitle>
        <PanelWithTitle header="Top 5 - pagamentos aos profissionais">
          <MultiSeriesChart
            dados={top5(pagamentos)}
            formato="moeda"
            corrigirIpca={false}
            style={{ height: "320px" }}
          />
        </PanelWithTitle>
      </div>
      <p>
        Para informações sobre aplicação em manutenção e desenvolvimento do
        ensino{" "}
        <Link
          className="text-primary underline"
          href={`/estado/${getPeriodoEducacao().ano}/gestao-fiscal/educacao`}
        >
          clique aqui
        </Link>
        .
      </p>
    </>
  );
}
