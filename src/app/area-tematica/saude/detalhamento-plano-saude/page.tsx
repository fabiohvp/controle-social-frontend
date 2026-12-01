import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Planos municipais de saúde"}
        paragrafos={[
          "Os dados foram extraídos dos Planos Municipais de Saúde (PMS), dos Relatórios Anuais de Gestão (RAG) e da Programação Anual de Saúde (PAS) mediante a utilização da API do DigiSUS.",
          "A quantidade de metas atingidas não gera ranking entre os municípios, podendo a avaliação qualitativa das metas e de seu atingimento ser objeto de futuras fiscalizações, a qualquer tempo.",
          "Nos casos de ausência do RAG ou de incompatibilidades entre o PMS e o RAG, o painel mostrará a informação \"dados omissos\".",
          "Em caso de dúvidas, reclamações ou sugestões entre em contato pelo e-mail nsaude.paineis@tcees.tc.br",
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiNTVjMDk1NDEtOGFhOS00MWZmLTk0ODctYTY4ODNiNDVjODgyIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=ReportSectionbb58161b8a1a57c908c1"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
