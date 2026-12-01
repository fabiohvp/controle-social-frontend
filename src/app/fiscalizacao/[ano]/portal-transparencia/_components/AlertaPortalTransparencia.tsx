import ExternalLink from "@/components/links/ExternalLink";
import AlertPanel from "@/components/panel/AlertPanel";

type Props = { ano: string; relatorio: string | null };

export default function AlertaPortalTransparencia({ ano, relatorio }: Props) {
  return (
    <AlertPanel type="info">
      Em {ano} o Tribunal de Contas do ES realizou auditoria para avaliar os
      Portais de Transparência das Prefeituras e Câmaras municipais. Foram
      verificados mais de 200 itens, sob a ótica do conteúdo e da qualidade das
      informações. Os temas avaliados incluem, entre outros: despesas, receitas,
      licitações, contratos, pessoal, gestão fiscal, patrimônio e produção
      legislativa. Um índice de transparência foi proposto, por meio da
      atribuição de pontos a cada item avaliado. Isso permite fazer comparação
      entre os municípios e verificar se há melhoria da transparência no
      decorrer do tempo.
      <br />
      {relatorio && (
        <ExternalLink href={relatorio} title="Relatório de auditoria">
          Acesse na íntegra o relatório de auditoria.
        </ExternalLink>
      )}
    </AlertPanel>
  );
}
