import { EstadoPageProps } from "@/app/estado/[ano]/routes";
import { MultiSerie, SerieItem } from "@/types/Serie";
import { getDadosEstado } from "../../_gestao/api";
import {
  CartaoMeta,
  CartaoMulti,
  CartaoSerie,
  Pagina,
} from "../../_gestao/Cartoes";
import CarregarCard from "@/components/loading/CarregarCard";

/* Site oficial: Estado > Gestão fiscal > Resultado primário (ResultadoPrimario) */

type Meta = { previsao: number; realizado: number };
type SumarioMetas = {
  receitaArrecadada: Meta;
  receitaPrimariaArrecadada: Meta;
  despesaPrimariaTotal: Meta;
  despesaPrimaria: Meta;
};

export default async function Page({
  params,
}: {
  params: Promise<EstadoPageProps>;
}) {
  const { ano } = await params;
  const anoExercicio = Number(ano);
  const get = <T,>(metodo: string) =>
    getDadosEstado<T>(anoExercicio, `MetasFiscais/${metodo}`);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const metas = get<SumarioMetas>("GetSumarioMetasFiscais");
  const receitaDespesaPrimaria = get<SerieItem[]>("GetSumarioReceitaDespesaPrimaria");
  const resultadoPrimario = get<SerieItem[]>("GetSumarioResultadoPrimario");
  const mensalReceitaDespesa = get<MultiSerie>("GetEvolucaoMensalReceitaDespesaPrimaria");
  const mensalResultado = get<SerieItem[]>("GetEvolucaoMensalResultadoPrimario");
  const anualResultado = get<MultiSerie>("GetEvolucaoAnualResultadoPrimario");

  // Até 2019 o site oficial também mostra receita total e despesa total
  const exibirTotais = anoExercicio < 2020;

  return (
    <Pagina>
      {exibirTotais && (
        <CarregarCard
          dados={metas}
          className="md:col-span-3"
          titulo="Receita Total"
          altura="140px"
        >
          {(metas) => (
            <CartaoMeta
              titulo="Receita Total"
              descricao="O percentual demonstra o montante de receitas realizadas em relação a meta fiscal prevista na LDO."
              previsao={metas?.receitaArrecadada?.previsao}
              realizado={metas?.receitaArrecadada?.realizado}
              rotuloRealizado="Receita arrecadada"
            />
          )}
        </CarregarCard>
      )}
      <CarregarCard
        dados={metas}
        className="md:col-span-3"
        titulo="Receita Primária"
        altura="140px"
      >
        {(metas) => (
          <CartaoMeta
            titulo="Receita Primária"
            descricao="O percentual demonstra o montante de receitas primárias realizadas em relação a meta fiscal prevista na LDO."
            previsao={metas?.receitaPrimariaArrecadada?.previsao}
            realizado={metas?.receitaPrimariaArrecadada?.realizado}
            rotuloRealizado="Receita primária arrecadada"
          />
        )}
      </CarregarCard>
      {exibirTotais && (
        <CarregarCard
          dados={metas}
          className="md:col-span-3"
          titulo="Despesa Total"
          altura="140px"
        >
          {(metas) => (
            <CartaoMeta
              titulo="Despesa Total"
              descricao="O percentual demonstra o montante de despesas executadas em relação a meta fiscal prevista na LDO."
              previsao={metas?.despesaPrimariaTotal?.previsao}
              realizado={metas?.despesaPrimariaTotal?.realizado}
              rotuloRealizado="Despesa executada"
            />
          )}
        </CarregarCard>
      )}
      <CarregarCard
        dados={metas}
        className="md:col-span-3"
        titulo="Despesa Primária"
        altura="140px"
      >
        {(metas) => (
          <CartaoMeta
            titulo="Despesa Primária"
            descricao="O percentual demonstra o montante de despesas primárias executadas em relação a meta fiscal prevista na LDO."
            previsao={metas?.despesaPrimaria?.previsao}
            realizado={metas?.despesaPrimaria?.realizado}
            rotuloRealizado="Despesa primária executada"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={receitaDespesaPrimaria}
        className="md:col-span-6"
        titulo="Receita e Despesa Primária"
        altura="250px"
      >
        {(receitaDespesaPrimaria) => (
          <CartaoSerie
            titulo="Receita e Despesa Primária"
            cor="#3D4C57"
            descricao="O gráfico compara as receitas primárias realizadas e as despesas primarias executadas."
            dados={receitaDespesaPrimaria}
            tipo="bar"
            negativoVermelho
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={resultadoPrimario}
        className="md:col-span-6"
        titulo="Resultado Primário"
        altura="250px"
      >
        {(resultadoPrimario) => (
          <CartaoSerie
            titulo="Resultado Primário"
            cor="#3D4C57"
            descricao="O gráfico compara o Resultado Primário apresentado com a Meta Fiscal prevista na LDO."
            dados={resultadoPrimario}
            tipo="bar"
            negativoVermelho
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={mensalReceitaDespesa}
        className="md:col-span-12"
        titulo="Evolução mensal - Receita e Despesa Primária"
        altura="250px"
      >
        {(mensalReceitaDespesa) => (
          <CartaoMulti
            largura={12}
            titulo="Evolução mensal - Receita e Despesa Primária"
            cores={["#607D8B", "#3D4C57"]}
            descricao="O gráfico demonstra o comportamento das receitas e despesas primárias durante o exercício."
            dados={mensalReceitaDespesa}
            tipos={["line", "bar"]}
            corrigirIpca={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={mensalResultado}
        className="md:col-span-12"
        titulo="Evolução mensal - Resultado Primário"
        altura="250px"
      >
        {(mensalResultado) => (
          <CartaoSerie
            largura={12}
            titulo="Evolução mensal - Resultado Primário"
            cor="#3D4C57"
            descricao="O gráfico demonstra o comportamento do resultado primário durante o exercício."
            dados={mensalResultado}
            tipo="bar"
            negativoVermelho
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={anualResultado}
        className="md:col-span-12"
        titulo="Evolução anual - Resultado Primário"
        altura="250px"
      >
        {(anualResultado) => (
          <CartaoMulti
            largura={12}
            titulo="Evolução anual - Resultado Primário"
            cores={["#3D4C57", "#CEDEE5"]}
            descricao="O gráfico demonstra o comportamento do resultado primário anual em relação aos anos anteriores"
            dados={anualResultado}
            tipos={["line", "line"]}
          />
        )}
      </CarregarCard>
    </Pagina>
  );
}
