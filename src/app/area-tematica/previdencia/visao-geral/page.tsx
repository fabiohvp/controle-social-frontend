import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo="Investimentos dos institutos de previdência"
        paragrafos={[
          "Neste painel é apresentado um panorama consolidado das aplicações financeiras realizadas pelos Regimes Próprios de Previdência Social (RPPS) do Estado do Espírito Santo. A ferramenta possibilita a avaliação da composição das carteiras de investimentos, com detalhamento da alocação de recursos por segmento e por classe de ativos, bem como a verificação do grau de aderência às diretrizes e aos limites estabelecidos pela Resolução CMN nº 4.963/2021 (vigente até 01/02/2026) e pela Resolução CMN nº 5.272/2025 (vigente a partir de 02/02/2026). Adicionalmente, permite o monitoramento do comportamento agregado dos regimes, contribuindo para o aprimoramento dos mecanismos de transparência, controle e governança na gestão dos recursos previdenciários.",
          "As informações apresentadas possuem natureza declaratória e são extraídas dos Demonstrativos das Aplicações e Investimentos dos Recursos (DAIR), encaminhados mensalmente pelos RPPS ao sistema CADPREV, mantido pelo Ministério da Previdência Social (MPS), em observância à Portaria MTP nº 1.467/2022 e às Resoluções CMN nº 4.963/2021 e nº 5.272/2025.",
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiZjZjY2QxNTYtMTU5Zi00ZTQ1LWFkNzEtYjFmZDdlODc3NTcwIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=ReportSection"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
