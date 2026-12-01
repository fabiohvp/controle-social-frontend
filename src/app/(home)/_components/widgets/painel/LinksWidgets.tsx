"use client";
import useGeolocation from "@/hooks/useGeolocation";
import { useGlobalState } from "@/providers/GlobalProvider";
import { GlobalState } from "@/shared/globalState";
import Image from "next/image";
import Link from "next/link";
import AREAS_TEMATICAS from "./area-tematica.json";
import ESTADO from "./estado.json";
import MUNICIPIOS from "./municipios.json";
import OUTRAS_OPCOES from "./outras-opcoes.json";

type Panel = {
  titulo: string;
  artigos: {
    description: string;
    href: string;
    image: {
      className?: string;
      height: number;
      src: string;
      width: number;
    };
    titulo: string;
  }[];
};

type Row = { className: string; panels: { panel: Panel; cols: number }[] };

// mesmas proporções do painel original (row-municipio-estado / row-areas-tematicas-outros)
const rows: Row[] = [
  {
    className: "grid-cols-[10.11fr_1.89fr]",
    panels: [
      { panel: MUNICIPIOS, cols: 5 },
      { panel: ESTADO, cols: 1 },
    ],
  },
  {
    className: "grid-cols-[8.044fr_3.96fr]",
    panels: [
      { panel: AREAS_TEMATICAS, cols: 4 },
      { panel: OUTRAS_OPCOES, cols: 2 },
    ],
  },
];

const GRID_COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  4: "grid-cols-4",
  5: "grid-cols-5",
};

export default function LinksWidgets() {
  const globalState = useGlobalState();
  const { municipio } = useGeolocation();

  return (
    <div className="grid gap-[10px] mt-6 mb-8">
      {rows.map((row, index) => (
        <div className={`grid gap-5 ${row.className}`} key={index}>
          {row.panels.map(({ panel, cols }) => (
            <section className="grid gap-[10px] content-start" key={panel.titulo}>
              <h3 className="border-b-2 border-b-[#e4e4e4] pb-1">
                {panel.titulo}
              </h3>
              <div className={`grid gap-[14px] ${GRID_COLS[cols]}`}>
                {panel.artigos.map((article, i) => {
                  let href = article.href.replace(
                    "{municipio-nome-normalizado}",
                    municipio.nomeNormalizado
                  );
                  href = replaceAnos(globalState, href);
                  const titulo = article.titulo.replace(
                    "{municipio-nome}",
                    municipio.nome
                  );
                  return (
                    <Link
                      href={href.replace("{municipio-nome}", municipio.nome)}
                      key={i}
                      className="group block h-[150px] text-center leading-[1.1] text-[#112b54] [perspective:1000px]"
                      title={titulo}
                      prefetch={false}
                    >
                      <div className="relative h-full w-full shadow-[0_4px_8px_rgba(33,33,33,0.08)] transition-transform duration-[600ms] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                        <div className="absolute inset-0 flex flex-col items-center justify-end rounded-[5px] border border-[#ececec] bg-[rgba(236,236,236,0.5)] px-[10px] pt-[10px] pb-5 [backface-visibility:hidden]">
                          <div className="flex grow items-center justify-center">
                            <Image
                              alt={titulo}
                              className="max-h-[60px]"
                              height={article.image.height}
                              src={article.image.src}
                              style={{
                                height: article.image.height,
                                width: "auto",
                              }}
                              width={article.image.width}
                            />
                          </div>
                          <span className="mx-[5px] mt-[5px] text-[clamp(12px,1.1vw,20px)] leading-[1.2]">
                            {titulo}
                          </span>
                        </div>
                        <div className="absolute inset-0 rounded-[5px] bg-[#f8db72] p-2 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                          <span className="mx-[5px] mt-[10px] block text-[clamp(12px,1.1vw,20px)] font-bold leading-[1.2]">
                            {titulo}
                          </span>
                          <p className="text-sm">{article.description}</p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ))}
    </div>
  );
}

function replaceAnos(globalState: GlobalState, href: string) {
  href = href.replace(
    "{boletins-ano}",
    globalState.anos.boletins.anoAtual.toString()
  );
  href = href.replace(
    "{estado-ano}",
    globalState.anos.estado.anoAtual.toString()
  );
  href = href.replace(
    "{folha-de-pagamento-ano}",
    globalState.anos.folhaDePagamento.anoAtual.toString()
  );
  href = href.replace(
    "{municipio-ano}",
    globalState.anos.municipio.anoAtual.toString()
  );
  href = href.replace(
    "{obrigacao-de-envio-ano}",
    globalState.anos.obrigacaoEnvio.anoAtual.toString()
  );
  href = href.replace(
    "{prestacao-de-conta-ano}",
    globalState.anos.prestacaoDeConta.anoAtual.toString()
  );
  return href;
}
