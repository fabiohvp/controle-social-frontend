import AlertPanel from "@/components/panel/AlertPanel";
import { ReactNode } from "react";

type Props = {
  titulo?: string;
  type?: "danger" | "info" | "success" | "warning";
  children: ReactNode;
};

/** Faixa de aviso/introdução das páginas de previdência (AlertaSanfona/AlertaPagina do site oficial) */
export default function AvisoPrevidencia({
  titulo,
  type = "info",
  children,
}: Props) {
  return (
    <AlertPanel type={type} className="min-h-0 md:min-h-0">
      {titulo && <strong className="block">{titulo}</strong>}
      <span>{children}</span>
    </AlertPanel>
  );
}

export const TEXTO_RPPS_SITUACAO =
  "Monitore a previdência dos municípios que possuem RPPS, a partir dos dados de receitas, despesas, segurados, índice de situação previdenciária, compromissos, projeções atuariais e contribuições previdenciárias. Quando há segregação de massa, o menu superior permite a seleção do próprio instituto de previdência, do Fundo Financeiro ou do Fundo Previdenciário.";

const TEXTO_RPPS_ESTADO =
  "Monitore a previdência dos servidores civis estaduais. No Estado existe a segregação de massa, por isso o menu superior permite a seleção do próprio instituto de previdência, do Fundo Financeiro ou do Fundo Previdenciário.";

const DECLARATORIO = (
  <>
    Os dados exibidos neste painel são <b>declaratórios</b>, tendo como fonte
    as remessas enviadas e homologadas por meio do sistema CidadES-Prestação de
    Contas Mensal, conforme Anexo IV da IN 68/2020.
  </>
);

export type ContextoPrevidencia = "municipio" | "estado" | "militares";

/** Introdução das páginas de previdência, com o texto do legado para cada contexto. */
export function AvisoDeclaratorio({
  contexto = "municipio",
}: {
  contexto?: ContextoPrevidencia;
}) {
  if (contexto === "militares") {
    return (
      <AvisoPrevidencia titulo="Situação dos Regimes Próprios de Previdência (RPPS)">
        Monitore a previdência dos militares. {DECLARATORIO}
        <br />
        No exercício corrente é utilizada a remessa mais recente. Em exercícios
        anteriores é considerada a remessa homologada do mês de novembro.
      </AvisoPrevidencia>
    );
  }
  return (
    <AvisoPrevidencia titulo="Situação dos Regimes Próprios de Previdência (RPPS)">
      {contexto === "estado" ? TEXTO_RPPS_ESTADO : TEXTO_RPPS_SITUACAO}
      <br />
      {DECLARATORIO}
    </AvisoPrevidencia>
  );
}
