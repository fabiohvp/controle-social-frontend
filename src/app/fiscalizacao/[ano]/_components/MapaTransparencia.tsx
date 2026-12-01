"use client";
import MapaEsChart from "@/components/charts/MapaEsChart";

type Props = {
  ano: string;
  itens: { cor: string; nome: string; texto: string }[];
};

/** Mapa do ES colorido pela faixa de cada município */
export default function MapaTransparencia({ ano, itens }: Props) {
  return (
    <MapaEsChart
      aria-label="Municípios por faixa (mapa)"
      chartGeoOptions={{ tooltip: { show: true } }}
      getUrlMunicipio={(nome) => `/municipio/${ano}/${nome}/visao-geral`}
      selectedRegions={itens.map((i) => ({
        name: i.nome,
        itemStyle: { color: i.cor },
        silent: false,
        tooltip: { formatter: `${i.nome}<br/><b>${i.texto}</b>` },
      }))}
      style={{ height: "360px" }}
    />
  );
}
