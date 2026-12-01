import SingleSeriesChart from "@/components/charts/SingleSeriesChart";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import {
  PrevidenciaProps,
  getDadosPrevidencia,
  getMetodoEsfera,
} from "@/components/previdencia/previdenciaApi";
import MoneyValue from "@/components/values/MoneyValue";
import { SerieItem } from "@/types/Serie";
import CarregarCard from "@/components/loading/CarregarCard";

type Total = { ano: number; valor: number; descricao: string }[];

const GRAFICOS_EVOLUCAO = [
  {
    titulo: "recursos financeiros",
    descricao:
      "saldo de disponibilidades financeiras e ativos garantidores destinados ao pagamento de benefícios previdenciários.",
    metodo: "RecursosFinanceiros",
  },
  {
    titulo: "créditos e valores a receber de curto prazo",
    descricao:
      "saldo de créditos previdenciários a receber no curto prazo, envolvendo créditos previdenciários em geral e/ou créditos previdenciários parcelados.",
    metodo: "AtivosCurtoPrazo",
  },
  {
    titulo: "créditos e valores a receber de longo prazo",
    descricao:
      "saldo de créditos previdenciários a receber no longo prazo, envolvendo créditos previdenciários em geral e/ou créditos previdenciários parcelados.",
    metodo: "AtivosLongoPrazo",
  },
];

/** Previdência > Patrimônio. A API de patrimônio é a mesma para município e Estado (só muda a UG) */
export default function Patrimonio({
  esfera,
  anoExercicio,
  codigoUnidadeGestora,
}: PrevidenciaProps) {
  const params = { anoExercicio, codigoUnidadeGestora };
  const get = <T,>(metodo: string, extras = {}) =>
    getDadosPrevidencia<T>(`Patrimonio/${getMetodoEsfera(esfera, metodo)}`, {
      ...params,
      ...extras,
    });

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const totais = Promise.all([
    get<Total>("GetComposicaoAtivoTotal", { quantidade: 0 }),
    get<Total>("GetComposicaoPassivoTotal", { quantidade: 0 }),
  ]).then(([ativoTotal, passivoTotal]) => ({
    valorAtivos: ativoTotal?.[1] ? -1 * ativoTotal[1].valor : null,
    valorPassivos: passivoTotal?.[1]?.valor ?? null,
  }));
  const ativos = get<SerieItem[]>("GetComposicaoAtivoSingleseries", { quantidade: 3 });
  const passivos = get<SerieItem[]>("GetComposicaoPassivoSingleseries", {
    quantidade: 3,
  });
  const evolucoes = GRAFICOS_EVOLUCAO.map(({ metodo }) => ({
    anual: get<SerieItem[]>(`GetEvolucaoAnual${metodo}Singleseries`),
    mensal: get<SerieItem[]>(`GetEvolucaoMensal${metodo}Singleseries`),
  }));

  return (
    <div className="grid grid-cols-1 gap-2 lg:grid-cols-12" id="patrimonio-previdencia">
      <CarregarCard
        dados={totais}
        className="lg:col-span-2"
        titulo="Ativos e Passivos"
        altura="150px"
      >
        {({ valorAtivos, valorPassivos }) => (
          <PanelWithDescription
            className="lg:col-span-2"
            titulo="Ativos e Passivos"
            descricao="Totais dos recursos (ativos) e das obrigações (passivos + patrimônio líquido)."
            bodyProps={{ className: "center flex-col gap-2 text-center" }}
          >
            <MoneyValue valor={valorAtivos} ano={anoExercicio} />
            <span className="text-sm">(ativos)</span>
            <hr className="w-full" />
            <MoneyValue valor={valorPassivos} ano={anoExercicio} />
            <span className="text-sm">(passivos)</span>
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={ativos}
        className="lg:col-span-5"
        titulo="Composição dos ativos"
        altura="250px"
      >
        {(ativos) => (
          <PanelWithDescription
            className="lg:col-span-5"
            titulo="Composição dos ativos"
            descricao="Composição dos recursos previdenciários por tipo de ativo."
          >
            <SingleSeriesChart dados={ativos} tipo="bar" negativoVermelho />
          </PanelWithDescription>
        )}
      </CarregarCard>
      <CarregarCard
        dados={passivos}
        className="lg:col-span-5"
        titulo="Composição dos passivos"
        altura="250px"
      >
        {(passivos) => (
          <PanelWithDescription
            className="lg:col-span-5"
            titulo="Composição dos passivos"
            descricao="Composição das obrigações previdenciárias por tipo de passivo."
          >
            <SingleSeriesChart dados={passivos} tipo="bar" negativoVermelho />
          </PanelWithDescription>
        )}
      </CarregarCard>
      {GRAFICOS_EVOLUCAO.flatMap(({ titulo, descricao }, indice) => [
        <CarregarCard
          key={`${titulo}-anual`}
          dados={evolucoes[indice].anual}
          className="lg:col-span-6"
          titulo={`Evolução anual dos ${titulo}`}
          altura="250px"
        >
          {(anual) => (
            <PanelWithDescription
              className="lg:col-span-6"
              titulo={`Evolução anual dos ${titulo}`}
              descricao={`Evolução anual do ${descricao}`}
            >
              <SingleSeriesChart dados={anual} />
            </PanelWithDescription>
          )}
        </CarregarCard>,
        <CarregarCard
          key={`${titulo}-mensal`}
          dados={evolucoes[indice].mensal}
          className="lg:col-span-6"
          titulo={`Evolução mensal dos ${titulo}`}
          altura="250px"
        >
          {(mensal) => (
            <PanelWithDescription
              className="lg:col-span-6"
              titulo={`Evolução mensal dos ${titulo}`}
              descricao={`Evolução mensal do ${descricao}`}
            >
              <SingleSeriesChart dados={mensal} />
            </PanelWithDescription>
          )}
        </CarregarCard>,
      ])}
    </div>
  );
}
