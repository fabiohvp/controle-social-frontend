# Comparação com o site oficial (legado) — 28/11/2026

Varredura automática de `paineldecontrole.tcees.tc.br` (262 páginas, ano 2025, município Vitória) contra este repositório rodando localmente (284 páginas). Scripts em `scripts/comparar-legado/` (Playwright; o deploy da Vercel bloqueia navegador headless, por isso a comparação usa `next start` local). Relatório completo por página: `COMPARACAO-LEGADO-DETALHADO.md`.

Como rodar:

```
cd scripts/comparar-legado
npm i playwright-core
node crawl.js legacy legacy.json 500
NOVO_BASE=http://localhost:3000 node crawl.js novo novo.json 500
LEG=legacy.json node compare.js > relatorio.md
```

O extrator lê as opções reais dos gráficos (FusionCharts `getJSONData()` e ECharts via props React `option`/`options`), então compara séries e cores, não pixels.

Dicas (rodada de 30/11/2026):

- O legado já navega em 2026; como o crawler só segue páginas de 2025, use `SEEDS=<arquivo com caminhos> NOFOLLOW=1` (ex.: os caminhos `## ...` do relatório detalhado).
- Páginas do novo com API lenta ficam em "Obtendo dados..."; use `WAIT=90000` para esperar o carregamento.

## Rodada de 30/11/2026 (issues #72–#90)

Comparação dirigida das 22 páginas das pendências abaixo (resultado no fim de `COMPARACAO-LEGADO-DETALHADO.md`). Todos os gráficos dessas páginas batem com o legado; restam só diferenças de texto conhecidas (lista em "Divergências conhecidas").

- **Folha**: ativos com cessões, cards e evoluções acumuladas; estagiários com cards e pagamento acumulado; visão geral com "Vantagens em destaque"; consulta de vínculo redireciona para o site oficial.
- **Educação**: recortes estadual/municipal (`?rede=&municipio=`) em Profissionais e Inativos e bloco "Aplicação em manutenção e desenvolvimento do ensino".
- **Áreas temáticas**: textos de emendas › comparativo e previdência › visão geral; negrito e links (PPP, SNIS, SINISA, ITB).
- **Gestão fiscal**: IVF com os 10 gráficos; superávit/déficit com o "Demonstrativo" do legado; CAPAG em barras; metas com receita total (Estado).
- **Rankings**: barras + mapa e aviso do mês exigível.
- **Previdência**: segurados, resultado atuarial, patrimônio e projeções completos; introdução do legado em todas as páginas.
- **Fiscalizações e páginas-hub**: tabelas, listas, faixas e notas dos processos.
- **Prestação de contas**: julgamento por município (antes stub), tabela das câmaras, parecer prévio e unidade gestora (CPF mascarado no servidor).
- **Home e Geo-obras**: textos, cards, "Últimas novidades" e Estado × Municípios.

## Corrigido na rodada de 28/11/2026

- **Visão geral do município**: medidores no formato do legado (valor + 👍/👎, escala e frase "Obedeceu o limite…"); adicionados *Fundeb - Profissionais Educação Básica* e *Dívida Consolidada Líquida* (antes era cópia do card de despesas correntes); cor invertida em Educação; limites errados no Pessoal - Legislativo; "Dados acumulados até <MÊS>"; ordem dos cards igual ao legado.
- **Visão geral do Estado**: usava `MunicipioControllers` com código `001`; agora `EstadoControllers` (id 81). Adicionados Judiciário, Assembleia, Ministério Público, Tribunal de Contas, Desp. x receitas correntes e DCL (10 medidores, como o legado).
- **Gestão fiscal do Estado**: cartões de limite (barra) viraram medidores iguais ao legado; textos "Obedeceu…/Tende a obedecer…"; "Dados acumulados até" também na gestão fiscal do município.
- **Indicadores Consolidados**: as 34 páginas eram placeholder "Em construção". Agora têm as tabelas dos 78 municípios com os mesmos endpoints, colunas, barras proporcionais e ícones do legado (`_components/tabelasIndicadores.ts`).
- **Cores**: barras negativas `#F28B82` (era `#C0392B`); donuts de composição do Estado e de folha com a paleta PadraoRange; séries de despesa/receita corrente `#8AA2AD`/`#607D8B`; resultado primário/nominal e endividamento do Estado; "Situação da remessa"; liquidez CAPAG; IVF anual; Receitas X Despesas da previdência.

## Pendências

As lacunas da rodada de 28/11 (rankings, previdência, fiscalizações, páginas-hub, IVF, superávit/CAPAG/metas, desestatizações, educação, folha, textos das áreas temáticas, saúde, comparador, unidade gestora, parecer prévio e julgamento) foram fechadas nas issues #73–#90.

Não foi refeita a varredura completa das 262 páginas: o legado leva ~30 s por página. Para a próxima rodada completa, use os caminhos do relatório detalhado como `SEEDS`.

## Divergências conhecidas

- Decimais: o legado mostra ponto em algumas tabelas (ex.: `37.1%`, `Entre 25.01% e 40%`); o novo usa vírgula (pt-BR). Intencional.
- `/municipio/{ano}/comparador`, `/boletins/{ano}` e `/municipio/2025/vitoria/maisInformacoes` no legado caem na home ou na visão geral; os "textos ausentes" vêm dessas páginas, não das originais.
- "Obtendo os dados..." aparece como texto ausente quando o legado ainda não tinha carregado; não é conteúdo.
- Tabelas de processos: o legado junta várias UGs (ou classificação + responsável) numa só célula; o novo usa uma linha por item. Os dados são os mesmos.
- Projeções atuariais do Estado: a data base vem da API (`GetProjecaoAtuarialInformacoes`); o legado mostrava a avaliação anterior no momento da varredura.
- Previdência do Estado › Resultado atuarial: falta o aviso "Dados acumulados até DEZEMBRO".
