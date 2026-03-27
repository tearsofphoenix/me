import type {
  ArchiveItem,
  DomainItem,
  MetricItem,
  NavItem,
  NetworkItem,
} from '../types/site';

export const navigationItems: NavItem[] = [
  { label: 'Research', href: '#domains' },
  { label: 'Archive', href: '#archive' },
  { label: 'Contact', href: '#contact' },
];

export const domainItems: DomainItem[] = [
  {
    icon: 'crosshair',
    title: 'Quantum Computing',
    description:
      'Design and fabrication of quantum computing software, algorithms, simulations, applications.',
    href: '#archive',
    linkText: 'View Instrumentation',
  },
  {
    icon: 'blueprint',
    title: 'System Architecture',
    description:
      'Building deterministic, low-latency software systems capable of processing massive datasets in real time.',
    href: '#archive',
    linkText: 'View Repositories',
  },
  {
    icon: 'waves',
    title: 'AI-Driven Research',
    description:
      'AI / Agent / Intelligence frameworks & applications in modern research.',
    href: '#archive',
    linkText: 'View Publications',
  },
];

export const archiveItems: ArchiveItem[] = [
  {
    title: 'Rényi Entropy Fingerprints of Mutant Subcategories',
    date: '2026.03',
    type: 'Paper + Code',
    href: '#',
  }
];

export const metricItems: MetricItem[] = [
  { value: '1', label: 'Published Papers' },
  { value: '3.2', suffix: 'M', label: 'Lines of Code' },
  { value: '05', label: 'Active Projects' },
  { value: '100', suffix: '%', label: 'Open Source' },
];

export const networkItems: NetworkItem[] = [
  { label: 'GitHub Repository', href: 'https://github.com/tearsofphoenix' },
  { label: 'ORCID Profile', href: 'https://orcid.org/0009-0008-8562-7983' },
  { label: 'Zenodo Preprints', href: 'https://zenodo.org/records/19253962' },
  { label: 'PGP Public Key', href: 'mailto:i@pandacat.ai' },
];

export const heroImage =
  'https://images.unsplash.com/photo-1633513364716-43b6dc24578b?q=80&w=2000&auto=format&fit=crop';

export const featuredImage =
  'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=1200&auto=format&fit=crop';

export const philosophyImage =
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop';
