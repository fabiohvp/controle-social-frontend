import MapaEsChart from "@/components/charts/MapaEsChart";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import LinksWidgets from "./LinksWidgets";

type Props = {
  className?: string;
};

export default function PainelWidget(props: Props) {
  return (
    <div
      className={twMerge(
        "grid grid-cols-[9fr_3fr] gap-x-[30px]",
        props.className
      )}
    >
      <div className="overflow-auto">
        <h2>
          Painel de Controle: a sua ferramenta de fiscalização dos órgãos
          públicos capixabas
        </h2>
        <p className="text-[#777] text-xl mt-2">
          Mais de 200 painéis interativos com indicadores e gráficos
          atualizados
        </p>
        <LinksWidgets />
        <p className="gray-dark text-[21px] leading-7">
          O TCE-ES recebe dados dos órgãos públicos capixabas e os disponibiliza
          aqui, em formato simples e acessível, para você fiscalizar o uso do
          recurso público.
        </p>
      </div>
      <div className="relative" style={{ containerType: "size" }}>
        <div className="absolute inset-0">
          <MapaEsChart />
        </div>
        {/* posição relativa ao mapa, igual ao painel original */}
        <Image
          alt=""
          className="absolute"
          height={230}
          src="/images/person-mapa.png"
          style={{
            height: 230,
            width: "auto",
            inset:
              "calc(50% + (0.215 * min(100cqh, 162.8cqw))) auto auto calc(50% + (0.25 * min(100cqw, 61.4cqh)))",
            transform: "translate(-4.5%, -2.6%)",
          }}
          width={89}
        />
      </div>
    </div>
  );
}
