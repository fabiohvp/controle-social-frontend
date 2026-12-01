"use client";
import DropdownLinks from "@/components/dropdowns/dropdown/DropdownLinks";
import {
  DropdownValue,
  createDropdownValue,
} from "@/components/dropdowns/dropdown/DropdownValue";
import { dropdownStartsWithComparer } from "@/components/dropdowns/dropdown/dropdownComparers";
import { useParams, usePathname } from "next/navigation";
import {
  FolhaDePagamentoPageProps,
  PAGINAS_FOLHA_DE_PAGAMENTO,
  generateFolhaDePagamentoUrl,
  getPagina,
} from "../../../routes";

const FOLHA_DE_PAGAMENTO_PAGINAS: Map<string, DropdownValue<string>> = new Map(
  PAGINAS_FOLHA_DE_PAGAMENTO.map((p) => [p.titulo, createDropdownValue(p.slug)])
);

export default function BreadcrumbFolhaDePagamentoPaginas() {
  const pathname = usePathname();
  const routeParams = useParams() as FolhaDePagamentoPageProps;
  const pagina = getPagina(pathname);

  return (
    <li>
      <DropdownLinks
        comparer={dropdownStartsWithComparer}
        generateUrl={(item) =>
          generateFolhaDePagamentoUrl({
            ...routeParams,
            pathname,
            pagina: item[1].value,
          })
        }
        items={FOLHA_DE_PAGAMENTO_PAGINAS}
        selected={createDropdownValue(pagina)}
      />
    </li>
  );
}
