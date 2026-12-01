import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Acompanhe as Contratações celebradas pela Administração Pública"}
        paragrafos={[
          "Este painel exibe dados sobre as Contratações celebradas pelos órgãos estaduais e municipais do Espírito Santo, contemplando licitações (para celebração de contratos ou Atas de Registro de Preços), adesões a Atas de Registro de Preços, contratações diretas (dispensas e inexigibilidades), credenciamentos e chamamentos públicos. Em alguns casos, uma mesma contratação pode resultar na celebração de múltiplos instrumentos contratuais. Os dados exibidos neste painel são declaratórios, tendo como fonte as remessas enviadas e homologadas por meio do sistema CidadES - Contratação, conforme Anexo VI da IN 68/2020.",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiY2MzNzI3NTYtNDQ4YS00MzYyLWIzODAtZWVlNjMwYzBhMjZiIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=ccc4dc11dd6e487050c2"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
