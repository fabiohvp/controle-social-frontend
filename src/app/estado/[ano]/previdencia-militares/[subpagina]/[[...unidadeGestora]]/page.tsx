import { ReactNode } from "react";
import AvisoPrevidencia, { AvisoDeclaratorio } from "@/components/previdencia/AvisoPrevidencia";
import Despesas from "@/components/previdencia/despesas/Despesas";
import ProjecoesAtuariais from "@/components/previdencia/projecoes-atuariais/ProjecoesAtuariais";
import Receitas from "@/components/previdencia/receitas/Receitas";
import ResultadoAtuarial from "@/components/previdencia/resultado-atuarial/ResultadoAtuarial";
import Segurados from "@/components/previdencia/segurados/Segurados";
import { ESFERA_ESTADO } from "@/shared/esfera";
import { redirecionarParaPaginaPadrao } from "@/shared/paginasRedirect";
import {
  getUnidadeGestoraDaPagina,
  getUnidadesGestorasPrevidenciaMilitares,
} from "@/shared/previdenciaServer";
import { getUrlBaseEstado } from "../../../routes";
import {
  PAGINAS_PREVIDENCIA_MILITARES,
  SLUG_PREVIDENCIA_MILITARES,
} from "../../routes";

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
  const pagina = PAGINAS_PREVIDENCIA_MILITARES.find((p) => p.slug === subpagina);

  if (!pagina || !pagina.implementado) {
    redirecionarParaPaginaPadrao({
      paginas: PAGINAS_PREVIDENCIA_MILITARES,
      subpagina,
      urlSecao: `${urlBase}/${SLUG_PREVIDENCIA_MILITARES}`,
      urlAlternativa: `${urlBase}/visao-geral`,
    });
    return null;
  }

  const unidadesGestoras = await getUnidadesGestorasPrevidenciaMilitares();
  const ug = getUnidadeGestoraDaPagina({
    pagina,
    unidadesGestoras,
    unidadeGestora,
    urlPagina: `${urlBase}/${SLUG_PREVIDENCIA_MILITARES}/${subpagina}`,
  });

  if (!ug) {
    return <AvisoDeclaratorio contexto="militares" />;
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
    case "projecoes-atuariais":
      conteudo = <ProjecoesAtuariais {...prevProps} />;
      break;
    case "resultado-atuarial":
      conteudo = (
        <>
          <AvisoPrevidencia type="warning">
            <b>ATENÇÃO:</b> Considerando o resultado nulo apresentado nesse painel
            de provisões de benefícios a conceder pelo Fundo de Proteção Social
            dos Militares, importante esclarecer que o saldo total das provisões
            matemáticas previdenciárias foi integralmente registrado em conta
            aplicável ao registro de provisão de benefícios concedidos, pois não
            existe conta específica para registro de provisões de benefícios a
            conceder pelo sistema de proteção social dos militares, em função de
            deficiência no Plano de Contas Aplicável ao Setor Público (PCASP),
            conforme esclarece o item 4.3.3 da Parte III do MCASP (10ª ed.).
            <br />A partir do ano de 2024 não existe conta específica para
            registro de provisões de benefícios a conceder.
          </AvisoPrevidencia>
          <ResultadoAtuarial {...prevProps} />
        </>
      );
      break;
    case "segurados":
      conteudo = <Segurados {...prevProps} />;
      break;
    default:
      conteudo = null;
  }
  return (
    <>
      <AvisoDeclaratorio contexto="militares" />
      {conteudo}
    </>
  );
}

