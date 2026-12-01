import CardSkeleton from "@/components/loading/CardSkeleton";
import { Suspense } from "react";
import {
  CardsEstagiariosWidget,
  EvolucaoPagamentosEstagiariosWidget,
  EvolucaoQuantidadeEstagiariosWidget,
  HomensMulheresEstagiariosWidget,
} from "@/app/folha-de-pagamento/_components/estagiarios/EstagiariosWidgets";
import { FOLHA_DE_PAGAMENTO_PANEL_TITLE } from "@/app/folha-de-pagamento/folhaDePagamentoConstants";
import PessoalIcon from "@/components/images/icons/PessoalIcon";
import DashboardLayout from "@/components/layout/dashboard/DashboardLayout";
import PanelWithTitleCollapsible from "@/components/panel/PanelWithTitleCollapsible";
import BreadcrumbFolhaDePagamento from "../../BreadcrumbFolhaDePagamento";

type Props = {
  params: Promise<{
    ano: string;
    mes: string;
    poder: string;
    unidadeGestora?: string[];
  }>;
};

export default async function Page({ params }: Props) {
  const filtros = await params;

  return (
    <DashboardLayout
      className="px-2 pt-2"
      exibirFooter={false}
      itensBreadcrumb={BreadcrumbFolhaDePagamento}
    >
      <PanelWithTitleCollapsible
        header={FOLHA_DE_PAGAMENTO_PANEL_TITLE}
        headerProps={{ className: "font-bold text-xl" }}
      >
        <div>
          <p>
            Neste painel são exibidas informações sobre os estágios
            existentes na Administração Pública.
          </p>
          <p className="mt-2">
            Os dados apresentados são declaratórios, tendo como
            fonte as remessas enviadas e homologadas por meio do
            sistema CidadES-Folha de Pagamento, conforme Anexo V da
            IN 68/2020. São considerados dados informados a partir
            de 2020.
          </p>
        </div>
        <div className="center w-4/12">
          <PessoalIcon />
        </div>
      </PanelWithTitleCollapsible>
      <div className="mt-2 flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-bold">Estagiários e adolescentes aprendizes</h3>
          <hr className="my-2" />
        </div>

        <Suspense fallback={<CardSkeleton altura="110px" />}>

          <CardsEstagiariosWidget filtros={filtros} />

        </Suspense>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <Suspense fallback={<CardSkeleton altura="300px" />}>
              <HomensMulheresEstagiariosWidget filtros={filtros} />
            </Suspense>
          </div>
          <div className="md:col-span-2">
            <Suspense fallback={<CardSkeleton altura="300px" />}>
              <EvolucaoQuantidadeEstagiariosWidget filtros={filtros} />
            </Suspense>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Suspense fallback={<CardSkeleton altura="300px" />}>
            <EvolucaoPagamentosEstagiariosWidget filtros={filtros} />
          </Suspense>
          <Suspense fallback={<CardSkeleton altura="300px" />}>
            <EvolucaoPagamentosEstagiariosWidget filtros={filtros} acumulado />
          </Suspense>
        </div>
      </div>
    </DashboardLayout>
  );
}
