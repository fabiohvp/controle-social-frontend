import { Suspense } from "react";
import LogoInfoEducacao from "@/components/images/logos/LogoInfoEducacao";
import PanelWithTitleCollapsible from "@/components/panel/PanelWithTitleCollapsible";
import {
  CardsEducacao,
  GraficosEducacao,
  ProfissionaisNasEscolas,
} from "../_components/ProfissionaisEducacao";

function Carregando() {
  return <div className="animate-pulse p-4 text-center opacity-60">Carregando...</div>;
}

export default async function Page() {
  return (
    <>
      <PanelWithTitleCollapsible
        header="Dados sobre escolas públicas, matrículas, índices e profissionais da educação no Estado e nos municípios."
        headerProps={{ className: "font-bold text-xl" }}
      >
        <div>
          A primeira parte do painel apresenta informações sobre os professores.
          A parte final destaca os profissionais, professores ou não, que atuam
          nas instituições de ensino.
          <br />
          Os dados exibidos são declaratórios, tendo como fonte as remessas
          mensalmente enviadas e homologadas por meio do sistema CidadES-Folha
          de Pagamento, conforme Anexo V da IN 68/2020.
        </div>
        <div className="center w-4/12">
          <LogoInfoEducacao />
        </div>
      </PanelWithTitleCollapsible>
      <div className="mt-2 flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-bold">Professores</h3>
          <hr className="my-2" />
        </div>
        <Suspense fallback={<Carregando />}>
          <CardsEducacao tipo="ativo" />
        </Suspense>
        <Suspense fallback={<Carregando />}>
          <GraficosEducacao tipo="ativo" />
        </Suspense>
        <Suspense fallback={<Carregando />}>
          <ProfissionaisNasEscolas />
        </Suspense>
      </div>
    </>
  );
}

