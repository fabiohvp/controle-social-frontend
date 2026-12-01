import SingleSeriesChart from "@/components/charts/SingleSeriesChart";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { EsferaProps, getDadosApiEsfera } from "@/shared/esfera";
import { SerieItem } from "@/types/Serie";
import CarregarCard from "@/components/loading/CarregarCard";

/** Gestão orçamentária > Resultado orçamentário (site oficial: ResultadoOrcamentario), igual para município e estado */

type Resultado = {
  receitaRealizada: SerieItem[];
  despesaExecutada: SerieItem[];
  resultadoOrcamentario: SerieItem[];
};

export default function ResultadoOrcamentario({
  esfera,
  anoExercicio,
}: EsferaProps) {
  // sem await: cada card mostra o próprio skeleton até os dados chegarem
  const dados = getDadosApiEsfera<Resultado>(
    esfera,
    anoExercicio,
    "ReceitaDespesa/GetResultadoOrcamentarioComparacaoAnual"
  );

  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
      <CarregarCard
        dados={dados}
        titulo="Receita realizada acumulada"
        altura="250px"
      >
        {(dados) => (
          <PanelWithDescription
            titulo="Receita realizada acumulada"
            descricao="Comparativo de receitas arrecadadas, acumuladas no período, ano atual versus ano anterior."
          >
            <SingleSeriesChart dados={dados?.receitaRealizada ?? null} tipo="bar" />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={dados}
        titulo="Despesa executada acumulada"
        altura="250px"
      >
        {(dados) => (
          <PanelWithDescription
            titulo="Despesa executada acumulada"
            descricao="Comparativo de despesas executadas, acumuladas no período, ano atual versus ano anterior. No período de janeiro a novembro a despesa executada refere-se às despesas liquidadas no período, enquanto que em dezembro trata-se do total de despesa empenhada no ano."
          >
            <SingleSeriesChart dados={dados?.despesaExecutada ?? null} tipo="bar" />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={dados}
        titulo="Resultado orçamentário"
        altura="250px"
      >
        {(dados) => (
          <PanelWithDescription
            titulo="Resultado orçamentário"
            descricao="Comparativo de resultado orçamento no período, ano atual versus ano anterior. O resultado orçamentário é obtido pela diferença entre “receita realizada acumulada” e a “despesa executada acumulada”."
          >
            <SingleSeriesChart
              dados={dados?.resultadoOrcamentario ?? null}
              tipo="bar"
              negativoVermelho
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
    </div>
  );
}
