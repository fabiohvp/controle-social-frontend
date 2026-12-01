import { ReactNode } from "react";
import DadosAcumuladosAte from "@/components/panel/DadosAcumuladosAte";
import { AvisoDeclaratorio } from "@/components/previdencia/AvisoPrevidencia";
import Despesas from "@/components/previdencia/despesas/Despesas";
import Patrimonio from "@/components/previdencia/patrimonio/Patrimonio";
import ProjecoesAtuariais from "@/components/previdencia/projecoes-atuariais/ProjecoesAtuariais";
import Receitas from "@/components/previdencia/receitas/Receitas";
import ResultadoAtuarial from "@/components/previdencia/resultado-atuarial/ResultadoAtuarial";
import SituacaoPrevidenciaria from "@/components/previdencia/situacao-previdenciaria/SituacaoPrevidenciaria";
import { ESFERA_ESTADO } from "@/shared/esfera";
import { redirecionarParaPaginaPadrao } from "@/shared/paginasRedirect";
import {
  getUnidadeGestoraDaPagina,
  getUnidadesGestorasPrevidencia,
} from "@/shared/previdenciaServer";
import { getUrlBaseEstado } from "../../../routes";
import { PAGINAS_PREVIDENCIA, SLUG_PREVIDENCIA } from "../../routes";

type Props = {
  params: Promise<{
    ano: string;
    subpagina: string;
    unidadeGestora?: string[];
  }>;
};

export default async function Page({ params }: Props) {
  const { ano, subpagina, unidadeGestora } = await params;
  const urlBase = getUrlBaseEstado(ano);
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

  const unidadesGestoras = await getUnidadesGestorasPrevidencia(
    ESFERA_ESTADO.codigo
  );
  const ug = getUnidadeGestoraDaPagina({
    pagina,
    unidadesGestoras,
    unidadeGestora,
    urlPagina: `${urlBase}/${SLUG_PREVIDENCIA}/${subpagina}`,
  });

  if (!ug) {
    return <AvisoDeclaratorio contexto="estado" />;
  }

  const anoExercicio = Number(ano);
  const prevProps = {
    esfera: ESFERA_ESTADO,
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
      // como no legado: último mês com PCM homologada pela UG selecionada
      conteudo = (
        <>
          <DadosAcumuladosAte
            ano={ano}
            controller="EstadoControllers"
            codigoUnidadeGestora={ug.codigo}
          />
          <ResultadoAtuarial {...prevProps} />
        </>
      );
      break;
    case "situacao-previdenciaria":
      conteudo = <SituacaoPrevidenciaria {...prevProps} />;
      break;
    default:
      conteudo = null;
  }
  return (
    <>
      <AvisoDeclaratorio contexto="estado" />
      {conteudo}
    </>
  );
}

