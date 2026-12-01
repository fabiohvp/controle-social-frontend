import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { formatCurrency } from "@/formatters/number";
import { PrevidenciaProps, getDadosPrevidenciaEnte } from "../previdenciaApi";
import TabelaContribuicoes, { ContribuicoesApi } from "../TabelaContribuicoes";
import CarregarCard from "@/components/loading/CarregarCard";

type GraficosContribuicao = {
  patronalSuplementar?: unknown;
  tabelaContribuicao?: ContribuicoesApi;
};

export default function ContribuicoesPrevidenciarias(props: PrevidenciaProps) {
  // sem await: o card mostra o próprio skeleton até os dados chegarem
  const graficos = getDadosPrevidenciaEnte<GraficosContribuicao>(
    props,
    "GetGraficosContribuicaoPrevidenciaria"
  );
  const normal = getDadosPrevidenciaEnte<ContribuicoesApi>(props, "GetContribuicaoNormal");
  const suplementar = getDadosPrevidenciaEnte<ContribuicoesApi>(
    props,
    "GetContribuicaoSuplementar"
  );

  return (
    <div className="flex flex-col gap-4" id="contribuicoes-previdenciarias">
      <CarregarCard
        dados={Promise.all([graficos, normal, suplementar])}
        titulo="Contribuições Previdenciárias Patronais"
        altura="300px"
      >
        {([graficos, normal, suplementar]) => (
          <PanelWithDescription
            titulo="Contribuições Previdenciárias Patronais"
            descricao="Os órgãos do município realizam despesas ao fazerem contribuições para o Regime Próprio de Previdência, que podem ser patronais ou suplementares. Por outro lado, para o instituto de previdência esses valores representam receitas. Os dados exibidos neste painel são declaratórios, tendo como fonte as remessas enviadas e homologadas por meio do sistema CidadES-PCM e CidadES-Folha."
          >
            <div className="flex flex-col gap-6">
              <div>
                <h4 className="font-semibold text-sm text-gray-700 mb-2 border-b pb-1">
                  Contribuição Normal
                </h4>
                <TabelaContribuicoes dados={normal ?? graficos?.tabelaContribuicao ?? null} />
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-700 mb-2 border-b pb-1">
                  Contribuição Suplementar
                </h4>
                <TabelaContribuicoes dados={suplementar ?? null} />
              </div>
            </div>
          </PanelWithDescription>
        )}
      </CarregarCard>
    </div>
  );
}
