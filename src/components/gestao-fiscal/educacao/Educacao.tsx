import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import SingleSeriesChart from "@/components/charts/SingleSeriesChart";
import CarregarCard from "@/components/loading/CarregarCard";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { EsferaProps, getDadosApiEsfera } from "@/shared/esfera";
import { MultiSerie, SerieItem } from "@/types/Serie";
import AvisoPagina from "../_comum/AvisoPagina";
import CardAplicacao from "../_comum/CardAplicacao";
import MedidorLimite from "../_comum/MedidorLimite";
import {
  getFaixasLimiteMinimo,
  getSituacaoLimiteMinimo,
  getTextoLimiteMinimo,
} from "../_comum/situacaoLimite";

/*
 * Gestão fiscal > Limites com educação (site oficial: Educacao,
 * gestaoFiscalMunicipio-educacao). Controller: <Municipio|Estado>Controllers/Educacao.
 */

const LIMITE_MINIMO_EDUCACAO = 25;
const ESCALA_MEDIDOR = 75;

type Sumario = {
  aplicacao: number;
  aplicacaoPercentual: number;
  aplicacaoPerCapita: number;
  participacaoMunicipal: number;
  participacaoPerCapitaMunicipal: number;
  rankingMunicipal: number;
  rankingPerCapitaMunicipal: number;
};

type EvolucaoAnual = { aplicacao: SerieItem[]; percentual: SerieItem[] };

export default function Educacao({ esfera, anoExercicio }: EsferaProps) {
  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const sumario = getDadosApiEsfera<Sumario>(
    esfera,
    anoExercicio,
    "Educacao/GetSumario"
  );
  const evolucao = getDadosApiEsfera<EvolucaoAnual>(
    esfera,
    anoExercicio,
    "Educacao/GetGraficosEvolucaoAnualAplicacao"
  );
  const porAluno = getDadosApiEsfera<MultiSerie>(
    esfera,
    anoExercicio,
    "Educacao/GetGraficosEvolucaoAnualAplicacaoPorAluno"
  );

  return (
    <div className="grid grid-cols-1 gap-2 lg:grid-cols-6">
      <CarregarCard dados={sumario} className="lg:col-span-2" titulo="Aplicação">
        {(sumario) => (
          <CardAplicacao
            className="lg:col-span-2"
            titulo="Aplicação"
            descricao="Este é o valor aplicado em manutenção e desenvolvimento do ensino."
            valor={sumario?.aplicacao}
            ano={anoExercicio}
            media={sumario?.participacaoMunicipal}
            ranking={sumario?.rankingMunicipal}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={sumario}
        className="lg:col-span-2"
        titulo="Aplicação per capita"
      >
        {(sumario) => (
          <CardAplicacao
            className="lg:col-span-2"
            titulo="Aplicação per capita"
            descricao="Este é o valor aplicado em manutenção e desenvolvimento do ensino. O valor da aplicação per capita (por aluno) é calculado de acordo com o número de alunos da rede municipal informado pelo INEP."
            valor={sumario?.aplicacaoPerCapita}
            ano={anoExercicio}
            media={sumario?.participacaoPerCapitaMunicipal}
            ranking={sumario?.rankingPerCapitaMunicipal}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={sumario}
        className="lg:col-span-2"
        titulo="Limite constitucional"
      >
        {(sumario) => (
          <MedidorLimite
            className="lg:col-span-2"
            titulo="Limite constitucional"
            descricao="A Constituição Federal estabelece que o município deve aplicar o limite mínimo de 25% da receita resultante de impostos, incluídas transferências de impostos, para a manutenção e desenvolvimento do ensino."
            valor={sumario?.aplicacaoPercentual}
            max={ESCALA_MEDIDOR}
            faixas={getFaixasLimiteMinimo(LIMITE_MINIMO_EDUCACAO, ESCALA_MEDIDOR)}
            situacao={getSituacaoLimiteMinimo(
              sumario?.aplicacaoPercentual,
              LIMITE_MINIMO_EDUCACAO
            )}
            texto={getTextoLimiteMinimo(
              sumario?.aplicacaoPercentual,
              LIMITE_MINIMO_EDUCACAO,
              anoExercicio,
              "da receita"
            )}
            nomeMedidor="Limite constitucional"
          />
        )}
      </CarregarCard>

      <CarregarCard
        dados={evolucao}
        className="lg:col-span-3"
        titulo="Evolução da aplicação em Educação"
        altura="300px"
      >
        {(evolucao) => (
          <PanelWithDescription
            className="lg:col-span-3"
            titulo="Evolução da aplicação em Educação"
            descricao="Evolução dos recursos aplicados em educação nos últimos exercícios."
          >
            <SingleSeriesChart dados={evolucao?.aplicacao ?? null} />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={evolucao}
        className="lg:col-span-3"
        titulo="Evolução percentual da aplicação em Educação"
        altura="300px"
      >
        {(evolucao) => (
          <PanelWithDescription
            className="lg:col-span-3"
            titulo="Evolução percentual da aplicação em Educação"
            descricao="Evolução, em percentuais, dos recursos aplicados em educação nos últimos exercícios."
          >
            <SingleSeriesChart
              dados={evolucao?.percentual ?? null}
              formato="percentual"
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={porAluno}
        className="lg:col-span-6"
        titulo="Evolução da aplicação em Educação por aluno"
        altura="300px"
      >
        {(porAluno) => (
          <PanelWithDescription
            className="lg:col-span-6"
            titulo="Evolução da aplicação em Educação por aluno"
            descricao="Comparativo entre a aplicação de recursos em educação por aluno nos últimos exercícios e a média em todos os municípios."
          >
            <MultiSeriesChart dados={porAluno} />
          </PanelWithDescription>
        )}
      </CarregarCard>

      <AvisoPagina>
        Para informações sobre escolas, matrículas e profissionais da educação,
        acesse as{" "}
        <a
          className="underline"
          href="https://paineldecontrole.tcees.tc.br/areasTematicas/educacao"
          target="_blank"
          rel="noopener noreferrer"
        >
          áreas temáticas do painel oficial
        </a>
        .
      </AvisoPagina>
    </div>
  );
}
