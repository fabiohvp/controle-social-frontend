import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Investimentos dos institutos de previdência"}
        paragrafos={[
          "Neste painel são verificados se os investimentos estão devidamente enquadrados nos limites legais e regulamentares, em determinado mês, tendo como base a Portaria MTP nº 1.467/2022 e as Resoluções CMN nº 4.963/2021 (vigente até 01/02/2026) e nº 5.272/2025 (vigente a partir de 02/02/2026). O enquadramento é essencial para comprovar a regularidade da gestão dos recursos e para a manutenção do Certificado de Regularidade Previdenciária (CRP). A partir de 02/02/2026, a Resolução CMN nº 5.272/2025 substituiu os limites uniformes de alocação da regra anterior (Res. 4.963/2021). No novo modelo, os limites de aplicação dos RPPS passam a depender do seu nível de certificação no Pró-Gestão: quanto maior a certificação institucional, mais amplos são os limites permitidos para investimento.",
          "Os dados exibidos são declaratórios, tendo como fonte os Demonstrativos das Aplicações e Investimentos dos Recursos – DAIR enviados mensalmente pelos Regimes Próprios de Previdência Social - RPPS ao sistema CADPREV do Ministério da Previdência Social – MPS, em conformidade à Portaria MTP 1.467/2022 e às Resoluções CMN nº 4.963/2021 e nº 5.272/2025.",
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiZjZjY2QxNTYtMTU5Zi00ZTQ1LWFkNzEtYjFmZDdlODc3NTcwIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=4c7da6f35f3408542c26"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
