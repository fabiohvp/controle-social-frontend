import ExternalLink from "@/components/links/ExternalLink";
import AlertPanel from "@/components/panel/AlertPanel";

const NOTA_MAXIMA = (
  <p>
    A nota total máxima de cada jurisdicionado (soma dos grupos de controle)
    poderia atingir 84 pontos o que equivale a 100%. As notas abaixo
    representam o percentual atingido por cada município, utilizando a seguinte
    fórmula: (nota do Município * 100) / 84
  </p>
);

type Props = { ano: string; relatorio: string | null };

export default function AlertaControleInterno({ ano, relatorio }: Props) {
  return (
    <AlertPanel type="info">
      {Number(ano) < 2020 ? (
        <p>
          Em 2016 o Tribunal de Contas do ES realizou levantamento para avaliar o
          Sistema de Controle Interno das Prefeituras e Câmaras municipais. Foram
          verificados 28 itens, sob a ótica de sua implementação e do seu
          funcionamento. Os temas avaliados incluem, entre outros: Ambiente de
          Controle Interno, Unidade de Controle Interno da UJ, Avaliação de Risco
          e Procedimentos de Controle. Um índice para mensurar a qualidade do
          Controle Interno foi proposto, por meio da atribuição de pontuação a
          cada item avaliado. Isso permite fazer comparações entre os municípios
          e verificar se há melhoria da qualidade do Controle Interno no decorrer
          do tempo.
        </p>
      ) : (
        <>
          <p>
            O objetivo do presente levantamento foi avaliar o funcionamento do
            sistema de controle interno dos Municípios do Estado do Espírito
            Santo, mais notadamente, nas Prefeitura e Câmaras, ressalvados os
            municípios em que se optou por Sistema Único de Controle Interno,
            conforme extraído dos sistema CidadES, situação na qual foi avaliado
            apenas o instituído no âmbito do Poder Executivo.
          </p>
          <p>
            Importante ressaltar que o resultado é baseado em informações
            prestadas pelos próprios Municípios.
          </p>
        </>
      )}
      {NOTA_MAXIMA}
      {relatorio && (
        <ExternalLink href={relatorio} title="Relatório de auditoria">
          Acesse na íntegra o relatório de auditoria.
        </ExternalLink>
      )}
    </AlertPanel>
  );
}
