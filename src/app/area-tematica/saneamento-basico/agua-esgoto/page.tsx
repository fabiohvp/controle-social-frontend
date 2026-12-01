import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";
import { LinkItb, LinkSinisa, LinkSnis } from "../_components/linksSaneamento";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Observatório do saneamento básico - Água e esgoto"}
        paragrafos={[
          <>
            Este painel apresenta informações sobre os serviços de{" "}
            <b>
              abastecimento e esgotamento sanitário no Espírito Santo e em seus
              78 municípios
            </b>
            . Ele compara a situação capixaba com as metas de universalização
            estabelecidas pela Lei 11.445, de 5 de janeiro de 2007.
          </>,
          "O painel monitora o desempenho de abastecimento de água e coleta de esgoto, os investimentos, a eficiência dos prestadores e o custo de internações por doenças de veiculação hídrica, com dados a partir de 2015. Também inclui o Ranking Capixaba de Saneamento Básico (RCSB), que começou a ser elaborado em 2021, com base na metodologia utilizada pelo Instituto Trata Brasil (ITB) para elaborar anualmente seu ranking de saneamento.",
          <>
            Os dados compilados são extraídos do Sistema Nacional de
            Informações sobre Saneamento Básico (SNIS/Sinisa) que são
            declarados, anualmente, pelos prestadores e titulares dos serviços.
            Para ter acesso ao glossário das informações, indicadores e à
            metodologia de construção do RCSB, clique nos links a seguir:{" "}
            <LinkSnis />; <LinkSinisa />; <LinkItb />.
          </>,
        ]}
        notas={[
          "Até 2023 as informações foram extraídas do Sistema Nacional de Informações sobre Saneamento (Snis);",
          "A partir de 2024 as informações passaram a ser extraídas do Sistema Nacional de Informações em Saneamento Básico (Sinisa);",
          "No ano de 2023 não foram divulgadas as informações referentes à população urbana pelo Censo IBGE 2022;",
          "Houve alteração na fórmula de perda de água na distribuição para agrupamento de municípios, a partir da publicação do Sinisa;",
          "As revisões metodológicas do Ranking de Saneamento do ITB são consideradas para a elaboração do RCSB.",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiNzQzMmMyZGEtMGE5YS00YjQyLWIyOGItZDU3OGNjODY0MjI5IiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
