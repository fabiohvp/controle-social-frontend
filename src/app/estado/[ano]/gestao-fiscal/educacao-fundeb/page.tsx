import { EstadoPageProps } from "@/app/estado/[ano]/routes";
import { formatFloat } from "@/formatters/number";
import { MultiSerie, SerieItem } from "@/types/Serie";
import { getDadosEstado, getDadosMunicipioNoEstado } from "../../_gestao/api";
import {
  CartaoDonut,
  CartaoLimite,
  CartaoMulti,
  CartaoSerie,
  CartaoValores,
  Pagina,
} from "../../_gestao/Cartoes";
import CarregarCard from "@/components/loading/CarregarCard";

/* Site oficial: Estado > Gestão fiscal > Educação - FUNDEB (EducacaoFundeb) */

type DadosFundeb = {
  receitaArrecadadaFUNDEB: number;
  aplicacaoDestinadaFUNDEB: number;
  aplicacaoMagisterio: number;
  aplicacaoPercentualMagisterio: number | null;
};
type Composicao = { name: string; value: number }[];

function getDestinadoRecebido(dados: DadosFundeb | null) {
  const destinado = dados?.aplicacaoDestinadaFUNDEB;
  const recebido = dados?.receitaArrecadadaFUNDEB;
  const diferenca =
    destinado && recebido !== undefined
      ? ((recebido - destinado) / destinado) * 100
      : null;
  return { destinado, recebido, diferenca };
}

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
  const dados = get<DadosFundeb>("GetDadosFundebEstado");
  const destinada = getDadosMunicipioNoEstado<Composicao>(
      anoExercicio,
      "Receita/GetComposicaoReceitaDestinadaFundeb"
    );
  const arrecadada = getDadosMunicipioNoEstado<Composicao>(
      anoExercicio,
      "Receita/GetComposicaoReceitaArrecadadaFundeb"
    );
  const evolucaoAnual = get<MultiSerie>("GetGraficosEvolucaoAnualFundeb");
  const magisterio = get<SerieItem[]>("GetGraficosEvolucaoAnualAplicacaoMagisterio");

  // a partir de 2021 o mínimo para profissionais da educação básica passou de 60% para 70%
  const minimo = anoExercicio < 2021 ? 60 : 70;

  return (
    <Pagina>
      <CarregarCard
        dados={dados}
        className="md:col-span-4"
        titulo="FUNDEB - Destinado x Recebido"
        altura="140px"
      >
        {(dados) => {
          const { destinado, recebido, diferenca } = getDestinadoRecebido(dados);
          return (
          <CartaoValores
            titulo="FUNDEB - Destinado x Recebido"
            itens={[
              { rotulo: "Destinado", valor: destinado },
              { rotulo: "Recebido", valor: recebido },
            ]}
            ano={anoExercicio}
            rodape={
              diferenca !== null &&
              `Recebeu ${formatFloat(Math.abs(diferenca))}% ${diferenca >= 0 ? "a mais" : "a menos"}`
            }
          />
          );
        }}
      </CarregarCard>
      <CarregarCard
        dados={destinada}
        className="md:col-span-4"
        titulo="Recursos destinados ao FUNDEB"
      >
        {(destinada) => (
          <CartaoDonut
            titulo="Recursos destinados ao FUNDEB"
            dados={destinada}
            ano={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={arrecadada}
        className="md:col-span-4"
        titulo="Recursos recebidos do FUNDEB"
      >
        {(arrecadada) => (
          <CartaoDonut
            titulo="Recursos recebidos do FUNDEB"
            dados={arrecadada}
            ano={anoExercicio}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={evolucaoAnual}
        className="md:col-span-8"
        titulo="FUNDEB - Evolução anual do Estado"
        altura="250px"
      >
        {(evolucaoAnual) => (
          <CartaoMulti
            largura={8}
            titulo="FUNDEB - Evolução anual do Estado"
            descricao="Este é o valor aplicado em manutenção e desenvolvimento do ensino, exceto o gasto com remuneração de professores."
            dados={evolucaoAnual}
            tipos={["bar", "bar"]}
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={dados}
        className="md:col-span-4"
        titulo="Fundeb - Profissionais Educação Básica"
      >
        {(dados) => (
          <CartaoLimite
            titulo="Fundeb - Profissionais Educação Básica"
            descricao="Até 2020 a Constituição Federal estabelecia que pelo menos 60% do Fundeb devem ser destinados ao pagamento de profissionais da educação básica que estão em atividade dentro da escola, tais como professores, coordenadores e diretores. A partir de 2021, o percentual passou a ser de 70%."
            percentual={dados?.aplicacaoPercentualMagisterio}
            tipo="minimo"
            limite={minimo}
            base="do FUNDEB"
          />
        )}
      </CarregarCard>
      <CarregarCard
        dados={magisterio}
        className="md:col-span-12"
        titulo="Evolução anual da aplicação profissionais da educação básica"
        altura="250px"
      >
        {(magisterio) => (
          <CartaoSerie
            largura={12}
            titulo="Evolução anual da aplicação profissionais da educação básica"
            descricao="Evolução do percentual de aplicação dos recursos recebidos do FUNDEB, em pagamento de profissionais da educação básica que estão em atividade dentro da escola, tais como professores, coordenadores e diretores."
            dados={magisterio}
            formato="percentual"
          />
        )}
      </CarregarCard>
    </Pagina>
  );
}
