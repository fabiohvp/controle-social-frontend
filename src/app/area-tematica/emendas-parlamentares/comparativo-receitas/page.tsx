import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo="Emendas individuais impositivas por transferência especial - Comparativo de receitas"
        paragrafos={[
          "O painel compara os valores transferidos pelo Governo Federal com aqueles declarados ao TCE-ES pelo Estado e municípios do Espírito Santo. Este painel tem por objetivo dar transparência ao recebimento e à aplicação das emendas, em conformidade com as determinações do Supremo Tribunal Federal (STF) no âmbito Arguição de Descumprimento de Preceito Fundamental (ADPF) 854.",
          <>
            Os dados exibidos tem como fonte a{" "}
            <a
              href="https://docs.api.transferegov.gestao.gov.br/transferenciasespeciais/"
              target="_blank"
              rel="noreferrer"
            >
              API de Transferências Especiais do Transferegov
            </a>
            , bem como os dados declaratórios das remessas enviadas e
            homologadas por meio do sistema CidadES-Prestação de Contas Mensal,
            conforme Anexo IV da IN 68/2020.
          </>,
        ]}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiMmFjNzViOWYtNDE5Yi00YzgwLTk1MzItNGQ1MDQ2NGI2YWZhIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=844f0e540a9f228e5353"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
