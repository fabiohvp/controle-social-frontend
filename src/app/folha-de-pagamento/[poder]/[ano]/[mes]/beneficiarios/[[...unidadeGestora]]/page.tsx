import {
  CardsBeneficiariosWidget,
  EvolucaoBeneficiariosPorVinculoWidget,
  EvolucaoPagamentosBeneficiariosWidget,
  EvolucaoQuantidadeBeneficiariosWidget,
  FaixaEtariaBeneficiariosWidget,
  HomensMulheresBeneficiariosWidget,
} from "@/app/folha-de-pagamento/_components/beneficiarios/BeneficiariosWidgets";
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
            Neste painel são exibidas informações sobre beneficiários
            (aposentados e pensionistas) do(s) órgão(s) selecionado(s). Para
            visualizar as aposentadorias e pensões pagas pelos institutos de
            previdência selecione o instituto ou fundo desejado.
          </p>
          <p className="mt-2">
            Os dados apresentados são declaratórios, tendo como fonte as
            remessas enviadas e homologadas por meio do sistema CidadES-Folha de
            Pagamento, conforme Anexo V da IN 68/2020. São considerados dados
            informados a partir de 2020.
          </p>
        </div>
        <div className="center w-4/12">
          <PessoalIcon />
        </div>
      </PanelWithTitleCollapsible>
      <div className="mt-2 flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-bold">Agentes públicos inativos e pensionistas</h3>
          <hr className="my-2" />
        </div>

        <CardsBeneficiariosWidget filtros={filtros} tipo="inativos" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <HomensMulheresBeneficiariosWidget filtros={filtros} tipo="inativos" />
          <FaixaEtariaBeneficiariosWidget filtros={filtros} tipo="inativos" />
          <EvolucaoBeneficiariosPorVinculoWidget filtros={filtros} tipo="inativos" />
        </div>
        <CardsBeneficiariosWidget filtros={filtros} tipo="pensionistas" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <HomensMulheresBeneficiariosWidget filtros={filtros} tipo="pensionistas" />
          <FaixaEtariaBeneficiariosWidget filtros={filtros} tipo="pensionistas" />
          <EvolucaoBeneficiariosPorVinculoWidget filtros={filtros} tipo="pensionistas" />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <EvolucaoPagamentosBeneficiariosWidget filtros={filtros} />
          <EvolucaoPagamentosBeneficiariosWidget filtros={filtros} acumulado />
          <EvolucaoQuantidadeBeneficiariosWidget filtros={filtros} />
        </div>
      </div>
    </DashboardLayout>
  );
}
