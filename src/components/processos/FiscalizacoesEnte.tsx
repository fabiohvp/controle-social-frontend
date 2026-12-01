import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { Esfera, getDadosApiEsfera } from "@/shared/esfera";
import { ItemProcesso } from "./processos";
import TabelaProcessos from "./TabelaProcessos";

type Props = { ano: string; esfera: Esfera };

/** Processos de fiscalização (auditorias, levantamentos etc.) do ente no exercício */
export default async function FiscalizacoesEnte({ ano, esfera }: Props) {
  const itens =
    (await getDadosApiEsfera<ItemProcesso[]>(
      esfera,
      Number(ano),
      "Fiscalizacao/GetProcessos"
    )) ?? [];

  const tabela = (
    <TabelaProcessos
      colunas={["processo", "orgao", "classificacao", "responsaveis", "relator"]}
      itens={itens}
      vazio={`Ainda não há fiscalizações disponíveis para ${ano}.`}
    />
  );

  if (esfera.tipo === "estado") return tabela;

  return (
    <PanelWithTitle
      bodyProps={{ className: "block p-0" }}
      header="Fiscalizações realizadas pelo TCE-ES no município"
    >
      {tabela}
    </PanelWithTitle>
  );
}
