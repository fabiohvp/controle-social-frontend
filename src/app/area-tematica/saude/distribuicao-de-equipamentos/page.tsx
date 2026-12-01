import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Distribuição de equipamentos"}
        paragrafos={[
          "Neste painel você pode consultar informações detalhadas sobre os tipos de equipamentos disponíveis nos estabelecimentos de saúde, descobrir em quais unidades esses equipamentos estão localizados e analisar a variação na quantidade de cada equipamento em relação ao ano anterior.",
          "Utilizando dados do Cadastro Nacional de Estabelecimentos de Saúde (CNES), esta ferramenta oferece uma visão transparente e atualizada da infraestrutura tecnológica de saúde em nosso estado, auxiliando na tomada de decisões e no planejamento de melhorias. Explore os dados para entender melhor a distribuição e a evolução dos equipamentos de saúde em sua região.",
        ]}
      />
      <Iframe
      src="https://public.tableau.com/views/PainelSaudeCNESV2021_3/PainelEquip?:embed=y&:showVizHome=no&:host_url=https%3A%2F%2Fpublic.tableau.com%2F&:embed_code_version=3&:tabs=no&:toolbar=yes&:animate_transition=false&:display_static_image=false&:display_spinner=yes&:display_overlay=yes&:display_count=yes&:language=pt&:loadOrderID=8"
      className="h-full w-full"
    />
    </>
  );
}
