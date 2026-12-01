import { ANO_CORRENTE } from "@/shared/paginas";

export type FolhaDePagamentoPageProps = {
  ano: string;
  mes: string;
  pagina: string;
  poder: string;
  unidadeGestora: string;
};

// Páginas sem filtros (poder/ano/mês/UG), cujo conteúdo é um painel externo
// ou um formulário. Ficam diretamente em /folha-de-pagamento/<pagina>.
export const PAGINAS_SEM_FILTROS = [
  "afastamento",
  "consulta-vinculo",
  "ingressos-desligamentos",
  "vantagens-descontos",
];

/** Páginas do painel de Pessoal; usadas na sidebar e no breadcrumb */
export const PAGINAS_FOLHA_DE_PAGAMENTO = [
  { slug: "visao-geral", titulo: "Visão geral" },
  { slug: "ativos", titulo: "Ativos" },
  { slug: "beneficiarios", titulo: "Beneficiários" },
  { slug: "estagiarios", titulo: "Estagiários" },
  { slug: "vantagens-descontos", titulo: "Vantagens e descontos" },
  { slug: "afastamento", titulo: "Afastamento" },
  { slug: "ingressos-desligamentos", titulo: "Ingressos e desligamentos" },
  { slug: "consulta-vinculo", titulo: "Consulta de vínculo" },
];

/** Catch-all `[[...unidadeGestora]]` chega como string[] (ou undefined) via useParams */
export function getUnidadeGestora({
  unidadeGestora,
}: {
  unidadeGestora?: string | string[];
}) {
  return (Array.isArray(unidadeGestora) ? unidadeGestora[0] : unidadeGestora) ?? "";
}

export function generateFolhaDePagamentoUrl({
  ano,
  mes,
  pagina,
  pathname,
  poder,
  unidadeGestora,
}: FolhaDePagamentoPageProps & { pathname: string }) {
  pagina = pagina || getPagina(pathname);

  if (PAGINAS_SEM_FILTROS.includes(pagina)) {
    return `/folha-de-pagamento/${pagina}`;
  }
  const baseUrl = `/folha-de-pagamento/${poder ?? "todos"}/${ano ?? ANO_CORRENTE}`;
  return `${baseUrl}/${mes ?? 1}/${pagina}/${getUnidadeGestora({ unidadeGestora })}`;
}

export function getPagina(pathname: string) {
  const segments = pathname.split("/");

  if (PAGINAS_SEM_FILTROS.includes(segments[2])) {
    return segments[2];
  }
  return segments[5];
}
