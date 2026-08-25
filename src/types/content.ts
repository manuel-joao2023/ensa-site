export type Audience = "individual" | "business";

export type IconName =
  | "ambulance"
  | "arrow-right"
  | "badge-check"
  | "banknote"
  | "briefcase"
  | "building"
  | "car"
  | "chart"
  | "check"
  | "chevron-down"
  | "clipboard"
  | "download"
  | "file"
  | "globe"
  | "graduation"
  | "heart"
  | "help"
  | "home"
  | "life-buoy"
  | "mail"
  | "map"
  | "menu"
  | "phone"
  | "plane"
  | "search"
  | "shield"
  | "ship"
  | "stethoscope"
  | "users"
  | "x";

export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
  children?: NavigationItem[];
}

export interface InsuranceProduct {
  id: string;
  slug: string;
  name: string;
  audience: Audience;
  category: string;
  shortDescription: string;
  description: string;
  icon: IconName;
  legacyUrl?: string;
  benefits: string[];
  coverages: string[];
  forWhom: string;
  howItWorks: string[];
  documents: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export interface ProductGroup {
  title: string;
  description: string;
  products: InsuranceProduct[];
}

export interface DigitalService {
  id: string;
  title: string;
  description: string;
  image: string;
  links: Array<{
    label: string;
    href: string;
    external?: boolean;
  }>;
}

export interface Agency {
  id: string;
  province: string;
  municipality: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface Provider {
  id: string;
  name: string;
  type: string;
  country: string;
  province: string;
  municipality: string;
  address: string;
  phone: string;
  specialties: string[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image?: string;
  body: string[];
}

export interface InvestorDocument {
  title: string;
  year: string;
  type: "Relatorio e Contas" | "Trimestral" | "Semestral" | "Fundo de Pensoes" | "Comunicado" | "Governance";
  href?: string;
  note?: string;
}

export interface SearchItem {
  title: string;
  description: string;
  href: string;
  group: "Seguros" | "Serviços" | "Notícias" | "Institucional" | "Investidores" | "Contactos";
  keywords: string[];
}
