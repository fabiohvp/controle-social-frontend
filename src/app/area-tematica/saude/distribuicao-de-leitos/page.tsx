import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Distribuição de leitos"}
        paragrafos={[
          "Neste painel você encontrará informações detalhadas sobre os leitos disponíveis em diversos estabelecimentos de saúde. Os dados foram obtidos do Cadastro Nacional de Estabelecimentos de Saúde (CNES) e são atualizados regularmente.",
          "É possível consultar o tipo de leito, identificar em quais unidades de saúde eles estão localizados e verificar a quantidade de leitos por município. Este recurso foi criado para proporcionar transparência e facilitar o acesso a dados essenciais sobre a infraestrutura de saúde em nosso estado. Explore os gráficos e tabelas para obter uma visão abrangente da distribuição dos leitos em sua região.",
        ]}
      />
      <Iframe
      src="https://public.tableau.com/views/PainelSaudeCNESV2021_3/PainelLeitos?:language=pt&:embed=y&:display_count=y?:embed=y&:showVizHome=no&:host_url=https%3A%2F%2Fpublic.tableau.com%2F&:embed_code_version=3&:toolbar=yes&:tabs=no&:animate_transition=false&:display_static_image=false&:display_spinner=yes&:display_overlay=yes&:display_count=yes&:language=pt&:loadOrderID=7"
      className="h-full w-full"
    />
    </>
  );
}
