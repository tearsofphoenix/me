import { metricItems } from '../../data/siteContent';

export function MetricsSection() {
  return (
    <section className="mx-auto max-w-[1400px] border-b border-gold/20 px-[5%] py-20">
      <div className="grid gap-10 text-center sm:grid-cols-2 xl:grid-cols-4">
        {metricItems.map((item) => (
          <div key={item.label} className="flex flex-col gap-2">
            <span className="font-serif text-6xl leading-none text-text-main">
              {item.value}
              {item.suffix ? <span className="text-2xl">{item.suffix}</span> : null}
            </span>
            <span className="font-sans text-[0.7rem] uppercase tracking-[0.15em] text-text-muted">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
