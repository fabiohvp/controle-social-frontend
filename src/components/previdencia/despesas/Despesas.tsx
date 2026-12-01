import DoughnutChart from "@/components/charts/DoughnutChart";
import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import NoDataChart from "@/components/charts/NoDataChart";
import SingleSeriesChart from "@/components/charts/SingleSeriesChart";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import Etiquetas from "@/components/previdencia/Etiquetas";
import PrevidenciaTreemap, {
  NoTreemap,
} from "@/components/previdencia/PrevidenciaTreemap";
import {
  PrevidenciaProps,
  getComparacaoAnual,
  getDadosPrevidencia,
  getDadosPrevidenciaReceitaDespesa,
  getDadosUnidadeGestora,
  getValorPorNatureza,
} from "@/components/previdencia/previdenciaApi";
import { getDadosApiEsfera } from "@/shared/esfera";
import { COLOR } from "@/theme/colors";
import { MultiSerie, SerieItem } from "@/types/Serie";
import CarregarCard from "@/components/loading/CarregarCard";

const CORES_COMPOSICAO = COLOR.padraoRange;

type Composicao = { name: string; value: number }[];

const ETIQUETAS = [
  { chave: "aposentadorias", titulo: "Despesas com aposentadorias" },
  { chave: "pensoes", titulo: "Despesas com pensões" },
  {
    chave: "outrosBeneficiosPrevidenciarios",
    titulo: "Despesas com outros benefícios previdenciários",
  },
];

function getComposicaoPercentual(composicao: Composicao | null) {
  const total = composicao?.reduce((soma, item) => soma + item.value, 0) ?? 0;
  if (!composicao || total <= 0) return [];
  return composicao.map((item) => ({
    name: item.name,
    value: Math.round((item.value / total) * 10000) / 100,
  }));
}

/** Previdência > Despesas, igual para município e Estado (só muda o controller, por `esfera.tipo`) */
export default function Despesas(props: PrevidenciaProps) {
  const { esfera, anoExercicio, codigoUnidadeGestora } = props;
  const ug = (recurso: string) =>
    getDadosUnidadeGestora<SerieItem[]>(props, recurso);
  const ugMulti = (recurso: string) =>
    getDadosUnidadeGestora<MultiSerie>(props, recurso);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const receitaXDespesa = ug(
    "ReceitaDespesa/GetReceitaXDespesaPorUnidadeGestoraBarrasHorizontais"
  );
  const itensComposicao = getDadosPrevidenciaReceitaDespesa<Composicao>(
    props,
    "Despesa/GetValoresComposicaoPrevidencia"
  ).then(getComposicaoPercentual);
  const resultado = ug(
    "ReceitaDespesa/GetResultadoOrcamentarioPorUnidadeGestoraSingleseries"
  );
  const evolucaoComposicao = getDadosPrevidenciaReceitaDespesa<MultiSerie>(
    props,
    "Despesa/GetValoresComposicaoPrevidenciaUltimos5AnosMultiseries"
  );
  const evolucaoAnual = ugMulti(
    "ReceitaDespesa/GetEvolucaoAnualReceitaArrecadadaXDespesaEmpenhadaXLiquidadaPorUnidadeGestoraMultiseries"
  );
  const despesaPaga = ug(
    "Despesa/GetEvolucaoAnualDespesaPagaPorUnidadeGestoraSingleseries"
  );
  const evolucaoMensal = ugMulti(
    "ReceitaDespesa/GetEvolucaoMensalReceitaDespesaMultiseries"
  );
  const aliquotas = getDadosPrevidencia<MultiSerie>(
    "PrevidenciaAliquota/GetEvolucaoAliquotasMultiseries",
    { anoExercicio, codigoUnidadeGestora }
  );
  const treemapFuncional = getDadosUnidadeGestora<NoTreemap[]>(
    props,
    "Despesa/GetTreemapDespesaLiquidadaPorClassificacaoFuncional"
  );
  const treemapNatureza = getDadosUnidadeGestora<NoTreemap[]>(
    props,
    "Despesa/GetTreemapDespesaLiquidadaPorClassificacaoNatureza"
  );
  const etiquetas = getDadosApiEsfera<Record<string, string[]>>(
    esfera,
    anoExercicio,
    "Despesa/GetValoresEtiquetasPrevidencia"
  ).then((etiquetasApi) =>
    Promise.all(
      ETIQUETAS.map(async ({ chave, titulo }) => {
        const codigos = etiquetasApi?.[chave];
        const valor = codigos?.length
          ? await getValorPorNatureza(
              props,
              "Despesa/GetDespesaLiquidadaPorClassificacaoNatureza",
              codigos
            )
          : null;
        return { titulo, valor };
      })
    )
  );

  return (
    <div className="grid grid-cols-1 gap-2 lg:grid-cols-12" id="despesas-previdencia">
      <CarregarCard
        dados={resultado}
        className="lg:col-span-4"
        titulo="Resultado Orçamentário"
        altura="250px"
      >
        {(resultado) => (
          <PanelWithDescription
            className="lg:col-span-4"
            titulo="Resultado Orçamentário"
            descricao="Comparativo entre receitas arrecadas e despesas executadas, revelando o resultado orçamentário."
          >
            <SingleSeriesChart dados={resultado} tipo="bar" negativoVermelho />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={itensComposicao}
        className="lg:col-span-4"
        titulo="Composição da Despesa"
        altura="260px"
      >
        {(itensComposicao) => (
          <PanelWithDescription
            className="lg:col-span-4"
            titulo="Composição da Despesa"
            descricao="Distribuição das despesas orçamentárias por grupo de natureza, indicando a proporção da despesa com pessoal e encargos em relação às demais despesas."
          >
            {itensComposicao.length ? (
              <DoughnutChart
                colors={CORES_COMPOSICAO}
                items={itensComposicao}
                label={{
                  fontSize: 12,
                  fontWeight: "normal",
                  formatter: "{c}%",
                  position: "outer",
                }}
                legend={{ bottom: 0, left: "center", orient: "horizontal" }}
                style={{ height: "260px" }}
              />
            ) : (
              <NoDataChart />
            )}
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={receitaXDespesa}
        className="lg:col-span-4"
        titulo="Receitas X Despesas"
        altura="250px"
      >
        {(receitaXDespesa) => (
          <PanelWithDescription
            className="lg:col-span-4"
            titulo="Receitas X Despesas"
            descricao="Comparativo entre as receitas e despesas do município."
          >
            <SingleSeriesChart
              dados={receitaXDespesa}
              tipo="bar"
              coresItens={receitaXDespesa?.map((item) =>
                /despesa/i.test(item.nome ?? "") ? COLOR.despesa : COLOR.receita
              )}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={evolucaoComposicao}
        className="lg:col-span-12"
        titulo="Evolução anual da composição da Despesa"
        altura="250px"
      >
        {(evolucaoComposicao) => (
          <PanelWithDescription
            className="lg:col-span-12"
            titulo="Evolução anual da composição da Despesa"
            descricao="Evolução das despesas, por natureza."
          >
            <MultiSeriesChart dados={evolucaoComposicao} />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={etiquetas}
        className="lg:col-span-12"
        altura="120px"
      >
        {(etiquetas) => (
          <div className="lg:col-span-12">
            <Etiquetas
              titulo="Despesas em destaque"
              descricao="Destaque de indicadores relevantes para a gestão de despesas previdenciárias, evidenciando-se o resultado acumulado, a evolução mensal e a evolução anual das principais despesas executadas pelo RPPS."
              anoExercicio={anoExercicio}
              etiquetas={etiquetas}
            />
          </div>
        )}
      </CarregarCard>
      <CarregarCard
        dados={evolucaoAnual}
        className="lg:col-span-7"
        titulo="Evolução Despesas Empenhadas X Despesas Liquidadas X Despesas Pagas"
        altura="250px"
      >
        {(evolucaoAnual) => (
          <PanelWithDescription
            className="lg:col-span-7"
            titulo="Evolução Despesas Empenhadas X Despesas Liquidadas X Despesas Pagas"
            descricao="Evolução anual das despesas empenhadas, liquidadas e pagas, correlacionando-as com as receitas arrecadadas pelo Fundo Previdenciário."
          >
            <MultiSeriesChart
              dados={evolucaoAnual}
              tipos={["line", "bar", "bar", "bar"]}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={despesaPaga}
        className="lg:col-span-5"
        titulo="Despesa paga em relação ao ano anterior"
        altura="250px"
      >
        {(despesaPaga) => (
          <PanelWithDescription
            className="lg:col-span-5"
            titulo="Despesa paga em relação ao ano anterior"
            descricao="Indicador apurado com base na relação entre a despesa paga no exercício e a despesa paga no exercício anterior."
          >
            <SingleSeriesChart
              dados={getComparacaoAnual(despesaPaga)}
              formato="percentual"
              tipo="bar"
              negativoVermelho
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={evolucaoMensal}
        className="lg:col-span-12"
        titulo="Evolução mensal das despesas"
        altura="250px"
      >
        {(evolucaoMensal) => (
          <PanelWithDescription
            className="lg:col-span-12"
            titulo="Evolução mensal das despesas"
            descricao="Comparação mensal entre receitas arrecadadas e despesas executadas pelo Fundo Previdenciário, possibilitando a identificação de desequilíbrios, tendências e/ou distorções."
          >
            <MultiSeriesChart
              dados={evolucaoMensal}
              tipos={["line", "bar", "bar", "bar"]}
              corrigirIpca={anoExercicio}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={aliquotas}
        className="lg:col-span-12"
        titulo="Evolução de alíquotas"
        altura="250px"
      >
        {(aliquotas) => (
          <PanelWithDescription
            className="lg:col-span-12"
            titulo="Evolução de alíquotas"
            descricao={
              <>
                Atualmente a fonte de dados são as remessas do CidadES.
                <br />
                Havendo escalonamento de alíquotas por salário, o gráfico exibe um
                ponto principal; passe o mouse sobre ele para detalhar os outros
                valores.
              </>
            }
          >
            <MultiSeriesChart
              dados={aliquotas}
              formato="percentual"
              tipos={["line", "line", "line"]}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={treemapFuncional}
        className="lg:col-span-12"
        titulo="Distribuição das despesas liquidadas por: função e subfunção"
        altura="350px"
      >
        {(treemapFuncional) => (
          <PanelWithDescription
            className="lg:col-span-12"
            titulo="Distribuição das despesas liquidadas por: função e subfunção"
            descricao="Representa de forma espacial a distribuição do valores das despesas liquidadas por função, subfunção e natureza. Cada retângulo tem área proporcional ao valor do dado."
          >
            <PrevidenciaTreemap dados={treemapFuncional} ano={anoExercicio} />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={treemapNatureza}
        className="lg:col-span-12"
        titulo="Distribuição das despesas liquidadas por: natureza"
        altura="350px"
      >
        {(treemapNatureza) => (
          <PanelWithDescription
            className="lg:col-span-12"
            titulo="Distribuição das despesas liquidadas por: natureza"
            descricao="Representa de forma espacial a distribuição do valores das despesas liquidadas por função, subfunção e natureza. Cada retângulo tem área proporcional ao valor do dado."
          >
            <PrevidenciaTreemap dados={treemapNatureza} ano={anoExercicio} />
          </PanelWithDescription>
        )}
      </CarregarCard>
    </div>
  );
}
