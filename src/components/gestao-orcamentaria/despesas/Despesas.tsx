import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import SingleSeriesChart from "@/components/charts/SingleSeriesChart";
import AlertPanel from "@/components/panel/AlertPanel";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { EsferaProps, getDadosApiEsfera } from "@/shared/esfera";
import { COLOR } from "@/theme/colors";
import { MultiSerie, SerieItem } from "@/types/Serie";
import BarrasHorizontaisChart from "../_shared/BarrasHorizontaisChart";
import CardResumo, { Sumario } from "../_shared/CardResumo";
import ComposicaoChart from "../_shared/ComposicaoChart";
import { getVariacaoAnual } from "../_shared/series";
import { TreemapNo } from "../_shared/TreemapChart";
import DistribuicaoDespesas from "./DistribuicaoDespesas";
import CarregarCard from "@/components/loading/CarregarCard";

/*
 * Gestão orçamentária > Despesas, igual para município e estado (site oficial:
 * Despesas / Despesas$5). Fora do escopo: cards de etiquetas (despesas em
 * destaque) e o aviso de "dados não enviados".
 */

type SumarioDespesa = {
  valor: number | null;
  valorPerCapita?: number | null;
  participacaoMunicipal?: number | null;
  participacaoPerCapitaMunicipal?: number | null;
  rankingMunicipal?: number | null;
  rankingPerCapitaMunicipal?: number | null;
};

type DespesaPaga = {
  ano: number;
  nome: string;
  valores?: { atual: number | null; anterior: number | null };
};

/** Despesa paga: valores atual/anterior => série de anos (o 1º ano traz o anterior) */
function getSerieDespesaPaga(dados: DespesaPaga[] | null) {
  if (!dados?.length) return null;
  return dados.reduce<{ ano: number; nome?: string; valor: number | null }[]>(
    (acc, item, i) => {
      if (i === 0)
        acc.push({ ano: item.ano - 1, valor: item.valores?.anterior ?? null });
      acc.push({
        ano: item.ano,
        nome: item.nome,
        valor: item.valores?.atual ?? null,
      });
      return acc;
    },
    []
  );
}

function getResumo(sumario: SumarioDespesa | null): Sumario | null {
  return (
    sumario && {
      valor: sumario.valor,
      participacaoMunicipal: sumario.participacaoMunicipal,
      rankingMunicipal: sumario.rankingMunicipal,
      perCapita: sumario.valorPerCapita,
      participacaoPerCapitaMunicipal: sumario.participacaoPerCapitaMunicipal,
      rankingPerCapitaMunicipal: sumario.rankingPerCapitaMunicipal,
    }
  );
}

export default function Despesas({ esfera, anoExercicio }: EsferaProps) {
  const get = <T,>(recurso: string) =>
    getDadosApiEsfera<T>(esfera, anoExercicio, recurso);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const resumo = get<SumarioDespesa>("Despesa/GetSumarioLiquidada").then(
    getResumo
  );
  const composicao = get<{ name: string; value: number }[]>(
    "Despesa/GetMaioresDespesasLiquidadasPorFuncao"
  );
  const receitaXDespesa = get<SerieItem[]>(
    "ReceitaDespesa/GetReceitaXDespesaPorEsferaAdministrativaBarrasHorizontais"
  );
  const evolucaoAnual = get<MultiSerie>(
    "ReceitaDespesa/GetEvolucaoAnualReceitaArrecadadaXDespesaEmpenhadaXLiquidadaPorEsferaAdministrativa"
  );
  const despesaPaga = get<DespesaPaga[]>(
    "Despesa/GetEvolucaoAnualDespesaPagaPorEsferaAdministrativa"
  );
  const evolucaoMensal = get<MultiSerie>(
    "ReceitaDespesa/GetEvolucaoMensalReceitaDespesaMultiseries"
  );
  const correntes = get<SerieItem[]>("Despesa/GetEvolucaoMensalDespesasCorrente");
  const capital = get<SerieItem[]>("Despesa/GetEvolucaoMensalDespesasCapital");
  const treemapFuncional = get<TreemapNo[]>(
    "Despesa/GetTreemapDespesaLiquidadaPorClassificacaoFuncional"
  );
  const treemapNatureza = get<TreemapNo[]>(
    "Despesa/GetTreemapDespesaLiquidadaPorClassificacaoNatureza"
  );
  const entePossessivo =
    esfera.tipo === "estado" ? "do Estado" : "do município";

  const configAnual: { tipo: "line" | "bar"; habilitada: boolean }[] = [
    { tipo: "line", habilitada: false },
    { tipo: "line", habilitada: true },
    { tipo: "bar", habilitada: true },
    { tipo: "bar", habilitada: true },
    { tipo: "bar", habilitada: true },
  ];
  const configMensal: { tipo: "line" | "bar"; habilitada: boolean }[] = [
    { tipo: "line", habilitada: true },
    { tipo: "bar", habilitada: false },
    { tipo: "bar", habilitada: true },
    { tipo: "bar", habilitada: false },
  ];

  return (
    <div className="flex flex-col gap-2">
      <AlertPanel type="info" className="min-h-0">
        Os dados exibidos neste painel têm como fonte as remessas enviadas e
        homologadas mensalmente pelos órgãos {entePossessivo}, por meio do
        sistema CidadES. As despesas executadas referem-se às despesas
        liquidadas.
      </AlertPanel>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-6">
        <CarregarCard
          dados={resumo}
          className="lg:col-span-2"
          titulo="Despesa Liquidada"
        >
          {(resumo) => (
            <CardResumo
              className="lg:col-span-2"
              titulo="Despesa Liquidada"
              descricao="Despesa liquidada é a fase da despesa orçamentária em que se verifica o direito adquirido pelo credor, com base nos títulos e documentos comprobatórios da entrega do material, da prestação do serviço ou da execução da obra. As despesas intraorçamentárias estão inclusas."
              ano={anoExercicio}
              sumario={resumo}
            />
          )}
        </CarregarCard>
        <CarregarCard
          dados={composicao}
          className="lg:col-span-2"
          titulo="Composição da Despesa Liquidada"
        >
          {(composicao) => (
            <PanelWithDescription
              className="lg:col-span-2"
              titulo="Composição da Despesa Liquidada"
              descricao="Composição das despesas liquidadas, classificadas por função."
            >
              <ComposicaoChart dados={composicao} ano={anoExercicio} />
            </PanelWithDescription>
          )}
        </CarregarCard>
        <CarregarCard
          dados={receitaXDespesa}
          className="lg:col-span-2"
          titulo="Receitas X Despesas"
        >
          {(receitaXDespesa) => (
            <PanelWithDescription
              className="lg:col-span-2"
              titulo="Receitas X Despesas"
              descricao={`Comparativo entre as receitas e despesas ${entePossessivo}.`}
            >
              <BarrasHorizontaisChart dados={receitaXDespesa} ano={anoExercicio} />
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={evolucaoAnual}
          className="lg:col-span-3"
          titulo="Evolução Despesas Empenhadas X Despesas Liquidadas X Despesas Pagas"
          altura="250px"
        >
          {(evolucaoAnual) => (
            <PanelWithDescription
              className="lg:col-span-3"
              titulo="Evolução Despesas Empenhadas X Despesas Liquidadas X Despesas Pagas"
              descricao="Possibilita comparar os gastos realizados com o montante arrecadado no exercício e identificar a ocorrência de déficit (despesa maior que receita) ou superávit (receita maior que despesa)."
            >
              <MultiSeriesChart
                dados={evolucaoAnual}
                seriesConfig={configAnual}
                cores={COLOR.padraoRange}
              />
            </PanelWithDescription>
          )}
        </CarregarCard>
        <CarregarCard
          dados={despesaPaga}
          className="lg:col-span-3"
          titulo="Despesas pagas em relação ao ano anterior"
          altura="250px"
        >
          {(despesaPaga) => (
            <PanelWithDescription
              className="lg:col-span-3"
              titulo="Despesas pagas em relação ao ano anterior"
              descricao="Possibilita comparar o valor da despesa paga no ano em relação à despesa paga no ano anterior."
            >
              <SingleSeriesChart
                dados={getVariacaoAnual(getSerieDespesaPaga(despesaPaga))}
                tipo="bar"
                formato="percentual"
                negativoVermelho
              />
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={evolucaoMensal}
          className="lg:col-span-6"
          titulo="Evolução mensal das Despesas"
          altura="250px"
        >
          {(evolucaoMensal) => (
            <PanelWithDescription
              className="lg:col-span-6"
              titulo="Evolução mensal das Despesas"
              descricao="Possibilita comparar os gastos realizados com o montante arrecadado no mês e identificar a ocorrência de déficit (despesa maior que receita) ou superávit (receita maior que a despesa)."
            >
              <MultiSeriesChart
                dados={evolucaoMensal}
                seriesConfig={configMensal}
                cores={COLOR.padraoRange}
                corrigirIpca={anoExercicio}
              />
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={correntes}
          className="lg:col-span-3"
          titulo="Despesas Correntes"
          altura="250px"
        >
          {(correntes) => (
            <PanelWithDescription
              className="lg:col-span-3"
              titulo="Despesas Correntes"
              descricao="Evolução das despesas que não contribuem, diretamente, para a formação ou aquisição de um bem de capital, tais como remunerações de servidores, custeio dos órgãos públicos e pagamento de juros."
            >
              <SingleSeriesChart dados={correntes} tipo="bar" />
            </PanelWithDescription>
          )}
        </CarregarCard>
        <CarregarCard
          dados={capital}
          className="lg:col-span-3"
          titulo="Despesas de Capital"
          altura="250px"
        >
          {(capital) => (
            <PanelWithDescription
              className="lg:col-span-3"
              titulo="Despesas de Capital"
              descricao="Evolução das despesas que contribuem, diretamente, para a formação ou aquisição de um bem de capital, tais como investimentos, aquisições de imóveis já em utilização e amortização de dívida."
            >
              <SingleSeriesChart dados={capital} tipo="bar" />
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={Promise.all([treemapFuncional, treemapNatureza])}
          className="lg:col-span-6"
          titulo="Distribuição das despesas liquidadas por:"
          altura="350px"
        >
          {([treemapFuncional, treemapNatureza]) => (
            <DistribuicaoDespesas
              funcional={treemapFuncional}
              natureza={treemapNatureza}
            />
          )}
        </CarregarCard>
      </div>
    </div>
  );
}
