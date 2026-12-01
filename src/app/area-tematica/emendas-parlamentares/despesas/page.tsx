import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Emendas individuais impositivas por transferência especial - Despesas"}
        paragrafos={[
          "São apresentados empenhos e despesas relacionados às emendas individuais impositivas por transferência especial. Este painel tem por objetivo dar transparência ao recebimento e à aplicação das emendas, em conformidade com as determinações do Supremo Tribunal Federal (STF) no âmbito Arguição de Descumprimento de Preceito Fundamental (ADPF) 854.",
          "Os dados exibidos neste painel são declaratórios, tendo como fonte as remessas enviadas e homologadas pelos municípios por meio do sistema CidadES-Prestação de Contas Mensal, conforme Anexo IV da IN 68/2020. Os dados estaduais são obtidos no Portal de Dados Abertos.",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiMmFjNzViOWYtNDE5Yi00YzgwLTk1MzItNGQ1MDQ2NGI2YWZhIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=bec6c932ca350c6c00d9"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
