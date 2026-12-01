import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Investimentos dos institutos de previdência"}
        paragrafos={[
          "Neste painel são apresentadas informações sobre a realização de reuniões dos Comitês de Investimentos dos RPPS, instâncias colegiadas responsáveis por assessorar na definição da política de investimentos e acompanhar sua execução. A regularidade e a transparência dessas reuniões refletem o nível de governança e de participação na gestão dos recursos.",
          "Os dados exibidos são declaratórios, tendo como fonte os Demonstrativos das Aplicações e Investimentos dos Recursos – DAIR enviados mensalmente pelos Regimes Próprios de Previdência Social - RPPS ao sistema CADPREV do Ministério da Previdência Social – MPS, em conformidade à Portaria MTP 1.467/2022 e às Resoluções CMN nº 4.963/2021 (vigente até 01/02/2026) e nº 5.272/2025 (vigente a partir de 02/02/2026).",
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiZjZjY2QxNTYtMTU5Zi00ZTQ1LWFkNzEtYjFmZDdlODc3NTcwIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=712c44d8abe200c74657"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
