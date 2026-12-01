import { MultiSerie, SerieItem } from "@/types/Serie";

/** Soma acumulada mês a mês de cada série (`labels`) de uma MultiSerie. */
export function acumularMultiSerie(dados: MultiSerie | null): MultiSerie | null {
  if (!dados) return null;
  const somas = dados.labels.map(() => 0);
  return {
    labels: dados.labels,
    series: dados.series.map((serie) => ({
      name: serie.name,
      values: serie.values.map((v, i) => (somas[i] += v ?? 0)),
    })),
  };
}

/** Soma acumulada mês a mês de uma série simples. */
export function acumularSerie(dados: SerieItem[] | null): SerieItem[] | null {
  if (!dados) return null;
  let soma = 0;
  return dados.map((item) => ({ ...item, valor: (soma += item.valor ?? 0) }));
}
