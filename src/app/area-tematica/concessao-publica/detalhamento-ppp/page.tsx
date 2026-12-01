import CarregarCard from "@/components/loading/CarregarCard";
import { getConcessaoPublica } from "../_components/concessaoApi";
import DetalhamentoConcessoes, {
  ConcessaoDetalhada,
} from "./_components/DetalhamentoConcessoes";
import type { ConcessaoSumario } from "../_components/concessaoApi";

export default function Page() {
  // sem await: cada card aguarda só os próprios dados (skeleton individual)
  const sumario = getConcessaoPublica<ConcessaoSumario[]>("GetSumarioModal?tipo=concessao");
  const detalhes = getConcessaoPublica<ConcessaoDetalhada[]>("GetConcessoesDetalhamento");

  return (
    <CarregarCard dados={Promise.all([sumario, detalhes])} altura="400px">
      {([sumario, detalhes]) => (
        <DetalhamentoConcessoes sumario={sumario ?? []} detalhes={detalhes ?? []} />
      )}
    </CarregarCard>
  );
}
