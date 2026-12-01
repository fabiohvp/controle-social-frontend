import { ReactNode, Suspense } from "react";
import CardSkeleton, { CardSkeletonProps } from "./CardSkeleton";

type Props<T> = CardSkeletonProps & {
  /** promise já iniciada (sem await) com os dados do card */
  dados: Promise<T>;
  /** renderiza o card quando os dados chegam */
  children: (dados: T) => ReactNode;
  /** skeleton próprio, quando o componente renderiza mais de um card */
  fallback?: ReactNode;
};

/**
 * Card que carrega de forma independente: mostra o próprio skeleton até a
 * promise resolver. Inicie as promises antes (sem await) para buscar em paralelo.
 *
 * @example
 * const sumario = getDadosApiEsfera<Sumario>(esfera, ano, "Educacao/GetSumario");
 * <CarregarCard dados={sumario} titulo="Aplicação" className="lg:col-span-2">
 *   {(s) => <CardAplicacao valor={s?.aplicacao} ... />}
 * </CarregarCard>
 */
export default function CarregarCard<T>({
  dados,
  children,
  fallback,
  ...skeleton
}: Props<T>) {
  return (
    <Suspense fallback={fallback ?? <CardSkeleton {...skeleton} />}>
      <Aguardar dados={dados}>{children}</Aguardar>
    </Suspense>
  );
}

async function Aguardar<T>({
  dados,
  children,
}: Pick<Props<T>, "dados" | "children">) {
  return <>{children(await dados)}</>;
}
