import { CSSProperties } from "react";
import { twMerge } from "tailwind-merge";

export type CardSkeletonProps = {
  /** classes do card real (ex.: `lg:col-span-2`), para o skeleton ocupar o mesmo espaço */
  className?: string;
  /** título do card; sem título, o cabeçalho também vira skeleton */
  titulo?: string;
  /** altura mínima do corpo do card */
  altura?: CSSProperties["minHeight"];
};

/** Skeleton de um card (mesmo formato do PanelWithTitle) enquanto os dados dele carregam */
export default function CardSkeleton({
  className,
  titulo,
  altura = "200px",
}: CardSkeletonProps) {
  return (
    <section
      className={twMerge("flex flex-col", className)}
      aria-busy="true"
      aria-label={titulo ? `Carregando ${titulo}...` : "Carregando..."}
    >
      <h5 className="bg-gray-header border flex items-center font-normal px-2 py-1 rounded-t-md min-h-8">
        {titulo ? (
          <span>{titulo}</span>
        ) : (
          <span className="h-4 w-1/3 bg-gray-400/30 rounded animate-pulse" />
        )}
      </h5>
      <div
        className="grow flex flex-col gap-2 border-b border-x p-2 rounded-b-md"
        style={{ minHeight: altura }}
      >
        <div className="h-4 w-1/2 bg-gray-400/30 rounded animate-pulse" />
        <div className="grow bg-gray-400/15 rounded animate-pulse" />
      </div>
    </section>
  );
}
