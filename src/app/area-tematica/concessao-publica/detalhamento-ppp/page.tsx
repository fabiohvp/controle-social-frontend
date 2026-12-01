import { getConcessaoPublica } from "../_components/concessaoApi";
import DetalhamentoConcessoes, {
  ConcessaoDetalhada,
} from "./_components/DetalhamentoConcessoes";
import type { ConcessaoSumario } from "../_components/concessaoApi";

export default async function Page() {
  const [sumario, detalhes] = await Promise.all([
    getConcessaoPublica<ConcessaoSumario[]>("GetSumarioModal?tipo=concessao"),
    getConcessaoPublica<ConcessaoDetalhada[]>("GetConcessoesDetalhamento"),
  ]);

  return (
    <DetalhamentoConcessoes sumario={sumario ?? []} detalhes={detalhes ?? []} />
  );
}
