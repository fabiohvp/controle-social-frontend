import ExternalLink from "@/components/links/ExternalLink";
import AlertPanel from "@/components/panel/AlertPanel";

type Props = { ano: string; relatorio: string | null };

export default function AlertaTransparenciaPassiva({ ano, relatorio }: Props) {
  return (
    <AlertPanel type="info">
      <p>
        Em {ano} o Tribunal de Contas do ES realizou fiscalização com o objetivo
        de verificar, sob os aspectos da legalidade, da eficiência e da
        eficácia, se as câmaras e prefeituras municipais capixabas estão
        garantindo ao cidadão o direito de obter, a pedido, informações
        públicas, de interesse geral ou particular, conforme garante a Lei
        12.527/11 – Lei de Acesso à Informação.
      </p>
      <p>
        Esta divulgação é normalmente denominada de Transparência Passiva,
        contrastando com a Transparência Ativa, que é a divulgação de
        informações nos sites oficiais, independentemente de pedido.
      </p>
      {relatorio && (
        <ExternalLink href={relatorio} title="Relatório de auditoria">
          Acesse na íntegra o relatório de auditoria.
        </ExternalLink>
      )}
    </AlertPanel>
  );
}
