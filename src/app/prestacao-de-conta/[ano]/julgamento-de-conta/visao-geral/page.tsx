import DoughnutChart, { DoughnutChartItem } from "@/components/charts/DoughnutChart";
import MultiSeriesChart from "@/components/charts/MultiSeriesChart";
import DashboardLayout from "@/components/layout/dashboard/DashboardLayout";
import AlertPanel from "@/components/panel/AlertPanel";
import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { ENV } from "@/shared/env";
import { COLOR } from "@/theme/colors";
import { MultiSerie } from "@/types/Serie";
import { JulgamentoDeContaPageProps } from "../routes";
import Link from "next/link";
import BreadcrumbVisaoGeral from "./BreadcrumbVisaoGeral";
import CarregarCard from "@/components/loading/CarregarCard";

type JulgamentoCamara = {
  nome: string;
  link: string;
  quantidade: number;
  quantidadeAprovada: number;
  quantidadeReprovada: number;
};

const temDados = (itens: DoughnutChartItem[]) => itens.some((i) => i.value > 0);

async function getJulgamentoCamaras(ano: number) {
  try {
    const res = await fetch(
      `${ENV.apiUrl}/PrestacaoContaControllers/JulgamentoConta/GetJulgamentoCamaras?anoExercicio=${ano}`
    );
    return res.ok ? ((await res.json()) as JulgamentoCamara[]) : [];
  } catch {
    return [];
  }
}

/** "/prestacaoConta/julgamentoConta/2025/municipio/vitoria" -> rota nova */
function linkCamara(link: string, ano: number) {
  const municipio = link.split("/").pop();
  return `/prestacao-de-conta/${ano}/julgamento-de-conta/${municipio}`;
}

async function getDadosJulgamento(ano: number) {
  try {
    const base = `${ENV.apiUrl}/PrestacaoContaControllers/JulgamentoConta`;
    const [
      resTiposVotos,
      resSituacaoConta,
      resPrazo,
      resEvolucaoJulgamento,
      resEvolucaoApreciada,
    ] = await Promise.all([
      fetch(`${base}/GetQuantidadeVotoAbertoFechadoContaNaoJulgada?anoExercicio=${ano}`),
      fetch(`${base}/GetQuantidadeSituacaoConta?anoExercicio=${ano}`),
      fetch(`${base}/GetSituacaoPrazoJulgamento?anoExercicio=${ano}`),
      fetch(`${base}/GetEvolucaoAnualSituacaoConta?anoExercicio=${ano}`),
      fetch(`${base}/GetEvolucaoAnualSituacaoContaApreciada?anoExercicio=${ano}`),
    ]);

    const [
      tiposVotos,
      situacaoContas,
      prazoJulgamentos,
      evolucaoSituacaoConta,
      evolucaoSituacaoContaApreciada,
    ] = await Promise.all([
      resTiposVotos.ok ? ((await resTiposVotos.json()) as DoughnutChartItem[]) : [],
      resSituacaoConta.ok ? ((await resSituacaoConta.json()) as DoughnutChartItem[]) : [],
      resPrazo.ok ? ((await resPrazo.json()) as DoughnutChartItem[]) : [],
      resEvolucaoJulgamento.ok ? ((await resEvolucaoJulgamento.json()) as MultiSerie) : null,
      resEvolucaoApreciada.ok ? ((await resEvolucaoApreciada.json()) as MultiSerie) : null,
    ]);

    return {
      tiposVotos,
      situacaoContas,
      prazoJulgamentos,
      evolucaoSituacaoConta,
      evolucaoSituacaoContaApreciada,
    };
  } catch {
    return {
      tiposVotos: [],
      situacaoContas: [],
      prazoJulgamentos: [],
      evolucaoSituacaoConta: null,
      evolucaoSituacaoContaApreciada: null,
    };
  }
}

export default async function Page({
  params,
}: {
  params: Promise<JulgamentoDeContaPageProps>;
}) {
  const resolvedParams = await params;
  const ano = Number(resolvedParams.ano);

  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const dados = getDadosJulgamento(ano);
  const tiposVotos = dados.then((d) => d.tiposVotos);
  const situacaoContas = dados.then((d) => d.situacaoContas);
  const prazoJulgamentos = dados.then((d) => d.prazoJulgamentos);
  const evolucaoSituacaoConta = dados.then((d) => d.evolucaoSituacaoConta);
  const evolucaoSituacaoContaApreciada = dados.then(
    (d) => d.evolucaoSituacaoContaApreciada
  );
  const camaras = getJulgamentoCamaras(ano);

  return (
    <DashboardLayout
      className="gap-4 p-4 flex flex-col"
      itensBreadcrumb={BreadcrumbVisaoGeral}
    >
      <AlertPanel type="info">
        O Tribunal de Contas emite parecer prévio, documento que contém a
        análise técnica sobre a Prestação de Contas Anual dos chefes do poder
        executivo, opinando pela aprovação ou não das contas do Prefeito
        Municipal ou do Governador. Cabe então ao poder legislativo respectivo
        julgar as contas, seguindo ou não o parecer prévio, conforme artigo 31
        da Constituição Federal.
      </AlertPanel>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CarregarCard
          dados={tiposVotos}
          titulo="Tipos de votos nas câmaras"
          altura="300px"
        >
          {(tiposVotos) => (
            <PanelWithDescription
              titulo="Tipos de votos nas câmaras"
              descricao="Consideramos um julgamento para cada prefeito (responsável). Assim, um município pode ter mais de um julgamento para as contas de determinado ano."
            >
              {temDados(tiposVotos) ? (
                <DoughnutChart
                  items={tiposVotos}
                  colors={COLOR.padraoRange}
                  style={{ height: "300px" }}
                />
              ) : (
                <div className="m-auto opacity-60 p-8 text-center">Informação indisponível</div>
              )}
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={situacaoContas}
          titulo="Resultados dos julgamentos nas câmaras"
          altura="300px"
        >
          {(situacaoContas) => (
            <PanelWithDescription
              titulo="Resultados dos julgamentos nas câmaras"
              descricao="Demonstra os resultados dos julgamentos realizados pelas câmaras de vereadores."
            >
              {temDados(situacaoContas) ? (
                <DoughnutChart
                  items={situacaoContas}
                  colors={COLOR.padraoRange}
                  style={{ height: "300px" }}
                />
              ) : (
                <div className="m-auto opacity-60 p-8 text-center">Informação indisponível</div>
              )}
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={prazoJulgamentos}
          titulo="Prazos para julgamentos nas câmaras"
          altura="300px"
        >
          {(prazoJulgamentos) => (
            <PanelWithDescription
              titulo="Prazos para julgamentos nas câmaras"
              descricao="A legislação municipal pode estabelecer prazo para a realização do julgamento das contas."
            >
              {temDados(prazoJulgamentos) ? (
                <DoughnutChart
                  items={prazoJulgamentos}
                  colors={COLOR.padraoRange}
                  style={{ height: "300px" }}
                />
              ) : (
                <div className="m-auto opacity-60 p-8 text-center">Informação indisponível</div>
              )}
            </PanelWithDescription>
          )}
        </CarregarCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CarregarCard
          dados={evolucaoSituacaoConta}
          titulo="Evolução anual do julgamento das contas nas câmaras"
          altura="250px"
        >
          {(evolucaoSituacaoConta) => (
            <PanelWithDescription
              titulo="Evolução anual do julgamento das contas nas câmaras"
              descricao="Evolução ao longo dos anos da situação de julgamento das contas municipais pelas Câmaras."
            >
              <MultiSeriesChart
                dados={evolucaoSituacaoConta}
                tipos={["line", "line"]}
                formato="numero"
                corrigirIpca={false}
              />
            </PanelWithDescription>
          )}
        </CarregarCard>

        <CarregarCard
          dados={evolucaoSituacaoContaApreciada}
          titulo="Evolução anual da apreciação das contas pelo TCE-ES"
          altura="250px"
        >
          {(evolucaoSituacaoContaApreciada) => (
            <PanelWithDescription
              titulo="Evolução anual da apreciação das contas pelo TCE-ES"
              descricao="Evolução anual dos pareceres prévios emitidos pelo Tribunal de Contas."
            >
              <MultiSeriesChart
                dados={evolucaoSituacaoContaApreciada}
                tipos={["line", "line"]}
                formato="numero"
                corrigirIpca={false}
              />
            </PanelWithDescription>
          )}
        </CarregarCard>
      </div>

      <CarregarCard
        dados={camaras}
        className="overflow-x-auto"
        altura="300px"
      >
        {(camaras) => (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-gray-100 font-semibold">
                <tr>
                  <th className="p-2">Câmara</th>
                  <th className="p-2 text-right">Quantidade de julgamentos</th>
                  <th className="p-2 text-right">Contas aprovadas</th>
                  <th className="p-2 text-right">Contas reprovadas</th>
                </tr>
              </thead>
              <tbody>
                {camaras.map((camara) => (
                  <tr key={camara.nome} className="border-b">
                    <td className="p-2">
                      <Link className="underline" href={linkCamara(camara.link, ano)}>
                        {camara.nome}
                      </Link>
                    </td>
                    <td className="p-2 text-right">{camara.quantidade}</td>
                    <td className="p-2 text-right">{camara.quantidadeAprovada}</td>
                    <td className="p-2 text-right">{camara.quantidadeReprovada}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CarregarCard>
    </DashboardLayout>
  );
}
