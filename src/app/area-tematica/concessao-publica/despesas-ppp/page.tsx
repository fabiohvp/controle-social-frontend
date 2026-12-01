import Iframe from "@/components/iframes/Iframe";
import DespesaPppLogo from "@/components/images/logos/DespesaPppLogo";
import IntroAreaTematica from "@/components/panel/IntroAreaTematica";

export default function Page() {
  return (
    <>
      <IntroAreaTematica
        titulo={"Despesas com Parcerias Público-Privadas"}
        paragrafos={[
          "A Lei 11.079/04, que rege as PPP, em seu art. 28, proíbe à União de conceder garantias ou realizar transferências voluntárias à Estados e Municípios cuja soma das despesas com contraprestação do Poder Público, no ano anterior, supere 5% da receita corrente líquida do ente, o que faz com que seja importante o monitoramento deste tipo de despesa.",
          "Este painel permite acompanhar o cumprimento deste artigo. Os dados aqui exibidos exibidos são declaratórios, tendo como fonte as remessas enviadas e homologadas por meio do sistema CidadES, conforme IN 68/2020.",
          <>
            <b>PPP (Parceria Público-Privada)</b> dividem-se em:
          </>,
          <>
            <b>PPP patrocinada</b>: concessão de serviços públicos ou de obras
            públicas, quando envolver, adicionalmente à tarifa cobrada dos
            usuários, contraprestação pecuniária do parceiro público ao parceiro
            privado.
          </>,
          <>
            <b>PPP administrativa</b>: contrato de prestação de serviços de que
            a Administração Pública seja a usuária direta ou indireta, ainda que
            envolva execução de obra ou fornecimento e instalação de bens. A
            concessionária não é remunerada mediante tarifas, mas através de
            contraprestação paga pelo Poder Público.
          </>,
        ]}
        logo={<DespesaPppLogo />}
      />
      <Iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiNDhkZThiODgtNmJiZS00ZWVlLWE0MjQtNDY1NjgxMTMzNmI0IiwidCI6IjlkMTQzN2IxLTQ3MmMtNDUwMS05NDM5LWRjZmU5YTQxZjJiMCJ9"
        className="h-full mt-2 w-full"
      />
    </>
  );
}
