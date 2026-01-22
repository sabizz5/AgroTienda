import { NavItem, Product, Stat, ValueProp } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: "Sobre Nosotros", href: "#about" },
  { label: "Productos", href: "#products" },
  { label: "Servicios", href: "#services" },
  { label: "Contacto", href: "#contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Semillas Premium",
    description: "Semillas genéticamente superiores diseñadas para un rendimiento máximo y resistencia a enfermedades.",
    icon: "grass",
    iconBgClass: "bg-green-100",
    iconColorClass: "text-earth-dark",
  },
  {
    id: 2,
    title: "Fertilizantes",
    description: "Soluciones orgánicas y químicas para enriquecer su suelo y potenciar el crecimiento de los cultivos.",
    icon: "compost",
    iconBgClass: "bg-amber-100",
    iconColorClass: "text-earth-brown",
  },
  {
    id: 3,
    title: "Maquinaria",
    description: "Tractores confiables, cosechadoras y herramientas construidas para los trabajos más duros.",
    icon: "agriculture",
    iconBgClass: "bg-blue-100",
    iconColorClass: "text-blue-900",
  },
  {
    id: 4,
    title: "Asesoría Técnica",
    description: "Consultoría experta en agronomía para ayudarle a resolver problemas y optimizar el rendimiento.",
    icon: "school",
    iconBgClass: "bg-purple-100",
    iconColorClass: "text-purple-900",
  },
];

export const STATS: Stat[] = [
  { value: "15k+", label: "Agricultores Felices" },
  { value: "500+", label: "Productos Premium" },
];

export const VALUE_PROPS: ValueProp[] = [
  { icon: "eco", label: "100% Opciones Orgánicas" },
  { icon: "local_shipping", label: "Envío Rápido Nacional" },
  { icon: "support_agent", label: "Soporte Experto 24/7" },
  { icon: "price_check", label: "Mejor Precio Garantizado" },
];
