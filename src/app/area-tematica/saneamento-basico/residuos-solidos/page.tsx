import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";
import { LinkSinisa, LinkSnis } from "../_components/linksSaneamento";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Observatório do saneamento básico - Resíduos Sólidos"}
        paragrafos={[
          <>
            Este painel apresenta informações sobre os serviços de{" "}
            <b>
              limpeza urbana e manejo de resíduos sólidos (SLUMRS) nos 78
              municípios do Estado do Espírito Santo
            </b>
            .
          </>,
          "O painel apresenta uma visão geral das principais informações sobre atendimento de coleta regular de resíduos domiciliares (RDO) e de limpeza urbana (RPU), recuperação de resíduos recicláveis, disposição final dos resíduos sólidos, gestão financeira, a regularidade do município na disponibilização das informações, entre outras, com dados a partir de 2015.",
          <>
            Os dados compilados são extraídos do Sistema Nacional de
            Informações sobre Saneamento Básico (SNIS/Sinisa) que são
            declarados, anualmente, pelos prestadores e titulares dos serviços.
            Para ter acesso ao glossário das informações, indicadores, clique
            nos links a seguir: <LinkSnis />; <LinkSinisa />.
          </>,
        ]}
        notas={[
          "Até 2023 as informações foram extraídas do Sistema Nacional de Informações sobre Saneamento (Snis);",
          "No ano de 2023 não foram divulgadas as informações referentes a população urbana pelo Censo IBGE 2022;",
          "A partir de 2024 as informações passaram a ser extraídas do Sistema Nacional de Informações em Saneamento Básico (Sinisa);",
          "Houve alteração na fórmula de resíduo total coletado per capita, a partir da publicação do Sinisa;",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiNzQzMmMyZGEtMGE5YS00YjQyLWIyOGItZDU3OGNjODY0MjI5IiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=38c65d94b863468b1f93"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
