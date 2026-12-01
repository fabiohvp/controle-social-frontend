import { ReactNode } from "react";
import { AvisoDeclaratorio } from "@/components/previdencia/AvisoPrevidencia";
import ContribuicoesPrevidenciarias from "@/components/previdencia/contribuicoes-previdenciarias/ContribuicoesPrevidenciarias";
import Despesas from "@/components/previdencia/despesas/Despesas";
import Patrimonio from "@/components/previdencia/patrimonio/Patrimonio";
import PlanoAmortizacao from "@/components/previdencia/plano-amortizacao/PlanoAmortizacao";
import ProjecoesAtuariais from "@/components/previdencia/projecoes-atuariais/ProjecoesAtuariais";
import Receitas from "@/components/previdencia/receitas/Receitas";
import ResultadoAtuarial from "@/components/previdencia/resultado-atuarial/ResultadoAtuarial";
import Segurados from "@/components/previdencia/segurados/Segurados";
import SituacaoPrevidenciaria from "@/components/previdencia/situacao-previdenciaria/SituacaoPrevidenciaria";
import { getEsferaMunicipio } from "@/shared/esfera";
import { redirecionarParaPaginaPadrao } from "@/shared/paginasRedirect";
import {
  getUnidadeGestoraDaPagina,
  getUnidadesGestorasPrevidencia,
} from "@/shared/previdenciaServer";
import { getUrlBaseMunicipio } from "../../../routes";
import { PAGINAS_PREVIDENCIA, SLUG_PREVIDENCIA } from "../../routes";

type Props = {
  params: Promise<{
    ano: string;
    municipio: string;
    subpagina: string;
    unidadeGestora?: string[];
  }>;
};

export default async function Page({ params }: Props) {
  const { ano, municipio, subpagina, unidadeGestora } = await params;
  const urlBase = getUrlBaseMunicipio(ano, municipio);
  const pagina = PAGINAS_PREVIDENCIA.find((p) => p.slug === subpagina);

  if (!pagina || !pagina.implementado) {
    redirecionarParaPaginaPadrao({
      paginas: PAGINAS_PREVIDENCIA,
      subpagina,
      urlSecao: `${urlBase}/${SLUG_PREVIDENCIA}`,
      urlAlternativa: `${urlBase}/visao-geral`,
    });
    return null;
  }

  const esfera = await getEsferaMunicipio(municipio);
  if (!esfera) {
    return <AvisoDeclaratorio contexto="municipio" />;
  }

  const unidadesGestoras = await getUnidadesGestorasPrevidencia(esfera.codigo);
  const ug = getUnidadeGestoraDaPagina({
    pagina,
    unidadesGestoras,
    unidadeGestora,
    urlPagina: `${urlBase}/${SLUG_PREVIDENCIA}/${subpagina}`,
  });

  if (!ug) {
    return <AvisoDeclaratorio contexto="municipio" />;
  }

  const anoExercicio = Number(ano);
  const prevProps = {
    esfera,
    anoExercicio,
    codigoUnidadeGestora: ug.codigo,
  };

  let conteudo: ReactNode = null;
  switch (subpagina) {
    case "receitas":
      conteudo = <Receitas {...prevProps} />;
      break;
    case "despesas":
      conteudo = <Despesas {...prevProps} />;
      break;
    case "patrimonio":
      conteudo = <Patrimonio {...prevProps} />;
      break;
    case "projecoes-atuariais":
      conteudo = <ProjecoesAtuariais {...prevProps} />;
      break;
    case "resultado-atuarial":
      conteudo = <ResultadoAtuarial {...prevProps} />;
      break;
    case "plano-amortizacao":
      conteudo = <PlanoAmortizacao {...prevProps} />;
      break;
    case "segurados":
      conteudo = <Segurados {...prevProps} />;
      break;
    case "contribuicoes-previdenciarias":
      conteudo = <ContribuicoesPrevidenciarias {...prevProps} />;
      break;
    case "situacao-previdenciaria":
      conteudo = <SituacaoPrevidenciaria {...prevProps} />;
      break;
    default:
      conteudo = null;
  }
  return (
    <>
      <AvisoDeclaratorio contexto="municipio" />
      {conteudo}
    </>
  );
}

