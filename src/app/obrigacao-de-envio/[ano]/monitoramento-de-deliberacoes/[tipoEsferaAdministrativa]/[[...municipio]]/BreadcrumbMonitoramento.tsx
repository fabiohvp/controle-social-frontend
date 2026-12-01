"use client";
import BreadcrumbAno from "@/components/breadcrumb/BreadcrumbAno";
import { useAtom } from "jotai";
import BreadcrumbObrigacaoEnvioGrupos from "../../../_components/BreadcrumbObrigacaoEnvioGrupos";
import BreadcrumbObrigacaoEnvioLabel from "../../../_components/BreadcrumbObrigacaoEnvioLabel";
import BreadcrumbMonitoramentoMunicipiosNomes from "../_components/BreadcrumbMonitoramentoMunicipiosNomes";
import BreadcrumbMonitoramentoTipoEsferaAdministrativa from "../_components/BreadcrumbMonitoramentoTipoEsferaAdministrativa";
import { monitoramentoState } from "./monitoramentoState";
import { generateMonitoramentoUrl } from "./routes";

export default function BreadcrumbMonitoramento() {
  const [state] = useAtom(monitoramentoState);

  return (
    <>
      <BreadcrumbObrigacaoEnvioLabel />
      <BreadcrumbObrigacaoEnvioGrupos />
      <BreadcrumbMonitoramentoTipoEsferaAdministrativa />
      <BreadcrumbMonitoramentoMunicipiosNomes />
      <BreadcrumbAno anos={state.anos} generateUrl={generateMonitoramentoUrl} />
    </>
  );
}
