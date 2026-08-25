import {
  Ambulance,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  Building2,
  Car,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ClipboardCheck,
  Download,
  FileText,
  Globe2,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Home,
  LifeBuoy,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plane,
  Search,
  ShieldCheck,
  Ship,
  Stethoscope,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types/content";

const icons: Record<IconName, LucideIcon> = {
  ambulance: Ambulance,
  "arrow-right": ArrowRight,
  "badge-check": BadgeCheck,
  banknote: Banknote,
  briefcase: BriefcaseBusiness,
  building: Building2,
  car: Car,
  chart: ChartNoAxesCombined,
  check: Check,
  "chevron-down": ChevronDown,
  clipboard: ClipboardCheck,
  download: Download,
  file: FileText,
  globe: Globe2,
  graduation: GraduationCap,
  heart: HeartPulse,
  help: HelpCircle,
  home: Home,
  "life-buoy": LifeBuoy,
  mail: Mail,
  map: MapPin,
  menu: Menu,
  phone: Phone,
  plane: Plane,
  search: Search,
  shield: ShieldCheck,
  ship: Ship,
  stethoscope: Stethoscope,
  users: Users,
  x: X,
};

interface IconProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className, strokeWidth = 1.9 }: IconProps) {
  const Component = icons[name];

  return <Component aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
