import { getAnoAtual } from "@/shared/date";
import { redirect } from "next/navigation";

/** A consulta de vínculos (CPF + reCAPTCHA) permanece no site oficial. */
export default function Page() {
  redirect(
    `https://paineldecontrole.tcees.tc.br/areasTematicas/pessoal/consultaVinculo/${getAnoAtual() - 1}/null/null/null/null/1`
  );
}
