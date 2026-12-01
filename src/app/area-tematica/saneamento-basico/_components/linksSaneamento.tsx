import { ReactNode } from "react";

type Props = { href: string; children: ReactNode };

function LinkExterno({ href, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export const LinkSnis = () => (
  <LinkExterno href="https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/saneamento/snis">
    SNIS
  </LinkExterno>
);

export const LinkSinisa = () => (
  <LinkExterno href="https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/saneamento/sinisa">
    SINISA
  </LinkExterno>
);

export const LinkItb = () => (
  <LinkExterno href="https://tratabrasil.org.br/ranking-do-saneamento-2025/">
    ITB
  </LinkExterno>
);
