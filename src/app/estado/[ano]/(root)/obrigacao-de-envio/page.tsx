import { EstadoPageProps } from "@/app/estado/[ano]/routes";
import ObrigacoesOrgaos from "@/components/obrigacao-de-envio/ObrigacoesOrgaos";
import { ESFERA_ESTADO } from "@/shared/esfera";

export default async function Page({
  params,
}: {
  params: Promise<EstadoPageProps>;
}) {
  const { ano } = await params;
  return <ObrigacoesOrgaos ano={ano} esfera={ESFERA_ESTADO} />;
}
