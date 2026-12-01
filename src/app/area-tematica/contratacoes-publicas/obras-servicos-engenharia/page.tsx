import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Acompanhe as obras e serviços de engenharia celebrados pela Administração Pública"}
        paragrafos={[
          "Este painel exibe dados sobre os contratos de obras e serviços de engenharia celebrados pelos órgãos estaduais e municipais do Espírito Santo. Os dados exibidos neste painel são declaratórios, tendo como fonte as remessas enviadas e homologadas por meio do sistema CidadES - Contratação, conforme Anexo VI da IN 68/2020.",
          "Devido a limitações atuais do sistema, seguem abaixo algumas observações importantes que devem ser consideradas ao se analisarem os dados do painel. A equipe já está trabalhando para que tais limitações sejam superadas.",
          "O valor dos instrumentos contratuais refere-se ao valor firmado inicialmente, e não ao valor mais atual. O valor inicial pode ter sido alterado por meio de reajustes e prorrogações.",
          "A descrição do objeto refere-se ao que foi informado inicialmente na contratação e pode divergir do objeto do instrumento.",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiY2MzNzI3NTYtNDQ4YS00MzYyLWIzODAtZWVlNjMwYzBhMjZiIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=5f739f427e310100ea8b"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
