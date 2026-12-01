import { EstadoPageProps } from "@/app/estado/[ano]/routes";
import { formatMoney } from "@/formatters/number";
import { MultiSerie, SerieItem } from "@/types/Serie";
import { getDadosEstado } from "../../_gestao/api";
import {
  Aviso,
  CartaoBarras,
  CartaoDonut,
  CartaoMulti,
  CartaoSerie,
  CartaoValor,
  Pagina,
} from "../../_gestao/Cartoes";
import CarregarCard from "@/components/loading/CarregarCard";

/* Site oficial: Estado > Gestão orçamentária > Receitas (Receitas$3) */

type Sumario = {
  valor: number;
  valorPerCapita: number;
  previsaoInicial: number;
  mediaMensal: number;
};

const CORES_RECEITA_X_DESPESA = [
  "#607d8b",
  "#607d8b",
  "#Efb4a3",
  "#Efb4a3",
  "#Efb4a3",
  "#Efb4a3",
];

export default async function Page({
  params,
}: {
  params: Promise<EstadoPageProps>;
}) {
  const { ano } = await params;
  const anoExercicio = Number(ano);
  const get = <T,>(recurso: string) => getDadosEstado<T>(anoExercicio, recurso);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const sumario = get<Sumario>("Receita/GetSumario");
  const composicao = get<{ name: string; value: number }[]>("Receita/GetValoresComposicaoDonut");
  const receitaXDespesa = get<{ nome: string; valor: number }[]>(
      "ReceitaDespesa/GetReceitaXDespesaPorEsferaAdministrativaBarrasHorizontais"
    );
  const evolucaoAnual = get<MultiSerie>(
      "ReceitaDespesa/GetEvolucaoAnualReceitaArrecadadaXDespesaEmpenhadaXLiquidadaPorEsferaAdministrativa"
    );
  const arrecadacaoComparada = get<SerieItem[]>("Receita/GetArrecadacaoComparadaAnoAnterior");
  const evolucaoMensal = get<MultiSerie>("ReceitaDespesa/GetEvolucaoMensalReceitaDespesaMultiseries");
  const previstaNoMes = get<MultiSerie>("Receita/GetEvolucaoMensalReceitaArrecadadaXPrevisaoAtualizada");
  const previstaAteMes = get<MultiSerie>(
      "Receita/GetEvolucaoMensalReceitaArrecadadaXPrevisaoAtualizadaAcumulada"
    );
  const previstaAnual = anoExercicio > 2016
    ? get<MultiSerie>(
        "Receita/GetPrevisaoAtualizadaAnualXArrecadadaAcumuladaUltimos2Anos"
      )
    : Promise.resolve(null);
  const noMesXMedia = anoExercicio > 2016
    ? get<MultiSerie>(
        "Receita/GetArrecadadaNoMesXMediaArrecadadaAcumuladaUltimos2Anos"
      )
    : Promise.resolve(null);

  return (
    <Pagina>
      <Aviso>
        Os dados exibidos neste painel têm como fonte as remessas enviadas e
        homologadas mensalmente pelos órgãos estaduais, por meio do sistema
        CidadES. Até que todos enviem, os dados apresentados no painel são
        parciais e podem sofrer alterações. Os dados são apurados pela receita
        líquida.
      </Aviso>
      <CarregarCard
        dados={sumario}
        className="md:col-span-4"
        titulo="Receitas Arrecadadas"
        altura="140px"
      >
        {(sumario) => (
          <CartaoValor
            titulo="Receitas Arrecadadas"
            descricao="É o montante Total (impostos, taxas, contribuições, transferências da união e outras) arrecadado pelo Estado para custear as despesas públicas e as necessidades de investimentos públicos."
            valor={sumario?.valor}
            ano={anoExercicio}
            secundarios={
              sumario
                ? [
                    { titulo: "Receita prevista", valor: `R$ ${formatMoney(sumario.previsaoInicial)}` },
                    { titulo: "Receita média mensal", valor: `R$ ${formatMoney(sumario.mediaMensal)}` },
                    { titulo: "Receita per capita", valor: `R$ ${formatMoney(sumario.valorPerCapita)}` },
                  ]
                : undefined
            }
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={composicao}
        className="md:col-span-4"
        titulo="Composição da Receita Arrecadada"
      >
        {(composicao) => (
          <CartaoDonut
            titulo="Composição da Receita Arrecadada"
            descricao="Este indicador demonstra o grau de dependência que o Estado tem de transferências da União e contratos de financiamento e empréstimos interno e externo, apontando se possui arrecadação sustentável ou não."
            dados={composicao}
            ano={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={receitaXDespesa}
        className="md:col-span-4"
        titulo="Receitas X Despesas"
      >
        {(receitaXDespesa) => (
          <CartaoBarras
            titulo="Receitas X Despesas"
            descricao="Comparativo entre as receitas (prevista na LOA e realizada) e despesas (dotação inicial prevista na LOA, empenhada, liquidada e paga) do Estado."
            dados={receitaXDespesa}
            ano={anoExercicio}
            cores={CORES_RECEITA_X_DESPESA}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={evolucaoAnual}
        className="md:col-span-6"
        titulo="Evolução anual da Receita"
        altura="250px"
      >
        {(evolucaoAnual) => (
          <CartaoMulti
            titulo="Evolução anual da Receita"
            descricao="Possibilita comparar o montante arrecadado no exercício (ano) em relação à arrecadação ocorrida no exercício anterior."
            dados={evolucaoAnual}
            tipos={["line", "line", "bar", "bar", "bar"]}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={arrecadacaoComparada}
        className="md:col-span-6"
        titulo="Arrecadação comparada ao ano anterior"
        altura="250px"
      >
        {(arrecadacaoComparada) => (
          <CartaoSerie
            titulo="Arrecadação comparada ao ano anterior"
            descricao="Possibilita comparar o montante arrecadado no exercício (ano) em relação à arrecadação ocorrida no exercício anterior."
            dados={arrecadacaoComparada}
            tipo="bar"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={evolucaoMensal}
        className="md:col-span-12"
        titulo="Evolução mensal da Receita x Despesa"
        altura="250px"
      >
        {(evolucaoMensal) => (
          <CartaoMulti
            largura={12}
            titulo="Evolução mensal da Receita x Despesa"
            descricao="Possibilita comparar os gastos realizados com o montante arrecadado no mês e identificar a ocorrência de déficit (despesa maior que receita) ou superávit (receita maior que a despesa)."
            dados={evolucaoMensal}
            tipos={["line", "bar", "bar", "bar"]}
            corrigirIpca={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={previstaNoMes}
        className="md:col-span-6"
        titulo="Receita prevista atualizada X arrecadada no mês"
        altura="250px"
      >
        {(previstaNoMes) => (
          <CartaoMulti
            titulo="Receita prevista atualizada X arrecadada no mês"
            descricao="Comportamento da receita mensal arrecadada frente à previsão atualizada para o mês"
            dados={previstaNoMes}
            tipos={["line", "bar"]}
            corrigirIpca={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={previstaAteMes}
        className="md:col-span-6"
        titulo="Receita prevista atualizada X arrecadada até o mês"
        altura="250px"
      >
        {(previstaAteMes) => (
          <CartaoMulti
            titulo="Receita prevista atualizada X arrecadada até o mês"
            descricao="Comportamento da receita arrecadada até o mês frente à previsão atualizada até o mês."
            dados={previstaAteMes}
            tipos={["line", "bar"]}
            corrigirIpca={anoExercicio}
          />
        )}
      </CarregarCard>
      {anoExercicio > 2016 && (
        <>
          <CarregarCard
            dados={previstaAnual}
            className="md:col-span-6"
            titulo="Receita prevista atualizada no ano X arrecada até o mês"
            altura="250px"
          >
            {(previstaAnual) => (
              <CartaoMulti
                titulo="Receita prevista atualizada no ano X arrecada até o mês"
                descricao="Desempenho da receita arrecadada acumulada no ano frente à previsão (atualizada) da arrecadação para o ano."
                dados={previstaAnual}
              />
            )}
          </CarregarCard>
          <CarregarCard
            dados={noMesXMedia}
            className="md:col-span-6"
            titulo="Receita arrecadada no mês X Média da receita arrecadada até o mês"
            altura="250px"
          >
            {(noMesXMedia) => (
              <CartaoMulti
                titulo="Receita arrecadada no mês X Média da receita arrecadada até o mês"
                descricao="Desempenho da arrecadação do mês frente à média mensal da arrecadação acumulada no ano."
                dados={noMesXMedia}
              />
            )}
          </CarregarCard>
        </>
      )}
    </Pagina>
  );
}
