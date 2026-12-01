import MapaEsChart from "@/components/charts/MapaEsChart";
import { twMerge } from "tailwind-merge";
import LinksWidgets from "./LinksWidgets";

type Props = {
  className?: string;
};

export default function PainelWidget(props: Props) {
  return (
    <div
      className={twMerge(
        "grid grid-cols-[77%_auto] xl:grid-cols-[70%_auto]",
        props.className
      )}
    >
      <div className="overflow-auto">
        <h2>
          Painel de Controle: a sua ferramenta de fiscalização dos órgãos
          públicos capixabas
        </h2>
        <p className="gray-dark text-xl mt-2">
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
      <div className="flex justify-center">
        <MapaEsChart />
      </div>
    </div>
  );
}
