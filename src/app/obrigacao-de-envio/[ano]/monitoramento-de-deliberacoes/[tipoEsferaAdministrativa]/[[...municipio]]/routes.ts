export type MonitoramentoPageProps = {
  ano: string;
  municipio?: string | string[];
  tipoEsferaAdministrativa: string;
};

export function generateMonitoramentoUrl({
  ano,
  municipio,
  tipoEsferaAdministrativa,
}: MonitoramentoPageProps) {
  if (tipoEsferaAdministrativa === "estado") {
    return `/obrigacao-de-envio/${ano}/monitoramento-de-deliberacoes/${tipoEsferaAdministrativa}`;
  }
  const mun = Array.isArray(municipio) ? municipio[0] : municipio;
  return `/obrigacao-de-envio/${ano}/monitoramento-de-deliberacoes/${tipoEsferaAdministrativa}/${
    mun ?? "todos"
  }`;
}
