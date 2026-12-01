import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Informações patrimoniais"}
        paragrafos={[
          "Nestes painéis de informações patrimoniais são exibidas informações sobre ativos, passivos, patrimônio líquido, variações patrimoniais e liquidez.",
          "Ativo é o conjunto de bens, créditos e direitos que compõem o patrimônio.",
          "Passivo representa as dívidas e obrigações.",
          "Patrimônio líquido é calculado pela diferença entre seu ativo e passivo.",
          "Variações Patrimoniais são transações que promovem alterações nos elementos patrimoniais e que afetam o resultado.",
          "Liquidez é a disponibilidade de ativos para a cobertura de passivos.",
          "Os dados exibidos são declaratórios, tendo como fonte as remessas enviadas e homologadas por meio do sistema CidadES-Prestação de Contas Mensal, conforme Anexo IV da IN 68/2020.",
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiZTg2YjZiNDItZTUxNS00NmQ4LWIyZDYtYzRkYmQzMjczY2ZiIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=ReportSection1c1f2fe0cb95730ae575"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
