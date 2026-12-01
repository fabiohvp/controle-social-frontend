import CarregarCard from "@/components/loading/CarregarCard";
import DashboardLayout from "@/components/layout/dashboard/DashboardLayout";
import AlertPanel from "@/components/panel/AlertPanel";
import { ENV } from "@/shared/env";
import { notFound } from "next/navigation";
import { cache } from "react";
import BreadcrumbFiscalizacaoSimples from "../../_components/BreadcrumbFiscalizacaoSimples";
import { IndiceEfetividade } from "./_components/IndiceEfetividade";
import { IegeIndices } from "./iege";

const ANOS = [2019, 2018, 2017];
const ID_ESTADO = 81;

export default async function Page({
  params,
}: {
  params: Promise<{ ano: string }>;
}) {
  const { ano: anoParam } = await params;
  // como no site oficial, um exercício ainda não avaliado exibe o último IEGE publicado
  const anoDados = ANOS.find((a) => a <= Number(anoParam));
  if (!anoDados) notFound();
  const ano = String(anoDados);

  // sem await: o conteúdo mostra o próprio skeleton até os dados chegarem
  const indices = getData(ano);

  return (
    <DashboardLayout
      className="pt-2 px-2"
      exibirFooter={false}
      itensBreadcrumb={
        <BreadcrumbFiscalizacaoSimples
          anos={ANOS}
          rota="iege"
          titulo="IEGE - Índice de efetividade da gestão estadual"
        />
      }
    >
      <CarregarCard dados={indices} altura="400px">
        {(indices) =>
          indices ? (
            <IndiceEfetividade ano={ano} indices={indices} />
          ) : (
            <AlertPanel type="warning">
              Não há dados do IEGE para o ano {ano}.
            </AlertPanel>
          )
        }
      </CarregarCard>
    </DashboardLayout>
  );
}

const getData = cache(async (ano: string) => {
  const res = await fetch(
    `${ENV.apiUrl}/EstadoControllers/IEGE/GetTodosIndices?anoExercicio=${ano}&idEsferaAdministrativa=${ID_ESTADO}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return null;
  const text = await res.text();
  if (!text) return null;
  return JSON.parse(text) as IegeIndices;
});
