import CardSkeleton from "@/components/loading/CardSkeleton";
import { Suspense } from "react";
import LogoInfoEducacao from "@/components/images/logos/LogoInfoEducacao";
import PanelWithTitleCollapsible from "@/components/panel/PanelWithTitleCollapsible";
import {
  CardsEducacao,
  GraficosEducacao,
  getRecorteEducacao,
} from "../_components/ProfissionaisEducacao";
import SeletorRecorteEducacao from "../_components/SeletorRecorteEducacao";

function Carregando() {
  return <CardSkeleton altura="250px" />;
}

type Props = {
  searchParams: Promise<{ rede?: string; municipio?: string }>;
};

export default async function Page({ searchParams }: Props) {
  const recorte = getRecorteEducacao(await searchParams);

  return (
    <>
      <PanelWithTitleCollapsible
        header="Dados sobre escolas públicas, matrículas, índices e profissionais da educação no Estado e nos municípios."
        headerProps={{ className: "font-bold text-xl" }}
      >
        <div>
          O painel apresenta informações sobre professores inativos, que estão
          recebendo seus proventos de aposentadoria por meio do regime próprio
          de previdência estadual ou municipal.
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
        <SeletorRecorteEducacao recorte={recorte} />
        <Suspense fallback={<Carregando />}>
          <CardsEducacao tipo="inativo" recorte={recorte} />
        </Suspense>
        <Suspense fallback={<Carregando />}>
          <GraficosEducacao tipo="inativo" recorte={recorte} />
        </Suspense>
      </div>
    </>
  );
}

