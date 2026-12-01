import { ENV } from "@/shared/env";
import { COLOR } from "@/theme/colors";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

type Totais = {
  anoCorrente: number;
  getReceitaArrecadadaTotalEstado: number;
  getReceitaArrecadadaTotalMunicipio: number;
  getDespesaLiquidadaTotalEstado: number;
  getDespesaLiquidadaTotalMunicipio: number;
};

type Props = {
  className?: string;
};

// Os totais do exercício anterior vêm de /api/Settings/GetAll, como no site oficial.
async function getTotais(): Promise<Totais | null> {
  try {
    const res = await fetch(`${ENV.apiUrl}/Settings/GetAll`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    return (await res.json()) as Totais;
  } catch {
    return null;
  }
}

function abreviar(valor: number) {
  const escalas: [number, string][] = [
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"],
  ];
  const [divisor, letra] = escalas.find(([d]) => Math.abs(valor) >= d) ?? [1, ""];
  return `${(valor / divisor).toFixed(1)}${letra}`;
}

function formatarReais(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function Valor({ valor, cor }: { valor: number; cor: string }) {
  return (
    <td
      className="px-4 py-2 text-4xl font-bold text-right"
      style={{ color: cor }}
      title={formatarReais(valor)}
    >
      {abreviar(valor)}
    </td>
  );
}

export default async function ValoresEstadoMunicipiosWidget(props: Props) {
  const totais = await getTotais();
  if (!totais) return null;

  return (
    <div className={twMerge("flex justify-center gap-20 p-12", props.className)}>
      <section>
        <table>
          <thead>
            <tr>
              <th />
              <th className="px-4 text-right text-xl">Estado</th>
              <th className="px-4 text-right text-xl">Municípios</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-right text-xl">Receitas</td>
              <Valor
                valor={totais.getReceitaArrecadadaTotalEstado}
                cor={COLOR.positivo}
              />
              <Valor
                valor={totais.getReceitaArrecadadaTotalMunicipio}
                cor={COLOR.positivo}
              />
            </tr>
            <tr>
              <td className="text-right text-xl">Despesas</td>
              <Valor
                valor={totais.getDespesaLiquidadaTotalEstado}
                cor={COLOR.negativo}
              />
              <Valor
                valor={totais.getDespesaLiquidadaTotalMunicipio}
                cor={COLOR.negativo}
              />
            </tr>
          </tbody>
        </table>
        <p className="mt-2 text-right text-sm text-[#C9CACB]">
          *Referência: {totais.anoCorrente - 1}
        </p>
        <Link
          href={`/indicadores-consolidados/${totais.anoCorrente}`}
          className="button primary mt-4 inline-block"
          prefetch={false}
        >
          Visualize indicadores consolidados
        </Link>
      </section>
    </div>
  );
}
