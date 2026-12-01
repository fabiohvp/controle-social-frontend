"use client";
import PanelWithTitle from "@/components/panel/PanelWithTitle";
import { formatCurrency } from "@/formatters/number";
import { ReactNode, useMemo, useState } from "react";
import { FaExternalLinkAlt, FaSearch } from "react-icons/fa";
import type { ConcessaoSumario } from "../../_components/concessaoApi";

type Licitante = { cnpj: string; nome: string; vencedor?: boolean };

type Contrato = {
  numero?: string;
  valor?: number;
  criterioReajustamento?: string;
  inicioVigencia?: string;
  fimVigenciaCorrigido?: string;
  prorrogavel?: boolean;
  dataAssinatura?: string;
  garantiaPropostaLicitante?: number;
  garantiaInicialExecucao?: number;
  verificadorIndependente?: boolean;
  aditivos?: {
    numero?: string;
    objeto?: string;
    valor?: number;
    dataAssinatura?: string;
    inicioVigencia?: string;
    fimVigencia?: string;
  }[];
  concessionarios?: { cnpj: string; nome: string }[];
  verificadoresIndependentes?: {
    cnpj: string;
    nome: string;
    valorContrato?: number;
    dataAssinaturaContrato?: string;
    dataFimPrevisto?: string;
  }[];
  documentos?: { link?: string }[];
};

type Processo = {
  numeroCompletoProcesso?: string;
  link?: string;
  beneficios?: {
    tipoBeneficio: string;
    valorBeneficio: number;
    estado?: string;
  }[];
  deliberacoes?: {
    numeroCompletoDeliberacao?: string;
    link?: string;
    determinacao?: string;
    recomendacao?: string;
  }[];
};

export type ConcessaoDetalhada = {
  id: string | number;
  tipoConcessao: string;
  numeroAnoEdital: string;
  dataPublicacaoEdital?: string;
  criterioJulgamento?: string;
  nomeUnidadeGestora: string;
  situacaoConcessao: string;
  objeto: string;
  entidadeEstruturadora?: string;
  formaContratacaoEstruturacao?: string;
  valorTetoRessarcimento?: number;
  ressarcimentoEstudo?: number;
  aportePublicoRecursos?: boolean;
  prazoConcessaoAnos?: number;
  prazoConcessaoMeses?: number;
  setores?: string[];
  servicos?: string[];
  licitantes?: Licitante[];
  documentosEdital?: { link?: string }[];
  esferasAdministrativas?: { nome: string }[];
  contratos?: Contrato[];
  processos?: Processo[];
};

type Props = {
  sumario: ConcessaoSumario[];
  detalhes: ConcessaoDetalhada[];
};

const POR_PAGINA = 5;
const URL_LEGADO = "https://paineldecontrole.tcees.tc.br";

/** "2014-06-17T00:00:00" -> "17/06/2014" (sem conversão de fuso) */
function data(valor?: string | null) {
  if (!valor) return "-";
  const [ano, mes, dia] = valor.slice(0, 10).split("-");
  return dia && mes && ano ? `${dia}/${mes}/${ano}` : "-";
}

const simNao = (valor?: boolean) => (valor ? "Sim" : "Não");
const textoOuTraco = (valor?: string | null) =>
  valor && valor !== "SemValor" ? valor : "-";

function Link({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return <>{children}</>;
  const url = href.startsWith("/") ? `${URL_LEGADO}${href}` : href;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="whitespace-nowrap text-primary hover:underline"
    >
      {children} <FaExternalLinkAlt className="inline text-[0.6rem]" />
    </a>
  );
}

/** Rótulo + valor em linhas próprias (como no legado). */
function Campo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div>
      <div className="font-semibold text-gray-600">{rotulo}</div>
      <div>{children}</div>
    </div>
  );
}

function Lista({ itens }: { itens: string[] }) {
  if (!itens.length) return <>-</>;
  return (
    <ul>
      {itens.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function prazo(c: ConcessaoDetalhada) {
  const partes: string[] = [];
  if (c.prazoConcessaoAnos) partes.push(`${c.prazoConcessaoAnos} anos`);
  if (c.prazoConcessaoMeses) partes.push(`${c.prazoConcessaoMeses} meses`);
  return partes.join(" e ") || "-";
}

function ContratoDetalhes({ contrato }: { contrato: Contrato }) {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <Campo rotulo="N° do contrato:">
          <Link href={contrato.documentos?.[0]?.link}>
            {contrato.numero || "-"}
          </Link>
        </Campo>
        <Campo rotulo="Valor:">{formatCurrency(contrato.valor ?? 0)}</Campo>
        <Campo rotulo="Critério de reajustamento:">
          {textoOuTraco(contrato.criterioReajustamento)}
        </Campo>
        <Campo rotulo="Data da assinatura:">{data(contrato.dataAssinatura)}</Campo>
        <Campo rotulo="Prorrogavel:">{simNao(contrato.prorrogavel)}</Campo>
        <Campo rotulo="Vigência:">
          {`${data(contrato.inicioVigencia)} até ${data(contrato.fimVigenciaCorrigido)}`}
        </Campo>
        <Campo rotulo="Garantia das propostas pelos licitantes:">
          {formatCurrency(contrato.garantiaPropostaLicitante ?? 0)}
        </Campo>
        <Campo rotulo="Garantia inicial do vencedor para execução do contrato:">
          {formatCurrency(contrato.garantiaInicialExecucao ?? 0)}
        </Campo>
        <Campo rotulo="Possui verificador independente">
          {simNao(contrato.verificadorIndependente)}
        </Campo>
      </div>
      <Campo rotulo="Concessionário">
        <Lista
          itens={(contrato.concessionarios ?? []).map(
            (c) => `${c.cnpj} - ${c.nome}`
          )}
        />
      </Campo>
      <div>
        <div className="font-semibold text-gray-600">Aditivos</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-gray-600">
                <th className="p-1">Número</th>
                <th className="p-1">Valor</th>
                <th className="p-1">Objeto</th>
                <th className="p-1">Prazo</th>
                <th className="p-1">Vigência</th>
              </tr>
            </thead>
            <tbody>
              {contrato.aditivos?.length ? (
                contrato.aditivos.map((a, i) => (
                  <tr key={i} className="border-b align-top">
                    <td className="p-1">{a.numero}</td>
                    <td className="p-1">{formatCurrency(a.valor ?? 0)}</td>
                    <td className="p-1">{a.objeto}</td>
                    <td className="p-1">{data(a.dataAssinatura)}</td>
                    <td className="p-1">
                      {`${data(a.inicioVigencia)} até ${data(a.fimVigencia)}`}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-1 text-center">
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function DetalhamentoConcessoes({ sumario, detalhes }: Props) {
  const ordenado = useMemo(
    () =>
      [...sumario].sort(
        (a, b) => (b.valor ?? -Infinity) - (a.valor ?? -Infinity)
      ),
    [sumario]
  );
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(0);
  const [selecionado, setSelecionado] = useState<string | undefined>(
    ordenado[0]?.idConcessao
  );

  const filtrado = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return ordenado;
    return ordenado.filter((c) =>
      [
        c.nomeUnidadeGestora,
        c.nome,
        c.numeroAnoEdital,
        c.situacao,
        c.vigencia,
        ...(c.subfuncoesGovernos ?? []),
        ...(c.processos ?? []).map((p) => p.numeroCompletoProcesso),
      ]
        .join(" ")
        .toLowerCase()
        .includes(termo)
    );
  }, [busca, ordenado]);

  const totalPaginas = Math.max(1, Math.ceil(filtrado.length / POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas - 1);
  const inicio = paginaAtual * POR_PAGINA;
  const linhas = filtrado.slice(inicio, inicio + POR_PAGINA);

  const concessao = detalhes.find((d) => String(d.id) === selecionado);
  const vencedor = concessao?.licitantes?.find((l) => l.vencedor);

  return (
    <div className="flex flex-col gap-4">
      <PanelWithTitle header="Concessões" bodyProps={{ className: "flex-col gap-2" }}>
        <div className="relative ml-auto w-full max-w-xs">
          <FaSearch className="absolute left-2 top-2.5 text-gray-400" />
          <input
            type="search"
            aria-label="Busca"
            className="w-full rounded border py-1 pl-8 pr-2"
            placeholder="Busca"
            value={busca}
            onChange={(e) => {
              setBusca(e.target.value);
              setPagina(0);
            }}
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left text-gray-700">
              <tr>
                <th className="p-2" />
                <th className="p-2">Concedente</th>
                <th className="p-2">Tipo Concessão</th>
                <th className="p-2">Edital</th>
                <th className="p-2">Processos</th>
                <th className="p-2">Serviço</th>
                <th className="p-2">Vigência</th>
                <th className="p-2">Situação</th>
                <th className="p-2 text-right">Valor</th>
              </tr>
            </thead>
            <tbody>
              {linhas.length ? (
                linhas.map((c) => (
                  <tr
                    key={c.idConcessao}
                    className={`cursor-pointer border-t align-top hover:bg-blue-50 ${
                      c.idConcessao === selecionado ? "bg-blue-100" : ""
                    }`}
                    onClick={() => setSelecionado(c.idConcessao)}
                  >
                    <td className="p-2">
                      <input
                        type="radio"
                        name="concessao"
                        aria-label={`Selecionar ${c.nomeUnidadeGestora} ${c.numeroAnoEdital}`}
                        checked={c.idConcessao === selecionado}
                        onChange={() => setSelecionado(c.idConcessao)}
                      />
                    </td>
                    <td className="p-2">{c.nomeUnidadeGestora}</td>
                    <td className="p-2">{c.nome}</td>
                    <td className="p-2">{c.numeroAnoEdital}</td>
                    <td className="p-2">
                      {(c.processos ?? []).map((p) => (
                        <div key={p.numeroCompletoProcesso}>
                          <Link href={p.linkProcesso}>{p.numeroCompletoProcesso}</Link>
                        </div>
                      ))}
                    </td>
                    <td className="p-2">{(c.subfuncoesGovernos ?? []).join(", ")}</td>
                    <td className="p-2">{c.vigencia}</td>
                    <td className="p-2">{c.situacao}</td>
                    <td className="p-2 text-right">
                      {c.valor === null ? "-" : formatCurrency(c.valor)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="p-2 text-center">
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span>
            {filtrado.length
              ? `Mostrando de ${inicio + 1} até ${inicio + linhas.length} de ${filtrado.length} registros`
              : "Mostrando 0 registros"}
          </span>
          <span className="flex items-center gap-1">
            <button
              type="button"
              className="rounded border px-2 disabled:opacity-40"
              disabled={paginaAtual === 0}
              onClick={() => setPagina(paginaAtual - 1)}
            >
              Anterior
            </button>
            <span>
              {paginaAtual + 1} / {totalPaginas}
            </span>
            <button
              type="button"
              className="rounded border px-2 disabled:opacity-40"
              disabled={paginaAtual >= totalPaginas - 1}
              onClick={() => setPagina(paginaAtual + 1)}
            >
              Próxima
            </button>
          </span>
        </div>
      </PanelWithTitle>

      {concessao && (
        <>
          <PanelWithTitle header="Participantes e Licitação">
            <div className="grid w-full grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <Campo rotulo="Tipo:">{concessao.tipoConcessao}</Campo>
              <Campo rotulo="Edital:">
                <Link href={concessao.documentosEdital?.[0]?.link}>
                  {concessao.numeroAnoEdital}
                </Link>
              </Campo>
              <Campo rotulo="Data da publicação do edital:">
                {data(concessao.dataPublicacaoEdital)}
              </Campo>
              <Campo rotulo="Critério de julgamento">
                {textoOuTraco(concessao.criterioJulgamento)}
              </Campo>
              <Campo rotulo="Concedente">{concessao.nomeUnidadeGestora}</Campo>
              <Campo rotulo="Prazo da Concessão:">{prazo(concessao)}</Campo>
              <Campo rotulo="Situação:">{concessao.situacaoConcessao}</Campo>
              <Campo rotulo="Setores">
                <Lista itens={concessao.setores ?? []} />
              </Campo>
              <Campo rotulo="Serviços">
                <Lista itens={concessao.servicos ?? []} />
              </Campo>
              <div className="sm:col-span-2 lg:col-span-3">
                <Campo rotulo="Objeto">{concessao.objeto}</Campo>
              </div>
              <Campo rotulo="Entidade Estruturadora:">
                {textoOuTraco(concessao.entidadeEstruturadora)}
              </Campo>
              <Campo rotulo="Forma de contratação:">
                {textoOuTraco(concessao.formaContratacaoEstruturacao)}
              </Campo>
              <Campo rotulo="Teto de ressarcimento:">
                {formatCurrency(concessao.valorTetoRessarcimento ?? 0)}
              </Campo>
              <Campo rotulo="Ressarcimento do estudo:">
                {formatCurrency(concessao.ressarcimentoEstudo ?? 0)}
              </Campo>
              <Campo rotulo="Aporte Público de Recursos:">
                {simNao(concessao.aportePublicoRecursos)}
              </Campo>
              <Campo rotulo="Vencedor da licitação">
                {vencedor ? `${vencedor.cnpj} - ${vencedor.nome}` : "-"}
              </Campo>
              <Campo rotulo="Nº de licitantes:">
                {concessao.licitantes?.length ?? 0}
              </Campo>
              <Campo rotulo="Licitantes">
                <Lista
                  itens={(concessao.licitantes ?? []).map(
                    (l) => `${l.cnpj} - ${l.nome}`
                  )}
                />
              </Campo>
              <Campo rotulo="Localização">
                <Lista
                  itens={(concessao.esferasAdministrativas ?? []).map(
                    (e) => e.nome
                  )}
                />
              </Campo>
            </div>
          </PanelWithTitle>

          <PanelWithTitle header="Contrato" bodyProps={{ className: "flex-col gap-4" }}>
            {concessao.contratos?.length ? (
              concessao.contratos.map((contrato, i) => (
                <ContratoDetalhes key={contrato.numero ?? i} contrato={contrato} />
              ))
            ) : (
              <span className="text-sm">Nenhum registro encontrado.</span>
            )}
          </PanelWithTitle>

          <PanelWithTitle header="Verificador Independente">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-gray-600">
                    <th className="p-1">Responsável</th>
                    <th className="p-1">Valor</th>
                    <th className="p-1">Data da Assinatura</th>
                    <th className="p-1">Data Prevista para Fim do Contrato</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    const verificadores = (concessao.contratos ?? []).flatMap(
                      (c) => c.verificadoresIndependentes ?? []
                    );
                    return verificadores.length ? (
                      verificadores.map((v, i) => (
                        <tr key={i} className="border-b">
                          <td className="p-1">{`${v.cnpj} - ${v.nome}`}</td>
                          <td className="p-1">{formatCurrency(v.valorContrato ?? 0)}</td>
                          <td className="p-1">{data(v.dataAssinaturaContrato)}</td>
                          <td className="p-1">{data(v.dataFimPrevisto)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-1 text-center">
                          Nenhum registro encontrado.
                        </td>
                      </tr>
                    );
                  })()}
                </tbody>
              </table>
            </div>
          </PanelWithTitle>

          <PanelWithTitle header="Atuação TCE">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-gray-600">
                    <th className="p-1">Processos</th>
                    <th className="p-1">Beneficios</th>
                    <th className="p-1">Deliberação</th>
                    <th className="p-1">Determinação</th>
                    <th className="p-1">Recomendação</th>
                  </tr>
                </thead>
                <tbody>
                  {concessao.processos?.length ? (
                    concessao.processos.map((p, i) => {
                      const deliberacoes = p.deliberacoes ?? [];
                      return (
                        <tr key={i} className="border-b align-top">
                          <td className="p-1">
                            <Link href={p.link}>{p.numeroCompletoProcesso}</Link>
                          </td>
                          <td className="p-1">
                            {p.beneficios?.length
                              ? p.beneficios.map((b, j) => (
                                  <div key={j}>
                                    {[b.tipoBeneficio, b.estado, formatCurrency(b.valorBeneficio)]
                                      .filter(Boolean)
                                      .join(" - ")}
                                  </div>
                                ))
                              : "-"}
                          </td>
                          <td className="p-1">
                            {deliberacoes.length
                              ? deliberacoes.map((d, j) => (
                                  <div key={j}>
                                    <Link href={d.link}>{d.numeroCompletoDeliberacao}</Link>
                                  </div>
                                ))
                              : "-"}
                          </td>
                          <td className="p-1">
                            {deliberacoes.map((d) => d.determinacao).filter(Boolean).join("; ") || "-"}
                          </td>
                          <td className="p-1">
                            {deliberacoes.map((d) => d.recomendacao).filter(Boolean).join("; ") || "-"}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-1 text-center">
                        Nenhum registro encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </PanelWithTitle>
        </>
      )}
    </div>
  );
}
