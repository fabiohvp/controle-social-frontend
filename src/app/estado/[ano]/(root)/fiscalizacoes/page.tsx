import FiscalizacoesEnte from "@/components/processos/FiscalizacoesEnte";
import { ESFERA_ESTADO } from "@/shared/esfera";
import { EstadoPageProps } from "../../routes";

export default async function Page({
  params,
}: {
  params: Promise<EstadoPageProps>;
}) {
  const { ano } = await params;
  return <FiscalizacoesEnte ano={ano} esfera={ESFERA_ESTADO} />;
}
