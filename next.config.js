/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: true,
  turbopack: {
    // Fixa a raiz: o repo tem package-lock.json e pnpm-lock.yaml, e worktrees
    // aninhados fariam o Next inferir a raiz errada.
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: "/prefeitoPorUmDia",
        destination: "/prefeito-por-um-dia",
        permanent: true,
      },
      // Obrigações junto ao TCE-ES passou a ter os grupos Remessas e Monitoramento de deliberações
      {
        source: "/obrigacao-de-envio/:ano(\\d{4})/:pagina(municipios|estado)",
        destination: "/obrigacao-de-envio/:ano/remessas/:pagina",
        permanent: true,
      },
      {
        source: "/prestacao-de-conta/:ano/:tipo(municipios|estado)/monitoramento/:path*",
        destination:
          "/obrigacao-de-envio/:ano/monitoramento-de-deliberacoes/:tipo/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
