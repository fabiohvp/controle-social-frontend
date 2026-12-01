import CardSkeleton from "@/components/loading/CardSkeleton";
import CarregarCard from "@/components/loading/CarregarCard";
import DashboardLayout from "@/components/layout/dashboard/DashboardLayout";
import { ENV } from "@/shared/env";
import { getCodigoMunicipio, getMunicipios } from "@/shared/municipio";
import { MultiSerie } from "@/types/Serie";
import BarraLateralObrigacaoEnvio from "../../../_components/BarraLateralObrigacaoEnvio";
import BreadcrumbMonitoramento from "./BreadcrumbMonitoramento";
import { MonitoramentoPageProps } from "./routes";
import MonitoramentoConteudo, {
  IndicadorProvidencia,
  ProvidenciaItem,
  QuantidadesDeliberacoes,
  ResultadoProvidenciaTotalItem,
} from "../_components/MonitoramentoConteudo";

async function getMonitoramentoData(
  ano: string,
  tipoEsferaAdministrativa: string,
  municipioRaw?: string | string[]
) {
  const isEstado = tipoEsferaAdministrativa === "estado";
  const abaSelecionada = isEstado ? "estado" : "municipios";
  const municipio = Array.isArray(municipioRaw) ? municipioRaw[0] : municipioRaw;

  let idEsferaAdministrativa = "Todos";
  if (!isEstado && municipio && municipio !== "todos") {
    const municipios = await getMunicipios();
    const codigo = getCodigoMunicipio(municipios, municipio);
    if (codigo) {
      idEsferaAdministrativa = String(Number(codigo));
    }
  }

  try {
    const base = `${ENV.apiUrl}/PrestacaoContaControllers/EsferaAdministrativa`;
    const query = `anoExercicio=${ano}&abaSelecionada=${abaSelecionada}&idEsferaAdministrativa=${idEsferaAdministrativa}&v=${ENV.apiVersion}`;

    const [quantidadesRes, totalRes, indicadorRes, evolucaoRes, tabelaRes] = await Promise.all([
      fetch(`${base}/GetQuantidadesDeliberacoes?${query}`),
      fetch(`${base}/GetResultadoProvidenciaTotal?${query}`),
      fetch(`${base}/GetIndicadorProvidencia?${query}`),
      fetch(`${base}/GetResultadoProvidencia?${query}`),
      fetch(`${base}/GetModalProvidencia?${query}`),
    ]);

    const [quantidades, totalSituacao, indicador, evolucao, providencias] = await Promise.all([
      quantidadesRes.ok ? ((await quantidadesRes.json()) as QuantidadesDeliberacoes) : null,
      totalRes.ok ? ((await totalRes.json()) as ResultadoProvidenciaTotalItem[]) : null,
      indicadorRes.ok ? ((await indicadorRes.json()) as IndicadorProvidencia) : null,
      evolucaoRes.ok ? ((await evolucaoRes.json()) as MultiSerie) : null,
      tabelaRes.ok ? ((await tabelaRes.json()) as ProvidenciaItem[]) : null,
    ]);

    return { quantidades, totalSituacao, indicador, evolucao, providencias };
  } catch {
    return {
      quantidades: null,
      totalSituacao: null,
      indicador: null,
      evolucao: null,
      providencias: null,
    };
  }
}

export default async function Page({
  params,
}: {
  params: Promise<MonitoramentoPageProps>;
}) {
  const resolvedParams = await params;
  // sem await: o conteúdo mostra skeletons por card até os dados chegarem
  const dados = getMonitoramentoData(
    resolvedParams.ano,
    resolvedParams.tipoEsferaAdministrativa,
    resolvedParams.municipio
  );
  const municipio = Array.isArray(resolvedParams.municipio)
    ? resolvedParams.municipio[0]
    : resolvedParams.municipio;
  const getCumprimento = (indicador: Awaited<typeof dados>["indicador"]) =>
    resolvedParams.tipoEsferaAdministrativa === "estado"
      ? { noAno: null, todosAnos: indicador?.valorEstadoTodosAnos ?? null }
      : municipio && municipio !== "todos"
      ? {
          noAno: indicador?.valorMunicipioNoAno ?? null,
          todosAnos: indicador?.valorMunicipioTodosAnos ?? null,
        }
      : {
          noAno: indicador?.mediaMunicipioNoAno ?? null,
          todosAnos: indicador?.mediaMunicipiosTodosAnos ?? null,
        };

  return (
    <DashboardLayout
      barraLateral={BarraLateralObrigacaoEnvio}
      className="gap-2 p-2"
      itensBreadcrumb={BreadcrumbMonitoramento}
    >
      <CarregarCard
        dados={dados}
        fallback={
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <CardSkeleton altura="200px" />
            <CardSkeleton altura="200px" />
            <CardSkeleton altura="250px" className="md:col-span-2" />
            <CardSkeleton altura="300px" className="md:col-span-2" />
          </div>
        }
      >
        {({ quantidades, totalSituacao, indicador, evolucao, providencias }) => (
          <MonitoramentoConteudo
            ano={resolvedParams.ano}
            cumprimento={getCumprimento(indicador)}
            quantidades={quantidades}
            totalSituacao={totalSituacao}
            evolucao={evolucao}
            providencias={providencias}
          />
        )}
      </CarregarCard>
    </DashboardLayout>
  );
}
