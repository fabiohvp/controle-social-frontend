import PanelWithDescription from "@/components/panel/PanelWithDescription";
import { SerieItem } from "@/types/Serie";
import NotasBarChart from "./NotasBarChart";

/**
 * Evolução de uma nota A-D (CAPAG) em barras por período; o valor numérico
 * da API vem com a letra em `displayValue`.
 */
export default function EvolucaoNotas({
  titulo,
  descricao,
  dados,
  className,
}: {
  titulo: string;
  descricao?: string;
  dados: SerieItem[] | null;
  className?: string;
}) {
  return (
    <PanelWithDescription titulo={titulo} descricao={descricao} className={className}>
      <NotasBarChart dados={dados ?? []} />
    </PanelWithDescription>
  );
}
