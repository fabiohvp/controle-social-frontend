export type ObrigacaoEnvioPageProps = {
  ano: string;
  pagina: string;
};

export type ObrigacaoEnvioGrupo = "remessas" | "monitoramento-de-deliberacoes";

export function generateObrigacaoEnvioUrl({
  ano,
  pagina,
  pathname,
}: ObrigacaoEnvioPageProps & { pathname: string }) {
  pagina = pagina || getPagina(pathname);
  return `/obrigacao-de-envio/${ano}/remessas/${pagina}`;
}

export function generateObrigacaoEnvioGrupoUrl({
  ano,
  grupo,
}: {
  ano: string;
  grupo: ObrigacaoEnvioGrupo;
}) {
  return grupo === "remessas"
    ? `/obrigacao-de-envio/${ano}/remessas/municipios`
    : `/obrigacao-de-envio/${ano}/monitoramento-de-deliberacoes/municipios/todos`;
}

export function getGrupo(pathname: string) {
  return pathname.split("/")[3] as ObrigacaoEnvioGrupo;
}

export function getPagina(pathname: string) {
  const pagina = pathname.split("/")[4];
  return pagina;
}
