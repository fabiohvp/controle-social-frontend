import PessoalIcon from "@/components/images/icons/PessoalIcon";
import Input from "@/components/inputs/Input";
import DashboardLayout from "@/components/layout/dashboard/DashboardLayout";
import PanelWithTitleCollapsible from "@/components/panel/PanelWithTitleCollapsible";
import { FaSearch } from "react-icons/fa";
import { FOLHA_DE_PAGAMENTO_PANEL_TITLE } from "../folhaDePagamentoConstants";
import BreadcrumbConsultaVinculo from "./BreadcrumbConsultaVinculo";

export default function Page() {
  return (
    <DashboardLayout
      className="px-2 pt-2"
      exibirFooter={false}
      itensBreadcrumb={BreadcrumbConsultaVinculo}
    >
      <PanelWithTitleCollapsible
        header={FOLHA_DE_PAGAMENTO_PANEL_TITLE}
        headerProps={{ className: "font-bold text-xl" }}
      >
        <div>
          <p>
            Este painel possibilita a consulta dos vínculos dos
            agentes públicos ativos e dos beneficiários (aposentados
            e pensionistas) da Administração Pública.
          </p>
          <p className="mt-2">
            Os dados apresentados são declaratórios, tendo como
            fonte as remessas enviadas e homologadas pela unidade
            gestora por meio do sistema CidadES-Folha de Pagamento,
            conforme Anexo V da IN 68/2020. As remessas são enviadas
            mensalmente. Novos registros e alterações estarão
            visíveis no painel apenas no mês seguinte. Observe a
            coluna &quot;Dados de&quot; para identificar quando a
            informação foi enviada.
          </p>
          <p className="mt-2">
            São considerados dados informados a partir de 2024.
          </p>
        </div>
        <div className="center w-4/12">
          <PessoalIcon />
        </div>
      </PanelWithTitleCollapsible>
      <div className="mt-2">
        <h3>Consulta</h3>
        <hr />
        <form>
          <div className="mt-2">
            <label htmlFor="cpf">CPF</label>
            <Input type="text" className="block" id="cpf" />
          </div>
          <div className="mt-2">
            <label htmlFor="nome">Nome</label>
            <Input type="text" className="block" id="nome" disabled />
          </div>
          <button className="button mt-2 primary text-sm">
            <FaSearch className="mr-1" /> Consultar
          </button>
        </form>
      </div>
      {/* <div>TODO: add captcha</div> */}
    </DashboardLayout>
  );
}
