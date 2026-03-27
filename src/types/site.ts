export type DomainIcon = 'crosshair' | 'blueprint' | 'waves';

export type NavItem = {
  label: string;
  href: string;
};

export type DomainItem = {
  icon: DomainIcon;
  title: string;
  description: string;
  href: string;
  linkText: string;
};

export type ArchiveItem = {
  title: string;
  date: string;
  type: string;
  href: string;
};

export type MetricItem = {
  value: string;
  suffix?: string;
  label: string;
};

export type NetworkItem = {
  label: string;
  href: string;
};

export type SystemStatus = {
  status: string;
  runtime: string;
  location: string;
  timestamp: string;
};
