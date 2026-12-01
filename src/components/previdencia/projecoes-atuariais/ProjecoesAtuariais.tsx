import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import {
  PrevidenciaProps,
  getDadosPrevidenciaEnte,
} from "@/components/previdencia/previdenciaApi";
import { MultiSerie } from "@/types/Serie";
import ComparacaoProjecoes, { ComparacaoProjecoesDados } from "./ComparacaoProjecoes";
import CarregarCard from "@/components/loading/CarregarCard";

type Informacoes = {
  dataBaseCalculo: string;
  dataCalculo: string;
  nomeAtuarioResponsavel: string;
};

type ProjecaoXExecucao = {
  projecaoXExecucao: MultiSerie;
  diferencaProjecaoXExecucao: MultiSerie;
};

/** Previdência > Projeções atuariais, igual para município e Estado */
export default function ProjecoesAtuariais(props: PrevidenciaProps) {
  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const informacoes = getDadosPrevidenciaEnte<Informacoes>(
    props,
    "GetProjecaoAtuarialInformacoes"
  );
  const projecoes = getDadosPrevidenciaEnte<MultiSerie>(
    props,
    "GetProjecaoAtuarialMultiseries"
  );
  const projecaoXExecucao = getDadosPrevidenciaEnte<ProjecaoXExecucao>(
    props,
    props.esfera.tipo === "estado"
      ? "GetProjecaoAtuarialXexecutadaEstadoMultiseries"
      : "GetProjecaoAtuarialXexecutadaMultiseries"
  );
  const comparacao = getDadosPrevidenciaEnte<ComparacaoProjecoesDados>(
    props,
    "GetComparacaoProjecoesAtuariaisMultiseries"
  );

  const militares =
    props.esfera.tipo === "estado" && props.codigoUnidadeGestora.includes("E29");
  const quantidadeLinhas = (serie?: MultiSerie | null) =>
    (serie?.labels ?? []).map(() => "line" as const);

  return (
    <div className="grid grid-cols-1 gap-2" id="projecoes-atuariais">
      <CarregarCard
        dados={informacoes}
        className="border-y border-gray-300 py-2"
        altura="60px"
      >
        {(informacoes) => (
          <div className="border-y border-gray-300 py-2">
            {informacoes?.dataBaseCalculo ? (
              <>
                <p>
                  Data base dos dados: <strong>{informacoes.dataBaseCalculo}</strong>
                </p>
                <p>
                  Data do cálculo: <strong>{informacoes.dataCalculo}</strong>
                </p>
                <p>
                  Nome do atuário responsável:{" "}
                  <strong>{informacoes.nomeAtuarioResponsavel}</strong>
                </p>
              </>
            ) : (
              <p className="text-orange-700">
                Informação da projeção atuarial indisponível para o ano selecionado
              </p>
            )}
          </div>
        )}
      </CarregarCard>
      <CarregarCard
        dados={projecoes}
        titulo={militares ? "Resultado previdenciário" : "Projeções atuariais"}
        altura="300px"
      >
        {(projecoes) => (
          <PanelWithDescription
            titulo={militares ? "Resultado previdenciário" : "Projeções atuariais"}
            descricao={
              <>
                Projeções atuariais: compreendem as projeções de todas as receitas e
                despesas previdenciárias do RPPS, considerando o fluxo atuarial dos
                benefícios concedidos e a conceder, assim como receitas e despesas
                relativas ao custeio administrativo do regime, com o objetivo de
                atender às exigências da Lei de Responsabilidade Fiscal.
                <br />
                <b>
                  Estas projeções atuariais apresentam um fluxo de receitas e
                  despesas ao longo de tempo estimado de 75 anos.
                </b>
              </>
            }
          >
            <MultiSeriesChart
              dados={projecoes}
              tipos={quantidadeLinhas(projecoes)}
              corrigirIpca={false}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={projecaoXExecucao}
        altura="300px"
      >
        {(projecaoXExecucao) => (
          <PanelWithDescription
            titulo={
              militares
                ? "Projeções atuariais x Receitas arrecadadas e despesas executadas"
                : "Projeções atuariais x Execução orçamentária"
            }
            descricao="Neste gráfico as projeções atuariais são comparadas a receitas arrecadadas, despesas empenhadas e resultado orçamentário obtido."
          >
            <MultiSeriesChart
              dados={projecaoXExecucao?.projecaoXExecucao ?? null}
              tipos={["line", "line", "line", "bar", "bar", "bar"]}
              corrigirIpca={false}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={projecaoXExecucao}
        titulo="Diferença entre projeção e execução"
        altura="300px"
      >
        {(projecaoXExecucao) => (
          <PanelWithDescription
            titulo="Diferença entre projeção e execução"
            descricao="Este gráfico exibe a diferença entre os receitas, despesas e resultado orçamentário alcançados e os projetados. Em geral, espera-se que as receitas e o resultado sejam iguais ou superiores ao projetado, enquanto as despesas sejam iguais ou inferiores ao projetado."
          >
            <MultiSeriesChart
              dados={projecaoXExecucao?.diferencaProjecaoXExecucao ?? null}
              corrigirIpca={false}
            />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={comparacao}
        altura="300px"
      >
        {(comparacao) => (
          <ComparacaoProjecoes
            dados={comparacao}
            municipio={props.esfera.tipo === "municipio"}
          />
        )}
      </CarregarCard>
    </div>
  );
}
