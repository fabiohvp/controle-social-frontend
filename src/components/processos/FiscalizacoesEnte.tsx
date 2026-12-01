import CarregarCard from "@/components/loading/CarregarCard";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { Esfera, getDadosApiEsfera } from "@/shared/esfera";
import { ItemProcesso } from "./processos";
import TabelaProcessos from "./TabelaProcessos";

type Props = { ano: string; esfera: Esfera };

/** Processos de fiscalização (auditorias, levantamentos etc.) do ente no exercício */
export default function FiscalizacoesEnte({ ano, esfera }: Props) {
  // sem await: o card mostra o próprio skeleton até os dados chegarem
  const itens = getDadosApiEsfera<ItemProcesso[]>(
    esfera,
    Number(ano),
    "Fiscalizacao/GetProcessos"
  ).then((itens) => itens ?? []);
  const titulo = "Fiscalizações realizadas pelo TCE-ES no município";

  return (
    <CarregarCard
      dados={itens}
      titulo={esfera.tipo === "estado" ? undefined : titulo}
      altura="300px"
    >
      {(itens) => {
        const tabela = (
          <TabelaProcessos
            colunas={["processo", "orgao", "classificacao", "responsaveis", "relator"]}
            itens={itens}
            vazio={`Ainda não há fiscalizações disponíveis para ${ano}.`}
          />
        );
        if (esfera.tipo === "estado") return tabela;
        return (
          <PanelWithTitle bodyProps={{ className: "block p-0" }} header={titulo}>
            {tabela}
          </PanelWithTitle>
        );
      }}
    </CarregarCard>
  );
}
