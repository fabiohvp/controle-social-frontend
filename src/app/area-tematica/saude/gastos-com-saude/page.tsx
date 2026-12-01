import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Gastos com a função saúde"}
        paragrafos={[
          "Neste painel você encontrará uma análise detalhada dos valores aplicados na função saúde por município, além de dados sobre o número de pessoas com plano de saúde privado, conforme informações da Agência de Saúde Suplementar - ANS. Também é possível acessar os gastos por subfunção dentro da função saúde e verificar a variação em relação ao ano anterior. Além disso, você pode consultar o valor médio aplicado por habitante em cada município.",
          "Esta ferramenta visa oferecer transparência e facilitar o entendimento sobre os investimentos realizados na saúde pública, auxiliando na avaliação e no planejamento das políticas de saúde em nosso estado. Explore os dados para obter uma visão abrangente e detalhada dos gastos com a saúde.",
        ]}
      />
      <Iframe
      src="https://public.tableau.com/views/PainelSaudeCNESV2021_3/PainelValorLiqPopulacao?:embed=y&:showVizHome=no&:host_url=https%3A%2F%2Fpublic.tableau.com%2F&:embed_code_version=3&:tabs=no&:toolbar=yes&:animate_transition=false&:display_static_image=false&:display_spinner=yes&:display_overlay=yes&:display_count=yes&:language=pt&:loadOrderID=5"
      className="h-full w-full"
    />
    </>
  );
}
