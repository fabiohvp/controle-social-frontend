import { getEsferaMunicipio } from "@/shared/esfera";
import { notFound } from "next/navigation";
import { MunicipioPageProps } from "../../routes";
import IndiceVulnerabilidadeFiscal from "./_components/IndiceVulnerabilidadeFiscal";

export default async function Page({
  params,
}: {
  params: Promise<MunicipioPageProps>;
}) {
  const { ano, municipio } = await params;
  const esfera = await getEsferaMunicipio(municipio);
  if (!esfera) notFound();

  return (
    <IndiceVulnerabilidadeFiscal
      esfera={esfera}
      anoExercicio={Number(ano)}
      municipio={municipio}
    />
  );
}
