import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Investimentos dos institutos de previdência"}
        paragrafos={[
          "Neste painel é realizado o monitoramento dos prazos de envio do DAIR pelos RPPS, permitindo verificar o nível de conformidade das unidades gestoras com as exigências da Portaria MTP nº 1.467/2022. O envio tempestivo garante maior confiabilidade e transparência das informações analisadas.",
          "Os dados exibidos são declaratórios, tendo como fonte os Demonstrativos das Aplicações e Investimentos dos Recursos – DAIR enviados mensalmente pelos Regimes Próprios de Previdência Social - RPPS ao sistema CADPREV do Ministério da Previdência Social – MPS, em conformidade à Portaria MTP 1.467/2022 e às Resoluções CMN nº 4.963/2021 (vigente até 01/02/2026) e nº 5.272/2025 (vigente a partir de 02/02/2026).",
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiZjZjY2QxNTYtMTU5Zi00ZTQ1LWFkNzEtYjFmZDdlODc3NTcwIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=5b40bed972306d133bec"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
