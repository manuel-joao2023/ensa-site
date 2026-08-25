import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/particulares/automovel",
        destination: "/seguros/seguro-automovel",
        permanent: true,
      },
      {
        source: "/particulares/saude",
        destination: "/seguros/seguro-saude",
        permanent: true,
      },
      {
        source: "/particulares/vida",
        destination: "/seguros/seguro-vida",
        permanent: true,
      },
      {
        source: "/particulares/habitacao",
        destination: "/seguros/multi-risco-habitacao",
        permanent: true,
      },
      {
        source: "/perguntas-frequentes",
        destination: "/ajuda",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
