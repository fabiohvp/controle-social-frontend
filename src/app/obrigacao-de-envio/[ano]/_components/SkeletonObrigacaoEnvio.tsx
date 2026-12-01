import CardSkeleton from "@/components/loading/CardSkeleton";

/** Skeleton de cada card da página de remessas (mesma grade do ObrigacaoEnvioLayout) */
export default function SkeletonObrigacaoEnvio({ quantidade = 6 }: { quantidade?: number }) {
  return (
    <div className="grid gap-2 lg:grid-cols-[auto_30%]">
      <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-max gap-2">
        {Array.from({ length: quantidade }, (_, i) => (
          <CardSkeleton key={i} altura="220px" />
        ))}
      </div>
      <CardSkeleton altura="480px" />
    </div>
  );
}
