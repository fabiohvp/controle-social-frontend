import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { formatInt } from "@/formatters/number";
import { ENV } from "@/shared/env";
import { MultiSerie } from "@/types/Serie";
import { FaHeartbeat, FaUserFriends, FaUserGraduate, FaUserShield } from "react-icons/fa";
import { PrevidenciaProps, getDadosPrevidencia } from "../previdenciaApi";
import GaugeSituacao, { FAIXAS_ATIVOS_INATIVOS } from "./GaugeSituacao";
import SeguradosTabs, { EstatisticaItem, TempoFaltante } from "./SeguradosTabs";
import CarregarCard from "@/components/loading/CarregarCard";

type DadosSegurados = {
  servidores?: EstatisticaItem | { quantidade: number } | number;
  aposentados?: EstatisticaItem | { quantidade: number } | number;
  pensionistas?: EstatisticaItem | { quantidade: number } | number;
  relacaoAtivosInativos?: number | null;
  evolucaoBeneficiarios?: MultiSerie;
  evolucaoTipoAposentadoria?: MultiSerie;
};

/** `PrevidenciaBeneficiarioEstatistica`: até 2019, dados da avaliação atuarial por tipo (Comum, Professor) */
type EstatisticaTipoBeneficiario = {
  descricao: string;
  valores: {
    idadeMediaHomem: number | null;
    idadeMediaMulher: number | null;
    idadeMediaProjetadaHomem: number | null;
    idadeMediaProjetadaMulher: number | null;
  };
};

/** Cores do site oficial (`Cores.Vermelho`, `LaranjaPastel`, `PadraoNivel4`) */
const CORES_BENEFICIARIOS = ["#C0392B", "#F4B351", "#607D8B"];
/** `Cores.AzulTwitter`, `LaranjaPastel`, `PadraoNivel4`, `PadraoNivel3` */
const CORES_TIPO_APOSENTADORIA = ["#55ACEE", "#F4B351", "#607D8B", "#8AA2AD"];

/** Até 2019 os segurados vinham da avaliação atuarial (com idade projetada) */
const ANO_INICIO_FOLHA = 2020;

async function getSegurados(esfera: PrevidenciaProps["esfera"], codigoUG: string, ano: number) {
  try {
    let url: string;
    if (esfera.tipo === "estado" && codigoUG.includes("500E29")) {
      url = `${ENV.apiUrl}/FolhaPagamentoControllers/FolhaPagamento/GetGraficosSeguradosMilitares?anoExercicio=${ano}&codigoUnidadeGestora=${codigoUG}&mes=12&v=${ENV.apiVersion}`;
    } else {
      url = `${ENV.apiUrl}/MunicipioControllers/Previdencia/GetGraficosSegurados?codigoUnidadeGestora=${codigoUG}&anoReferencia=${ano}&mesUltimoEnvio=12&v=${ENV.apiVersion}`;
    }
    const res = await fetch(url);
    if (!res.ok) return null;
    return (await res.json()) as DadosSegurados;
  } catch {
    return null;
  }
}

/** Tempo médio faltante = idade média projetada - idade média (média entre homens e mulheres), como no site oficial */
function getTempoFaltante(estatisticas: EstatisticaTipoBeneficiario[] | null): TempoFaltante[] {
  return (estatisticas ?? []).flatMap(({ descricao, valores }) => {
    const projetada =
      ((valores.idadeMediaProjetadaHomem ?? 0) + (valores.idadeMediaProjetadaMulher ?? 0)) / 2;
    const atual = ((valores.idadeMediaHomem ?? 0) + (valores.idadeMediaMulher ?? 0)) / 2;
    const valor = projetada - atual;
    return valor > 0 ? [{ descricao, valor }] : [];
  });
}

function getValor(val: EstatisticaItem | { quantidade: number } | number | undefined): number {
  if (val === undefined || val === null) return 0;
  if (typeof val === "number") return val;
  if (typeof val.quantidade === "number") return val.quantidade;
  if (val.quantidade && typeof val.quantidade === "object" && "series" in val.quantidade) {
    const ms = val.quantidade as MultiSerie;
    if (ms.series?.length) {
      return ms.series.reduce((acc, s) => {
        const lastVal = s.values?.[s.values.length - 1] ?? 0;
        return acc + lastVal;
      }, 0);
    }
  }
  return 0;
}

function getResumo(dados: DadosSegurados | null) {
  const ativos = getValor(dados?.servidores);
  const aposentados = getValor(dados?.aposentados);
  const pensionistas = getValor(dados?.pensionistas);
  const totalInativos = aposentados + pensionistas;
  const relacao =
    typeof dados?.relacaoAtivosInativos === "number"
      ? dados.relacaoAtivosInativos
      : totalInativos > 0
        ? ativos / totalInativos
        : null;
  return { ativos, aposentados, pensionistas, relacao };
}

export default function Segurados(props: PrevidenciaProps) {
  const { esfera, anoExercicio, codigoUnidadeGestora } = props;
  const isMilitares = esfera.tipo === "estado" && codigoUnidadeGestora.includes("500E29");
  const anterior2020 = !isMilitares && anoExercicio < ANO_INICIO_FOLHA;

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const dados = getSegurados(esfera, codigoUnidadeGestora, anoExercicio);
  const resumo = dados.then(getResumo);
  const estatisticas = anterior2020
    ? getDadosPrevidencia<EstatisticaTipoBeneficiario[]>(
        "PrevidenciaBeneficiarioEstatistica/GetEstatisticaPrevidenciaPorTipoBeneficiario",
        { anoExercicio, tipoBeneficiario: 1, codigoUnidadeGestora }
      )
    : Promise.resolve(null);

  const labels: [string, string, string] = isMilitares
    ? ["Militares", "Reservistas/Reformados", "Pensionistas"]
    : ["Servidores", "Aposentados", "Pensionistas"];

  return (
    <div className="flex flex-col gap-4" id="segurados-rpps">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <CarregarCard
          dados={resumo}
          className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3"
          altura="60px"
        >
          {({ ativos, aposentados, pensionistas, relacao }) => (
            <div className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                <FaUserGraduate className="text-xl" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-semibold uppercase">
                  Servidores Ativos
                </div>
                <div className="text-2xl font-bold text-gray-800">{formatInt(ativos)}</div>
              </div>
            </div>
          )}
        </CarregarCard>

        <CarregarCard
          dados={resumo}
          className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3"
          altura="60px"
        >
          {({ ativos, aposentados, pensionistas, relacao }) => (
            <div className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-full">
                <FaUserShield className="text-xl" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-semibold uppercase">
                  Aposentados
                </div>
                <div className="text-2xl font-bold text-gray-800">{formatInt(aposentados)}</div>
              </div>
            </div>
          )}
        </CarregarCard>

        <CarregarCard
          dados={resumo}
          className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3"
          altura="60px"
        >
          {({ ativos, aposentados, pensionistas, relacao }) => (
            <div className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-full">
                <FaHeartbeat className="text-xl" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-semibold uppercase">
                  Pensionistas
                </div>
                <div className="text-2xl font-bold text-gray-800">{formatInt(pensionistas)}</div>
              </div>
            </div>
          )}
        </CarregarCard>

        <CarregarCard
          dados={resumo}
          className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3"
          altura="60px"
        >
          {({ ativos, aposentados, pensionistas, relacao }) => (
            <div className="p-4 bg-white border border-gray-200 rounded shadow-sm flex items-center gap-3">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full">
                <FaUserFriends className="text-xl" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-semibold uppercase">
                  Relação Ativos / Inativos
                </div>
                <div className="text-2xl font-bold text-indigo-700">
                  {relacao !== null ? relacao.toFixed(2) : "-"}
                </div>
              </div>
            </div>
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <CarregarCard
          dados={dados}
          titulo="Evolução de beneficiários"
          altura="250px"
        >
          {(dados) => dados?.evolucaoBeneficiarios && (
            <PanelWithDescription
              titulo="Evolução de beneficiários"
              descricao="Evolução anual do número de servidores ativos, aposentados e pensionistas vinculados ao RPPS."
            >
              <MultiSeriesChart
                dados={dados.evolucaoBeneficiarios}
                tipos={["line", "line", "line"]}
                cores={CORES_BENEFICIARIOS}
                formato="numero"
              />
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={dados}
          titulo="Evolução por tipo de aposentadoria"
          altura="250px"
        >
          {(dados) => dados?.evolucaoTipoAposentadoria && (
            <PanelWithDescription
              titulo="Evolução por tipo de aposentadoria"
              descricao="Distribuição de servidores aposentados por tipo de benefício (aposentadoria compulsória, aposentadoria por idade, aposentadoria por invalidez e aposentadoria por tempo de contribuição)."
            >
              <MultiSeriesChart
                dados={dados.evolucaoTipoAposentadoria}
                tipos={["line", "line", "line", "line"]}
                cores={CORES_TIPO_APOSENTADORIA}
                formato="numero"
              />
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={resumo}
          titulo="Relação entre ativos e inativos"
          altura="250px"
        >
          {({ ativos, aposentados, pensionistas, relacao }) => (
            <PanelWithDescription
              titulo="Relação entre ativos e inativos"
              descricao={
                <>
                  Os RPPS de cada grupo foram qualificados no que se refere à
                  relação existente entre o número total de servidores ativos e o
                  número total de aposentados e pensionistas, conforme as seguintes
                  faixas de “Situação”:
                  <br />
                  <b>a) Crítico (até 3,0)</b>: para cada aposentado ou pensionista
                  existem no máximo 3 servidores ativos.
                  <br />
                  <b>b) Preocupante (mais de 3,0 até 5,0)</b>: entre 3 e 5
                  servidores ativos.
                  <br />
                  <b>c) Razoável (mais de 5,0 até 10,0)</b>: entre 5 e 10
                  servidores ativos.
                  <br />
                  <b>d) Confortável (mais de 10,0)</b>: mais de 10 servidores
                  ativos.
                </>
              }
            >
              <GaugeSituacao valor={relacao} faixas={FAIXAS_ATIVOS_INATIVOS} />
            </PanelWithDescription>
          )}
        </CarregarCard>
      </div>

      <CarregarCard
        dados={Promise.all([dados, estatisticas])}
        altura="300px"
      >
        {([dados, estatisticas]) => (
          <SeguradosTabs
            labels={labels}
            servidores={dados?.servidores as EstatisticaItem}
            aposentados={dados?.aposentados as EstatisticaItem}
            pensionistas={dados?.pensionistas as EstatisticaItem}
            exibirProjecaoAposentadoria={anterior2020}
            tempoFaltante={getTempoFaltante(estatisticas)}
          />
        )}
      </CarregarCard>
    </div>
  );
}
