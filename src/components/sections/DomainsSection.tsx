import { domainItems } from '../../data/siteContent';
import { DomainCard } from './DomainCard';

export function DomainsSection() {
  return (
    <section id="domains" className="relative z-10 mx-auto -mt-20 max-w-[1400px] px-[5%]">
      <h2 className="sr-only">Research Domains</h2>
      <div className="grid gap-8 lg:grid-cols-3">
        {domainItems.map((item) => (
          <DomainCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
