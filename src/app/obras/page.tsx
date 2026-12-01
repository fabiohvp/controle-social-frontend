import Iframe from "@/components/iframes/Iframe";
import ObrasImage from "@/components/images/images/FundoTabelaComparadorImage";
import DashboardLayout from "@/components/layout/dashboard/DashboardLayout";
import PanelWithTitleCollapsible from "@/components/panel/PanelWithTitleCollapsible";
import Link from "next/link";

export default function Page() {
  return (
    <DashboardLayout className="pt-2 px-2" exibirFooter={false}>
      <PanelWithTitleCollapsible
        header="Obras públicas estaduais e municipais"
        headerProps={{ className: "font-bold text-xl" }}
      >
        <div>
          Os dados exibidos são declaratórios, tendo como fonte as remessas
          enviadas pelas unidades gestoras jurisdicionadas por meio do sistema
          Geo-obras até 24 de janeiro de 2024. Para informações atuais sobre
          obras e serviços de engenharia acesse o{" "}
          <Link href="/area-tematica/contratacoes-publicas/obras-servicos-engenharia">
            painel de contratações públicas
          </Link>
          .
        </div>
        <div className="center w-4/12">
          <ObrasImage />
        </div>
      </PanelWithTitleCollapsible>
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiZTA0ODc1NzYtOTczYy00MjY1LTkxMjYtODU1NWY3MzZmMTQyIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9"
        className="h-full mt-2 w-full"
      />
    </DashboardLayout>
  );
}
