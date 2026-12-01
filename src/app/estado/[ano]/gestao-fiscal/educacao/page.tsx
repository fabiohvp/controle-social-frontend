import { EstadoPageProps } from "@/app/estado/[ano]/routes";
import { SerieItem } from "@/types/Serie";
import { getDadosEstado } from "../../_gestao/api";
import {
  Aviso,
  CartaoLimite,
  CartaoSerie,
  CartaoValor,
  Pagina,
  textoInteiro,
  textoMoeda,
} from "../../_gestao/Cartoes";
import CarregarCard from "@/components/loading/CarregarCard";

/* Site oficial: Estado > Gestão fiscal > Limites com educação (Educacao$4) */

type Sumario = { aplicacao: number; aplicacaoPercentual: number | null };
type Grafico = { aplicacao: SerieItem[]; percentual: SerieItem[] };

export default async function Page({
  params,
}: {
  params: Promise<EstadoPageProps>;
}) {
  const { ano } = await params;
  const anoExercicio = Number(ano);
  const get = <T,>(metodo: string) =>
    getDadosEstado<T>(anoExercicio, `Educacao/${metodo}`);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const sumario = get<Sumario>("GetSumario");
  const alunos = get<{ alunos: number }>("GetQuantidadeAlunos");
  const mensal = get<Grafico>("GetGraficosEvolucaoMensalEducacao");
  const anual = get<Grafico>("GetGraficosEvolucaoAnualAplicacao");

  return (
    <Pagina>
      <CarregarCard
        dados={Promise.all([sumario, alunos])}
        className="md:col-span-6"
        titulo="Aplicação"
        altura="140px"
      >
        {([sumario, alunos]) => (
          <CartaoValor
            largura={6}
            titulo="Aplicação"
            descricao="Este é o valor aplicado em manutenção e desenvolvimento do ensino. Considerado o artigo 21, parágrafo 4º, da Resolução TC 238 de 15/05/2012."
            valor={sumario?.aplicacao}
            ano={anoExercicio}
            secundarios={
              sumario && alunos?.alunos
                ? [
                    { titulo: "Aplicação por aluno", valor: textoMoeda(sumario.aplicacao / alunos.alunos) },
                    { titulo: "Quantidade de alunos", valor: textoInteiro(alunos.alunos) },
                  ]
                : undefined
            }
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={sumario}
        className="md:col-span-6"
        titulo="Limite constitucional"
      >
        {(sumario) => (
          <CartaoLimite
            largura={6}
            titulo="Limite constitucional"
            descricao="A Constituição Federal estabelece que o estado deve aplicar o limite mínimo de 25% da receita resultante de impostos, incluídas as transferências constitucionais, para a manutenção e desenvolvimento do ensino."
            percentual={sumario?.aplicacaoPercentual}
            tipo="minimo"
            limite={25}
            base="da receita"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={mensal}
        className="md:col-span-6"
        titulo="Evolução mensal da aplicação em Educação"
        altura="250px"
      >
        {(mensal) => (
          <CartaoSerie
            titulo="Evolução mensal da aplicação em Educação"
            descricao="Evolução dos recursos aplicados em educação nos últimos 12 meses."
            dados={mensal?.aplicacao}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={mensal}
        className="md:col-span-6"
        titulo="Evolução percentual mensal da aplicação em Educação"
        altura="250px"
      >
        {(mensal) => (
          <CartaoSerie
            titulo="Evolução percentual mensal da aplicação em Educação"
            descricao="Evolução, em percentuais, dos recursos aplicados em educação nos últimos 12 meses."
            dados={mensal?.percentual}
            formato="percentual"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={anual}
        className="md:col-span-6"
        titulo="Evolução da aplicação em Educação"
        altura="250px"
      >
        {(anual) => (
          <CartaoSerie
            titulo="Evolução da aplicação em Educação"
            descricao="Evolução dos recursos aplicados em educação nos últimos exercícios."
            dados={anual?.aplicacao}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={anual}
        className="md:col-span-6"
        titulo="Evolução percentual da aplicação em Educação"
        altura="250px"
      >
        {(anual) => (
          <CartaoSerie
            titulo="Evolução percentual da aplicação em Educação"
            descricao="Evolução, em percentuais, dos recursos aplicados em educação nos últimos exercícios."
            dados={anual?.percentual}
            formato="percentual"
          />
        )}
      </CarregarCard>
      <Aviso>
        Para informações sobre escolas, matrículas e profissionais da educação
        acesse as áreas temáticas do painel.
      </Aviso>
    </Pagina>
  );
}
