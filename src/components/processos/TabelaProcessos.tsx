import ExternalLink from "@/components/links/ExternalLink";
import Link from "next/link";
import { ReactNode } from "react";
import { FaBalanceScale, FaHistory } from "react-icons/fa";
import { FaRegHand } from "react-icons/fa6";
import { FiThumbsDown, FiThumbsUp } from "react-icons/fi";
import {
  ItemProcesso,
  ResponsavelProcesso,
  getSituacaoResponsavel,
  getUrlDocumento,
  getUrlProcesso,
} from "./processos";

export type ColunaProcesso =
  | "situacao"
  | "entrega"
  | "analise"
  | "processo"
  | "orgao"
  | "classificacao"
  | "responsaveis"
  | "relator"
  | "deliberacao"
  | "recurso";

const TITULOS: Record<ColunaProcesso, string> = {
  situacao: "Situação",
  entrega: "Entrega",
  analise: "Análise TCE-ES",
  processo: "Processo",
  orgao: "Órgão público",
  classificacao: "Classificação",
  responsaveis: "Responsáveis",
  relator: "Relator",
  deliberacao: "Acórdão/Parecer",
  recurso: "Recurso",
};

type Props = {
  colunas: ColunaProcesso[];
  itens: ItemProcesso[];
  vazio?: ReactNode;
};

export function IconeSituacao({ situacao }: { situacao: string }) {
  const texto = situacao.toLowerCase();
  let icone: ReactNode;
  if (texto.includes("instrução")) {
    icone = <FaHistory className="text-link" />;
  } else if (texto.includes("colegiado")) {
    icone = <FaBalanceScale className="text-blue-400" />;
  } else if (texto.includes("ressalva")) {
    icone = <FaRegHand className="text-yellow-500" />;
  } else if (texto.includes("irregular") || texto.includes("rejeição")) {
    icone = <FiThumbsDown className="text-COLOR-negativo" />;
  } else if (texto.includes("extinção")) {
    icone = <FiThumbsUp className="text-zinc-400" />;
  } else {
    icone = <FiThumbsUp className="text-green-600" />;
  }
  return (
    <span aria-label={situacao} className="inline-flex" role="img" title={situacao}>
      {icone}
    </span>
  );
}

function porResponsavel(
  responsaveis: ResponsavelProcesso[],
  render: (r: ResponsavelProcesso) => ReactNode
) {
  if (!responsaveis.length) return "-";
  return responsaveis.map((r, i) => (
    <div className="min-h-[1.25rem]" key={`${r.nome}-${i}`}>
      {render(r)}
    </div>
  ));
}

function Celula({ coluna, item }: { coluna: ColunaProcesso; item: ItemProcesso }) {
  const { processo } = item;
  const responsaveis = processo.responsaveis ?? [];
  switch (coluna) {
    case "situacao":
      return porResponsavel(responsaveis, (r) => (
        <IconeSituacao situacao={getSituacaoResponsavel(r)} />
      ));
    case "entrega":
      return processo.dataEntrega || "-";
    case "analise":
      return processo.dataAnaliseInicial || "-";
    case "processo":
      return (
        <ExternalLink href={getUrlProcesso(processo.id, item.chaveSeguranca)}>
          {processo.numeroCompleto}
        </ExternalLink>
      );
    case "orgao":
      return (processo.unidadesGestoras ?? []).map((ug) => (
        <div key={ug.codigo}>
          <Link href={`/unidade-gestora/${ug.codigo}`} prefetch={false}>
            {ug.nome}
          </Link>
        </div>
      ));
    case "classificacao":
      return processo.descricaoClassificacaoProcesso;
    case "responsaveis":
      return porResponsavel(responsaveis, (r) => (
        <span className="capitalize">{r.nome.toLocaleLowerCase("pt-BR")}</span>
      ));
    case "relator":
      return processo.relator || "-";
    case "deliberacao":
      return porResponsavel(responsaveis, (r) =>
        r.deliberacao && r.idDocumentoDeliberacao && r.chaveSegurancaDeliberacao ? (
          <ExternalLink
            href={getUrlDocumento(r.idDocumentoDeliberacao, r.chaveSegurancaDeliberacao)}
          >
            {r.deliberacao}
          </ExternalLink>
        ) : (
          r.deliberacao || "-"
        )
      );
    case "recurso":
      return porResponsavel(responsaveis, (r) =>
        r.numeroCompletoRecurso && r.idProcessoEtceesRecurso && r.chaveSegurancaRecurso ? (
          <ExternalLink
            href={getUrlProcesso(r.idProcessoEtceesRecurso, r.chaveSegurancaRecurso)}
          >
            {r.numeroCompletoRecurso}
          </ExternalLink>
        ) : (
          r.numeroCompletoRecurso || "-"
        )
      );
  }
}

/** Tabela de processos do e-TCEES (fiscalizações e prestações de contas) */
export default function TabelaProcessos({ colunas, itens, vazio }: Props) {
  if (!itens.length) {
    return <p className="p-2 text-sm text-gray-600">{vazio ?? "Nenhum processo encontrado."}</p>;
  }
  return (
    <div className="w-full overflow-x-auto">
      <table className="table responsive w-full text-sm">
        <thead>
          <tr>
            {colunas.map((c) => (
              <th className="text-left" key={c}>
                {TITULOS[c]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {itens.map((item, index) => (
            <tr
              className={`${index % 2 === 0 ? "even" : "odd"} align-top`}
              key={`${item.processo.id}-${index}`}
            >
              {colunas.map((c) => (
                <td data-label={TITULOS[c]} key={c}>
                  <Celula coluna={c} item={item} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-2 text-sm text-gray-600">
        <p>
          Para ter acesso a diversas outras informações sobre os processos, tais
          como documentos, vídeos, movimentações, etc. basta clicar no número do
          processo.
        </p>
        <p>
          No exercício em que há processo de recurso, a coluna Situação
          refere-se ao Parecer Prévio emitido em sede de recurso.
        </p>
      </div>
    </div>
  );
}
