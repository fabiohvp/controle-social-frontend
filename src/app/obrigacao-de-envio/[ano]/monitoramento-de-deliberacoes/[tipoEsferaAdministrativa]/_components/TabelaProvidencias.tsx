"use client";
import SortableTable, {
  SortableTableColumn,
} from "@/components/tables/SortableTable";
import { normalize } from "@/formatters/string";
import { useMemo, useState } from "react";
import { ProvidenciaItem } from "./MonitoramentoConteudo";

const TAMANHOS_PAGINA = [10, 25, 50, 100];

function getIdDocumento(idDocumento?: string | null) {
  return idDocumento?.match(/idDocumento=(\d+)/)?.[1];
}

const COLUNAS: SortableTableColumn<ProvidenciaItem>[] = [
  {
    key: "deliberacao",
    header: "Deliberação",
    getSortValue: (p) => p.numeroCompletoDeliberacao,
    render: (p) => {
      const id = getIdDocumento(p.idDocumento);
      return (
        <>
          {id ? (
            <a
              className="text-link"
              href={`/api/fiscalizacao/iege/documento?id=${id}`}
              rel="noreferrer"
              target="_blank"
            >
              {p.numeroCompletoDeliberacao}
            </a>
          ) : (
            p.numeroCompletoDeliberacao
          )}
          <br />
          <span className="text-xs">{p.tipoDeliberacao}</span>
        </>
      );
    },
  },
  {
    key: "tipo",
    header: "Tipo",
    getSortValue: (p) => p.tipoProvidencia,
    render: (p) => p.tipoProvidencia,
  },
  {
    key: "descricao",
    header: "Descrição",
    getSortValue: (p) => p.descricao,
    className: "min-w-[16rem] max-w-md text-xs",
    render: (p) => (
      <span className="line-clamp-3" title={p.descricao}>
        {p.descricaoReduzida || p.descricao}
      </span>
    ),
  },
  {
    key: "esferas",
    header: "Esferas Administrativas",
    getSortValue: (p) => p.municipios?.join(", "),
    className: "min-w-[10rem] text-xs",
    render: (p) => p.municipios?.join(", "),
  },
  {
    key: "orgaos",
    header: "Órgãos públicos",
    getSortValue: (p) => p.nomes?.join(", "),
    className: "min-w-[10rem] text-xs",
    render: (p) => p.nomes?.join(", "),
  },
  {
    key: "classificacao",
    header: "Classificação",
    getSortValue: (p) => p.classificacao,
    className: "text-xs",
    render: (p) => p.classificacao,
  },
  {
    key: "situacao",
    header: "Situação",
    getSortValue: (p) => p.situacaoProvidencia,
    className: "text-xs",
    render: (p) => p.situacaoProvidencia,
  },
  {
    key: "prazo",
    header: "Prazo",
    align: "center",
    getSortValue: (p) => {
      const [dia, mes, ano] = (p.prazo ?? "").split("/");
      return ano ? `${ano}${mes}${dia}` : null;
    },
    className: "whitespace-nowrap",
    render: (p) => p.prazo || "-",
  },
  {
    key: "ano",
    header: "Ano exercício",
    align: "center",
    getSortValue: (p) => p.ano,
    render: (p) => p.ano,
  },
];

export default function TabelaProvidencias({
  providencias,
}: {
  providencias: ProvidenciaItem[];
}) {
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(0);
  const [tamanho, setTamanho] = useState(TAMANHOS_PAGINA[0]);

  const filtradas = useMemo(() => {
    const termo = normalize(busca.trim());
    if (!termo) return providencias;
    return providencias.filter((p) =>
      normalize(
        [
          p.numeroCompletoDeliberacao,
          p.tipoDeliberacao,
          p.tipoProvidencia,
          p.descricao,
          p.municipios?.join(" "),
          p.nomes?.join(" "),
          p.classificacao,
          p.situacaoProvidencia,
          p.prazo,
          p.ano,
        ].join(" ")
      ).includes(termo)
    );
  }, [busca, providencias]);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / tamanho));
  const paginaAtual = Math.min(pagina, totalPaginas - 1);
  const inicio = paginaAtual * tamanho;
  const visiveis = filtradas.slice(inicio, inicio + tamanho);

  return (
    <div className="flex flex-col gap-2 p-2 w-full">
      <label className="flex items-center gap-2 text-sm self-end">
        Busca
        <input
          className="border px-2 py-1 rounded"
          onChange={(e) => {
            setBusca(e.target.value);
            setPagina(0);
          }}
          type="search"
          value={busca}
        />
      </label>
      <SortableTable
        caption="Providências"
        columns={COLUNAS}
        getRowKey={(p, i) => `${p.numeroCompletoDeliberacao}-${inicio + i}`}
        rows={visiveis}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>
          {filtradas.length
            ? `Mostrando de ${inicio + 1} até ${inicio + visiveis.length} de ${filtradas.length} registros`
            : "Nenhum registro encontrado"}
        </span>
        <div className="flex items-center gap-2">
          <button
            className="button text-xs"
            disabled={paginaAtual === 0}
            onClick={() => setPagina(paginaAtual - 1)}
            type="button"
          >
            Anterior
          </button>
          <span>
            {paginaAtual + 1} / {totalPaginas}
          </span>
          <button
            className="button text-xs"
            disabled={paginaAtual >= totalPaginas - 1}
            onClick={() => setPagina(paginaAtual + 1)}
            type="button"
          >
            Próxima
          </button>
          <select
            aria-label="Registros por página"
            className="border px-1 py-1 rounded"
            onChange={(e) => {
              setTamanho(Number(e.target.value));
              setPagina(0);
            }}
            value={tamanho}
          >
            {TAMANHOS_PAGINA.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
