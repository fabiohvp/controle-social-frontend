import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Emendas individuais impositivas por transferência especial"}
        paragrafos={[
          "O painel exibe as emendas individuais impositivas por transferência especial, conhecidas como emendas Pix, recebidas pelo Estado e pelos municípios do Espírito Santo. Este painel tem por objetivo dar transparência ao recebimento e à aplicação das emendas, em conformidade com as determinações do Supremo Tribunal Federal (STF) no âmbito Arguição de Descumprimento de Preceito Fundamental (ADPF) 854.",
          "Os dados exibidos tem como fonte a API de Transferências Especiais do Transferegov.",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiMmFjNzViOWYtNDE5Yi00YzgwLTk1MzItNGQ1MDQ2NGI2YWZhIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9&pageName=3dd0f65b264a00755400"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
