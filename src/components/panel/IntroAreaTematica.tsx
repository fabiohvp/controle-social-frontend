import { ReactNode } from "react";
import PanelWithTitleCollapsible from "./PanelWithTitleCollapsible";

type Props = {
  titulo: string;
  paragrafos: ReactNode[];
  logo?: ReactNode;
  /** lista de notas após os parágrafos (ex.: saneamento) */
  notas?: ReactNode[];
  tituloNotas?: string;
};

/** Painel introdutório recolhível das áreas temáticas (textos do site oficial). */
export default function IntroAreaTematica({
  titulo,
  paragrafos,
  logo,
  notas,
  tituloNotas = "Notas:",
}: Props) {
  return (
    <PanelWithTitleCollapsible
      header={titulo}
      headerProps={{ className: "font-bold text-xl" }}
    >
      <div>
        {paragrafos.map((p, i) => (
          <p key={i} className={i ? "mt-2" : undefined}>
            {p}
          </p>
        ))}
        {notas && (
          <>
            <p className="mt-2 font-bold">{tituloNotas}</p>
            <ul className="styled">
              {notas.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      {logo && <div className="center w-4/12">{logo}</div>}
    </PanelWithTitleCollapsible>
  );
}
