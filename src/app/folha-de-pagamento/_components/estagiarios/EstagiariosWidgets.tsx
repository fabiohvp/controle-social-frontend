import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { formatCurrency, formatInt, formatMoneyKMB } from "@/formatters/number";
import { MultiSerie } from "@/types/Serie";
import { FolhaDePagamentoFiltros, getFolhaDePagamento } from "../../folhaDePagamentoApi";
import { acumularMultiSerie } from "../acumular";

type Props = { filtros: FolhaDePagamentoFiltros };

const CORES_HOMEM_MULHER = ["#9D8AAC", "#8AA2AD"];

export async function HomensMulheresEstagiariosWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetQuantidadeEstagiariosEAprendizesHomensEMulheres",
    filtros
  );
  return (
    <PanelWithTitle header="Mulheres e Homens">
      <MultiSeriesChart dados={data} cores={CORES_HOMEM_MULHER} formato="numero" corrigirIpca={false} />
    </PanelWithTitle>
  );
}

export async function EvolucaoPagamentosEstagiariosWidget({
  filtros,
  acumulado = false,
}: Props & { acumulado?: boolean }) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetEvolucaoMensalPagamentosEstagiarioseEAprendizes",
    filtros
  );
  return (
    <PanelWithTitle
      header={
        acumulado
          ? "Evolução mensal do pagamento acumulado para estagiários e adolescentes aprendizes"
          : "Evolução mensal do pagamento para estagiários e adolescentes aprendizes"
      }
    >
      <MultiSeriesChart
        dados={acumulado ? acumularMultiSerie(data) : data}
        tipos={acumulado ? data?.labels.map(() => "line") : undefined}
        formato="moeda"
        corrigirIpca={false}
      />
    </PanelWithTitle>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex justify-between gap-2 text-sm">
      <span>{rotulo}</span>
      <span className="font-semibold">{valor}</span>
    </div>
  );
}

type ValoresEstagiarios = { valores: { estagiarios: number; aprendizes: number } };

/** Cartões de pagamentos e quantidade de estagiários e aprendizes. */
export async function CardsEstagiariosWidget({ filtros }: Props) {
  const [pagamentos, quantidade] = await Promise.all([
    getFolhaDePagamento<ValoresEstagiarios[]>(
      "GetPagamentosEstagiariosEAPrendizes",
      filtros
    ),
    getFolhaDePagamento<ValoresEstagiarios>(
      "GetQuantidadeEstagiariosEAprendizes",
      filtros
    ),
  ]);
  const pag = pagamentos?.[0]?.valores ?? { estagiarios: 0, aprendizes: 0 };
  const qtd = quantidade?.valores ?? { estagiarios: 0, aprendizes: 0 };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <PanelWithTitle header="Pagamentos">
        <div className="flex w-full flex-col gap-1">
          <span className="text-2xl font-bold">
            R$ {formatMoneyKMB(pag.estagiarios + pag.aprendizes)}
          </span>
          <Linha rotulo="Estagiários:" valor={`R$${formatCurrency(pag.estagiarios)}`} />
          <Linha
            rotulo="Adolescentes Aprendizes:"
            valor={`R$${formatCurrency(pag.aprendizes)}`}
          />
        </div>
      </PanelWithTitle>
      <PanelWithTitle header="Estagiários e adolescentes aprendizes">
        <div className="flex w-full flex-col gap-1">
          <span className="text-2xl font-bold">
            {formatInt(qtd.estagiarios + qtd.aprendizes)}
          </span>
          <Linha rotulo="Estagiários:" valor={formatInt(qtd.estagiarios)} />
          <Linha rotulo="Adolescentes Aprendizes:" valor={formatInt(qtd.aprendizes)} />
        </div>
      </PanelWithTitle>
    </div>
  );
}

export async function EvolucaoQuantidadeEstagiariosWidget({ filtros }: Props) {
  const data = await getFolhaDePagamento<MultiSerie>(
    "GetEvolucaMensalQuantidadeEstagiariosEAprendizes",
    filtros
  );
  return (
    <PanelWithTitle header="Evolução mensal da quantidade de estagiários e adolescentes aprendizes">
      <MultiSeriesChart dados={data} formato="numero" corrigirIpca={false} />
    </PanelWithTitle>
  );
}
