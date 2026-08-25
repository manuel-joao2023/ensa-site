import type { DigitalService } from "@/types/content";

export const digitalServices: DigitalService[] = [
  {
    id: "ensa-saude",
    title: "ENSA Saúde",
    description:
      "App para consultar cartão digital, localizar prestadores, acompanhar autorizações e consultar plafond.",
    image: "/ensa/app-saude.png",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ao/app/ensa-sa%C3%BAde/id1494184570",
        external: true,
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=ao.co.ensa.ensasaude&hl=pt",
        external: true,
      },
    ],
  },
  {
    id: "prova-vida",
    title: "Prova de Vida",
    description:
      "Validação biométrica remota para pensionistas, sem necessidade de deslocação quando o processo digital se aplica.",
    image: "/ensa/app-prova-vida.png",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/tt/app/ensa-prova-de-vida/id6504767287",
        external: true,
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.ensa.pvida_mobile&hl=pt",
        external: true,
      },
    ],
  },
  {
    id: "portal-reembolso",
    title: "Portal de Reembolso",
    description:
      "Submissão de pedidos de reembolso, acompanhamento do estado dos processos e gestão documental.",
    image: "/ensa/app-reembolso.png",
    links: [
      {
        label: "Aceder ao Portal",
        href: "https://reembolso.ensa.co.ao/",
        external: true,
      },
    ],
  },
];
