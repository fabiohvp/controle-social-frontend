import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo="Estabelecimentos de saúde"
        paragrafos={[
          "Este painel permite que você acesse informações detalhadas sobre todos os estabelecimentos de saúde em nosso estado, incluindo hospitais, postos de saúde e outros serviços. Os dados foram obtidos do Cadastro Nacional de Estabelecimentos de Saúde (CNES) e são atualizados regularmente.",
          "Explore o mapa e as diversas funcionalidades disponíveis para encontrar informações sobre a localização, serviços oferecidos, quantitativo de estabelecimentos por esfera administrativa e outras características dos estabelecimentos de saúde em sua região.",
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiMGI0OTkyYWUtZTY4MC00ZjBjLWIzMDctODNjODg5ZjY5NDc5IiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=ReportSection5eefc4f2be4046a36755"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
