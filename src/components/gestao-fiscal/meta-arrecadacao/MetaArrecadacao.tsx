import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import CarregarCard from "@/components/loading/CarregarCard";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { ENV } from "@/shared/env";
import { EsferaProps } from "@/shared/esfera";
import { MultiSerie } from "@/types/Serie";

const CORES = ["#607D8B", "#3D4C57"];

const DESCRICAO_TOTAL =
  "O gráfico compara as metas mensais de arrecadação das receitas totais do decreto de Programação Orçamentária e Financeira publicado pelo Poder Executivo estadual (em cumprimento ao artigo 8º da LRF) em relação às receitas totais efetivamente arrecadas no período.";
const DESCRICAO_CORRENTE =
  "São receitas provenientes de tributos; de contribuições; da exploração do patrimônio estatal (Patrimonial); da exploração de atividades econômicas (Agropecuária, Industrial e de Serviços); de recursos financeiros recebidos de outras pessoas de direito público ou privado, quando destinadas a atender despesas classificáveis em Despesas Correntes (Transferências Correntes); por fim, demais receitas que não se enquadram nos itens anteriores, nem no conceito de receita de capital(Outras Receitas Correntes).";
const DESCRICAO_CAPITAL =
  "São receitas provenientes tanto da realização de recursos financeiros oriundos da constituição de dívidas e da conversão, em espécie, de bens e direitos, quanto de recursos recebidos de outras pessoas de direito público ou privado e destinados a atender despesas classificáveis em Despesas de Capital.";

async function getMultiSerie(url: string) {
  try {
    const res = await fetch(`${ENV.apiUrl}/${url}&v=${ENV.apiVersion}`);
    return res.ok && res.status !== 204 ? ((await res.json()) as MultiSerie) : null;
  } catch {
    return null;
  }
}

/** promises (sem await) de cada gráfico, para cada card carregar independente */
function getMetasData(esfera: EsferaProps["esfera"], anoExercicio: number) {
  if (esfera.tipo === "estado") {
    const base = "EstadoControllers/DesempenhoMetaArrecadacao";
    return {
      // o legado só exibe a receita total a partir de 2020
      receitaTotal:
        anoExercicio >= 2020
          ? getMultiSerie(
              `${base}/GetEvolucaoMensalDesempenhoMetaArrecadacao?anoExercicio=${anoExercicio}`
            )
          : Promise.resolve(null),
      receitaCorrente: getMultiSerie(
        `${base}/GetEvolucaoMensalReceitasCorrente?anoExercicio=${anoExercicio}`
      ),
      receitaCapital: getMultiSerie(
        `${base}/GetEvolucaoMensalReceitasCapital?anoExercicio=${anoExercicio}`
      ),
    };
  }

  const query = `anoExercicio=${anoExercicio}&idEsferaAdministrativa=${esfera.idEsferaAdministrativa}`;
  return {
    receitaTotal: Promise.resolve(null),
    receitaCorrente: getMultiSerie(
      `MunicipioControllers/Receita/GetDesempenhoMensalReceitaCorrenteMultiseries?${query}`
    ),
    receitaCapital: getMultiSerie(
      `MunicipioControllers/Receita/GetDesempenhoMensalReceitaCapitalMultiseries?${query}`
    ),
  };
}

export default function MetaArrecadacao({ esfera, anoExercicio }: EsferaProps) {
  const estado = esfera.tipo === "estado";
  const { receitaTotal, receitaCorrente, receitaCapital } = getMetasData(
    esfera,
    anoExercicio
  );
  const tituloCapital = estado
    ? "Desempenho da Receita de Capital"
    : "Desempenho da Receita Capital";

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {estado && anoExercicio >= 2020 && (
        <CarregarCard
          dados={receitaTotal}
          className="lg:col-span-2"
          titulo="Desempenho da Receita Total"
          altura="340px"
        >
          {(receitaTotal) => (
            <PanelWithDescription
              className="lg:col-span-2"
              titulo="Desempenho da Receita Total"
              descricao={DESCRICAO_TOTAL}
            >
              <MultiSeriesChart
                dados={receitaTotal}
                tipos={["line", "bar"]}
                corrigirIpca={anoExercicio}
                cores={CORES}
                negativoVermelho
                style={{ height: "320px" }}
              />
            </PanelWithDescription>
          )}
        </CarregarCard>
      )}
      <CarregarCard
        dados={receitaCorrente}
        titulo="Desempenho da Receita Corrente"
        altura="340px"
      >
        {(receitaCorrente) => (
          <PanelWithDescription
            titulo="Desempenho da Receita Corrente"
            descricao={DESCRICAO_CORRENTE}
          >
            <MultiSeriesChart
              dados={receitaCorrente}
              corrigirIpca={anoExercicio}
              cores={CORES}
              negativoVermelho
              style={{ height: "320px" }}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard dados={receitaCapital} titulo={tituloCapital} altura="340px">
        {(receitaCapital) => (
          <PanelWithDescription titulo={tituloCapital} descricao={DESCRICAO_CAPITAL}>
            <MultiSeriesChart
              dados={receitaCapital}
              corrigirIpca={anoExercicio}
              cores={CORES}
              negativoVermelho
              style={{ height: "320px" }}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
    </div>
  );
}
