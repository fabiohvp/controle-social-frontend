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

/* Site oficial: Estado > Gestão fiscal > Limites com saúde (Saude$3) */

type Sumario = {
  aplicacao: number;
  aplicacaoPercentual: number | null;
  aplicacaoPerCapita: number;
  populacao: number;
};
type Grafico = { aplicacao: SerieItem[]; percentual: SerieItem[] };

export default async function Page({
  params,
}: {
  params: Promise<EstadoPageProps>;
}) {
  const { ano } = await params;
  const anoExercicio = Number(ano);
  const get = <T,>(metodo: string) =>
    getDadosEstado<T>(anoExercicio, `Saude/${metodo}`);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const sumario = get<Sumario>("GetSumario");
  const mensal = get<Grafico>("GetGraficosEvolucaoMensalSaude");
  const anual = get<Grafico>("GetGraficosEvolucaoAnualAplicacao");

  return (
    <Pagina>
      <CarregarCard
        dados={sumario}
        className="md:col-span-6"
        titulo="Aplicação"
        altura="140px"
      >
        {(sumario) => (
          <CartaoValor
            largura={6}
            titulo="Aplicação"
            descricao="Este é o valor aplicado em saúde, com recursos próprios ( impostos e transferências)."
            valor={sumario?.aplicacao}
            ano={anoExercicio}
            secundarios={
              sumario
                ? [
                    { titulo: "Aplicação per capita", valor: textoMoeda(sumario.aplicacaoPerCapita) },
                    { titulo: "População", valor: textoInteiro(sumario.populacao) },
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
            descricao="A Constituição Federal estabelece que o estado deve aplicar o limite mínimo de 12% da soma dos recursos de impostos e transferências constitucionais em ações e serviços públicos de saúde."
            percentual={sumario?.aplicacaoPercentual}
            tipo="minimo"
            limite={12}
            base="da receita"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={mensal}
        className="md:col-span-6"
        titulo="Evolução mensal da aplicação em Saúde"
        altura="250px"
      >
        {(mensal) => (
          <CartaoSerie
            titulo="Evolução mensal da aplicação em Saúde"
            descricao="Evolução dos recursos aplicados em saúde nos últimos 12 meses."
            dados={mensal?.aplicacao}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={mensal}
        className="md:col-span-6"
        titulo="Evolução percentual mensal da aplicação em Saúde"
        altura="250px"
      >
        {(mensal) => (
          <CartaoSerie
            titulo="Evolução percentual mensal da aplicação em Saúde"
            descricao="Evolução, em percentuais, dos recursos aplicados em saúde nos últimos 12 meses."
            dados={mensal?.percentual}
            formato="percentual"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={anual}
        className="md:col-span-6"
        titulo="Evolução do limite constitucional mínimo aplicado em Saúde"
        altura="250px"
      >
        {(anual) => (
          <CartaoSerie
            titulo="Evolução do limite constitucional mínimo aplicado em Saúde"
            descricao="Evolução dos recursos aplicados em saúde nos últimos exercícios."
            dados={anual?.aplicacao}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={anual}
        className="md:col-span-6"
        titulo="Evolução percentual do limite constitucional mínimo aplicado em Saúde"
        altura="250px"
      >
        {(anual) => (
          <CartaoSerie
            titulo="Evolução percentual do limite constitucional mínimo aplicado em Saúde"
            descricao="Evolução, em percentuais, dos recursos aplicados em saúde nos últimos exercícios."
            dados={anual?.percentual}
            formato="percentual"
          />
        )}
      </CarregarCard>
      <Aviso>
        Para conhecer maiores informações sobre estabelecimentos, leitos,
        equipamentos, gastos e planos municipais de saúde acesse as áreas
        temáticas do painel.
      </Aviso>
    </Pagina>
  );
}
