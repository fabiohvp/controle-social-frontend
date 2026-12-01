import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Acompanhe as Atas de Registro de Preços celebradas pela Administração Pública"}
        paragrafos={[
          "Este painel exibe dados sobre as Atas de Registro de Preços celebradas pelos órgãos estaduais e municipais do Espírito Santo. Os dados exibidos neste painel são declaratórios, tendo como fonte as remessas enviadas e homologadas por meio do sistema CidadES - Contratação, conforme Anexo VI da IN 68/2020.",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiY2MzNzI3NTYtNDQ4YS00MzYyLWIzODAtZWVlNjMwYzBhMjZiIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=2dee6d0104635dd0c051"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
