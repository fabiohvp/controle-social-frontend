import Iframe from "@/components/iframes/Iframe";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Concursos públicos"}
        paragrafos={[
          "Este painel apresenta os concursos públicos para provimento de pessoal efetivo dos quais se originam os atos de admissão de pessoal encaminhados pelo sistema CidadES com vistas à apreciação de sua legalidade para fins de registro, com fundamento na competência prevista no art. 71, III, da Constituição Federal de 1988.",
        ]}
      />
      <Iframe
      src="https://app.powerbi.com/view?r=eyJrIjoiOTExNDUzYjktZWJlZC00Yjg0LWJmODgtZjA1MTlmNWM0MmFjIiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9"
      className="h-full mt-2 w-full"
    />
    </>
  );
}
