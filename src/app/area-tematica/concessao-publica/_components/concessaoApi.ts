import { ENV } from "@/shared/env";
import { cache } from "react";

export type ItemNomeValor = { nome: string; valor: number };

export type ValorQuantidade = {
  valor: ItemNomeValor[];
  quantidade: ItemNomeValor[];
};

export type EsferasConcessao = {
  faixas: { min: number; max: number; cor: string; rotulo: string }[];
  esferas: {
    codigoIBGE: string;
    nome: string;
    valor: number;
    cor: string;
    displayValue: string | null;
  }[];
};

/** Linha do sumário (tabela de concessões e filtros do mapa). */
export type ConcessaoSumario = {
  idConcessao: string;
  numeroAnoEdital: string;
  nomeUnidadeGestora: string;
  nome: string;
  subfuncoesGovernos: string[];
  localizacao: string[];
  microrregioes: string[];
  processos?: { numeroCompletoProcesso: string; linkProcesso?: string }[];
  situacao: string;
  valor: number | null;
  vigencia: string;
};

/** GET em `/ConcessaoPublicaControllers/ConcessaoPublica/<acao>` (null em erro). */
export const getConcessaoPublica = cache(
  async <T>(acao: string): Promise<T | null> => {
    try {
      const res = await fetch(
        `${ENV.apiUrl}/ConcessaoPublicaControllers/ConcessaoPublica/${acao}`
      );
      return res.ok && res.status !== 204 ? ((await res.json()) as T) : null;
    } catch {
      return null;
    }
  }
) as <T>(acao: string) => Promise<T | null>;
