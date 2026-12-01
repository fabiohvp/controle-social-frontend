import CardSkeleton from "@/components/loading/CardSkeleton";
import { Suspense } from "react";
import LogoInfoEducacao from "@/components/images/logos/LogoInfoEducacao";
import PanelWithTitleCollapsible from "@/components/panel/PanelWithTitleCollapsible";
import {
  CardsEducacao,
  GraficosEducacao,
  ProfissionaisNasEscolas,
  getRecorteEducacao,
} from "../_components/ProfissionaisEducacao";
import SeletorRecorteEducacao from "../_components/SeletorRecorteEducacao";
import { getMunicipios } from "@/shared/municipio";

function Carregando() {
  return <CardSkeleton altura="250px" />;
}

type Props = {
  searchParams: Promise<{ rede?: string; municipio?: string }>;
};

export default async function Page({ searchParams }: Props) {
  const recorte = getRecorteEducacao(await searchParams);
  const municipio = (await getMunicipios()).find((m) => m.codigo === recorte.municipio);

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
        <SeletorRecorteEducacao recorte={recorte} />
        <div>
          <h3 className="text-lg font-bold">Professores</h3>
          <hr className="my-2" />
        </div>
        <Suspense fallback={<Carregando />}>
          <CardsEducacao tipo="ativo" recorte={recorte} />
        </Suspense>
        <Suspense fallback={<Carregando />}>
          <GraficosEducacao tipo="ativo" recorte={recorte} />
        </Suspense>
        <Suspense fallback={<Carregando />}>
          <ProfissionaisNasEscolas
            recorte={recorte}
            nomeNormalizadoMunicipio={municipio?.nomeNormalizado}
          />
        </Suspense>
      </div>
    </>
  );
}

