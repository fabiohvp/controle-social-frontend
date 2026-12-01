"use client";
import DropdownLinks from "@/components/dropdowns/dropdown/DropdownLinks";
import {
  DropdownValue,
  createDropdownValue,
} from "@/components/dropdowns/dropdown/DropdownValue";
import { useParams, usePathname } from "next/navigation";
import {
  ObrigacaoEnvioGrupo,
  generateObrigacaoEnvioGrupoUrl,
  getGrupo,
} from "../routes";

const GRUPOS: Map<string, DropdownValue<ObrigacaoEnvioGrupo>> = new Map([
  ["Remessas", createDropdownValue<ObrigacaoEnvioGrupo>("remessas")],
  [
    "Monitoramento de deliberações",
    createDropdownValue<ObrigacaoEnvioGrupo>("monitoramento-de-deliberacoes"),
  ],
]);

export default function BreadcrumbObrigacaoEnvioGrupos() {
  const pathname = usePathname();
  const routeParams = useParams<{ ano: string }>();

  return (
    <li>
      <DropdownLinks
        generateUrl={(item) =>
          generateObrigacaoEnvioGrupoUrl({
            ano: routeParams.ano,
            grupo: item[1].value as ObrigacaoEnvioGrupo,
          })
        }
        items={GRUPOS}
        selected={createDropdownValue(getGrupo(pathname))}
      />
    </li>
  );
}
