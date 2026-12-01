import BarrasCorUnicaChart from "@/components/charts/BarrasCorUnicaChart";
import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import LegendaTooltip from "@/components/tooltip/LegendaTooltip";
import { formatInt, formatPercent } from "@/formatters/number";
import { MultiSerie } from "@/types/Serie";
import TabelaProvidencias from "./TabelaProvidencias";

export type QuantidadesDeliberacoes = {
  quantidadeProvidencia: number;
  quantidadeProvidenciaVencida: number;
  quantidadeProvidenciaVencimentoProximo: number;
  quantidadeProvidenciaConcluida: number;
};

export type ResultadoProvidenciaTotalItem = {
  nome: string;
  valor: number;
};

export type IndicadorProvidencia = {
  valorMunicipioNoAno: number | null;
  valorMunicipioTodosAnos: number | null;
  mediaMunicipioNoAno: number | null;
  mediaMunicipiosTodosAnos: number | null;
  valorEstadoTodosAnos: number | null;
};

export type ProvidenciaItem = {
  ano: number;
  descricao: string;
  descricaoReduzida?: string;
  idDocumento?: string | null;
  municipios: string[];
  nomes: string[];
  situacaoProvidencia: string;
  prazo: string;
  numeroCompletoDeliberacao: string;
  tipoDeliberacao: string;
  tipoProvidencia: string;
  classificacao?: string;
};

type Props = {
  ano: string;
  /** percentual de cumprimento (todos os anos / no ano) já resolvido para o filtro */
  cumprimento: { noAno: number | null; todosAnos: number | null };
  quantidades: QuantidadesDeliberacoes | null;
  totalSituacao: ResultadoProvidenciaTotalItem[] | null;
  evolucao: MultiSerie | null;
  providencias: ProvidenciaItem[] | null;
};

// tons de cinza-azulado do legado: cumpridas / parcialmente / não cumpridas
const CORES_EVOLUCAO = ["#37474F", "#607D8B", "#B0C4CE"];
const COR_SITUACAO = "#37474F";

function formatarCumprimento(valor: number | null) {
  return valor ? formatPercent(valor) : "-";
}

export default function MonitoramentoConteudo({
  ano,
  cumprimento,
  quantidades,
  totalSituacao,
  evolucao,
  providencias,
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <section className="border rounded-md">
        <h4 className="bg-gray-header border-b font-normal px-2 py-1 rounded-t-md">
          Acompanhe a implantação das medidas determinadas pelo TCE-ES
        </h4>
        <p className="p-2 text-sm">
          Existem providências a serem tomadas pelos órgãos a partir das
          deliberações do TCE-ES.
          <br />
          Este painel funciona como uma agenda em que essas deliberações podem
          ser facilmente visualizadas.
        </p>
      </section>

      <div className="grid gap-2 md:grid-cols-2">
        <PanelWithTitle
          header="Cumprimento de deliberações"
          legend={
            <LegendaTooltip id="monitoramento-cumprimento">
              Percentual de deliberações cumpridas
            </LegendaTooltip>
          }
        >
          <div className="flex flex-col items-center gap-3 p-4 w-full">
            <div className="text-center">
              <div className="text-3xl font-bold">
                {formatarCumprimento(cumprimento.todosAnos)}
              </div>
              <div className="text-sm">Todos os anos</div>
            </div>
            <hr className="w-full" />
            <div className="text-sm">
              Em {ano}: <b>{formatarCumprimento(cumprimento.noAno)}</b>
            </div>
          </div>
        </PanelWithTitle>

        <PanelWithTitle
          header="Providências"
          legend={
            <LegendaTooltip id="monitoramento-providencias">
              Providências a serem tomadas a partir das deliberações
            </LegendaTooltip>
          }
        >
          <div className="flex flex-col items-center gap-3 p-4 w-full">
            <div className="text-center">
              <div className="text-3xl font-bold">
                {formatInt(quantidades?.quantidadeProvidencia ?? 0)}
              </div>
              <div className="text-sm">aguardando posicionamento do TCE-ES</div>
            </div>
            <hr className="w-full" />
            <div className="flex justify-between text-sm w-full">
              <span>Concluídas:</span>
              <b>{formatInt(quantidades?.quantidadeProvidenciaConcluida ?? 0)}</b>
            </div>
          </div>
        </PanelWithTitle>

        <PanelWithTitle
          header="Situação das providências"
          legend={
            <LegendaTooltip id="monitoramento-situacao">
              Quantidade de providências por situação
            </LegendaTooltip>
          }
        >
          <div className="w-full p-2">
            <BarrasCorUnicaChart
              cor={COR_SITUACAO}
              items={(totalSituacao ?? []).map((item) => ({
                nome: item.nome,
                valor: item.valor,
              }))}
            />
          </div>
        </PanelWithTitle>

        <PanelWithTitle
          header="Evolução da situação das providências"
          legend={
            <LegendaTooltip id="monitoramento-evolucao">
              Situação das providências por ano
            </LegendaTooltip>
          }
        >
          <div className="w-full p-2">
            <MultiSeriesChart
              cores={CORES_EVOLUCAO}
              dados={evolucao}
              formato="numero"
              style={{ height: "260px" }}
            />
          </div>
        </PanelWithTitle>
      </div>

      <PanelWithTitle bodyProps={{ className: "block p-0" }} header="Providências">
        {providencias?.length ? (
          <TabelaProvidencias providencias={providencias} />
        ) : (
          <p className="p-2 text-sm text-gray-600">
            Nenhuma providência encontrada para o filtro selecionado.
          </p>
        )}
      </PanelWithTitle>
    </div>
  );
}
