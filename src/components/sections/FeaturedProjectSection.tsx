import { featuredImage } from '../../data/siteContent';
import { ActionButton } from '../ui/ActionButton';
import { SectionHeading } from '../ui/SectionHeading';

const specificationItems = [
  { label: 'Status', value: 'Active Experiment' },
  { label: 'Framework', value: 'TypeScript / Python / C' },
  { label: 'Hardware', value: 'Custom 5-Axis Mill' },
];

export function FeaturedProjectSection() {
  return (
    <section className="mx-auto max-w-[1400px] px-[5%] py-32">
      <div className="mb-16">
        <SectionHeading eyebrow="Current Focus" title="The Topography of Data" />
      </div>

      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <div className="lg:pr-8">
          <p className="mb-6 font-serif text-[1.4rem] leading-8 text-text-main">
            An ongoing investigation into rendering abstract computational models as
            physical, tactile objects using automated fabrication logic.
          </p>

          <p className="mb-8 font-sans leading-7 text-text-muted">
            This project bridges the gap between pure mathematics and material science.
            By writing algorithms that translate high-dimensional data sets into physical
            g-code, we can print topological representations of data anomalies that are
            otherwise invisible on a screen.
          </p>

          <ul className="my-8 space-y-4 border-t border-gold/20 pt-8">
            {specificationItems.map((item) => (
              <li key={item.label} className="flex flex-col gap-2 md:flex-row md:items-baseline">
                <span className="w-32 shrink-0 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-text-muted">
                  {item.label}
                </span>
                <span className="font-serif text-2xl text-text-main italic">{item.value}</span>
              </li>
            ))}
          </ul>

          <ActionButton href="#archive">Read The Monograph</ActionButton>
        </div>

        <div className="relative">
          <div className="border border-gold/20 p-4">
            <img
              src={featuredImage}
              alt="Precision milling machinery"
              className="h-full w-full object-cover grayscale-[80%] contrast-125 transition duration-500 hover:grayscale-[20%] hover:contrast-110"
            />
          </div>

          <div className="animate-rotate-slow absolute -bottom-10 -right-10 hidden h-36 w-36 lg:block">
            <svg viewBox="0 0 100 100" className="h-full w-full fill-gold">
              <path
                id="curve"
                fill="transparent"
                d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
              />
              <text
                className="fill-current font-sans text-[9px] font-semibold tracking-[0.1em]"
              >
                <textPath href="#curve">OPEN SOURCE RESEARCH • PEER REVIEWED •</textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
