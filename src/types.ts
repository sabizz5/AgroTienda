export interface NavItem {
  label: string;
  href: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  icon: string;
  iconColorClass: string;
  iconBgClass: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ValueProp {
  icon: string;
  label: string;
}
