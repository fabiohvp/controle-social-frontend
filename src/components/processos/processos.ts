/** Processo retornado pelos endpoints `*Controllers/Fiscalizacao/GetProcessos` e `*\/PrestacaoConta/*` */
export type ResponsavelProcesso = {
  idPessoa?: number;
  nome: string;
  resultado?: string | null;
  deliberacao?: string | null;
  idDocumentoDeliberacao?: number | null;
  chaveSegurancaDeliberacao?: string | null;
  idProcessoEtceesRecurso?: number | null;
  numeroCompletoRecurso?: string | null;
  chaveSegurancaRecurso?: string | null;
  possuiITC?: boolean;
};

export type ItemProcesso = {
  chaveSeguranca: string;
  processo: {
    id: number;
    numeroCompleto: string;
    descricaoClassificacaoProcesso: string;
    relator?: string | null;
    possuiITC?: boolean;
    dataEntrega?: string | null;
    dataAnaliseInicial?: string | null;
    unidadesGestoras: { codigo: string; nome: string }[];
    responsaveis: ResponsavelProcesso[];
  };
};

export function getUrlProcesso(id: number, chave: string) {
  return `https://www.tcees.tc.br/consultas/processo/detalhar-processo-id?idProcesso=${id}&key=${chave}`;
}

export function getUrlDocumento(id: number, chave: string) {
  return `https://servicos.tcees.tc.br/DocumentoDisponibilizado/BaixarDocumentoDisponibilizado?idDocumento=${id}&key=${chave}`;
}

/** Situação de cada responsável, como no site oficial */
export function getSituacaoResponsavel(responsavel: ResponsavelProcesso) {
  if (responsavel.resultado) return responsavel.resultado;
  return responsavel.possuiITC
    ? "Aguardando apreciação do colegiado"
    : "Aguardando instrução técnica";
}
