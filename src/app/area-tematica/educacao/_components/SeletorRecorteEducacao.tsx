"use client";
import { useGlobalState } from "@/providers/GlobalProvider";
import { usePathname, useRouter } from "next/navigation";
import type { RecorteEducacao, RedeEducacao } from "./ProfissionaisEducacao";

const REDES: [RedeEducacao, string][] = [
  ["todos", "Todas as redes"],
  ["estadual", "Rede estadual"],
  ["municipal", "Rede municipal"],
];

/** Seletor de rede (todas/estadual/municipal) e município das páginas Profissionais e Inativos. */
export default function SeletorRecorteEducacao({ recorte }: { recorte: RecorteEducacao }) {
  const router = useRouter();
  const pathname = usePathname();
  const { municipios } = useGlobalState();

  function navegar(rede: RedeEducacao, municipio?: string) {
    const params = new URLSearchParams();
    if (rede !== "todos") params.set("rede", rede);
    if (rede === "municipal" && municipio && municipio !== "todos") {
      params.set("municipio", municipio);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <label htmlFor="recorte-rede">Rede:</label>
      <select
        id="recorte-rede"
        className="border rounded px-2 py-1"
        value={recorte.rede}
        onChange={(e) => navegar(e.target.value as RedeEducacao, recorte.municipio)}
      >
        {REDES.map(([valor, rotulo]) => (
          <option key={valor} value={valor}>
            {rotulo}
          </option>
        ))}
      </select>
      {recorte.rede === "municipal" && (
        <>
          <label htmlFor="recorte-municipio">Município:</label>
          <select
            id="recorte-municipio"
            className="border rounded px-2 py-1"
            value={recorte.municipio}
            onChange={(e) => navegar("municipal", e.target.value)}
          >
            <option value="todos">Todos os municípios</option>
            {municipios.map((m) => (
              <option key={m.codigo} value={m.codigo}>
                {m.nome}
              </option>
            ))}
          </select>
        </>
      )}
    </div>
  );
}
