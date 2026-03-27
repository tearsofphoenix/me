import { heroImage } from '../../data/siteContent';
import { ActionButton } from '../ui/ActionButton';

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden border-b border-gold/20 text-center">
      <img
        src={heroImage}
        alt="Abstract particle simulation"
        className="animate-breathe absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0b0d_80%)]" />

      <div className="relative z-10 mx-auto max-w-4xl px-8 py-24">
        <div className="mb-8 inline-block rounded-full border border-gold/20 px-6 py-2 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-gold">
          Independent Research Facility
        </div>

        <h1 className="font-serif text-[clamp(4rem,8vw,7rem)] leading-[0.9] tracking-[-0.02em] text-text-main">
          Bridging Code &amp;
          <br />
          <span className="italic">Physical Reality</span>
        </h1>

        <p className="mx-auto mb-12 mt-6 max-w-xl text-lg font-light text-text-muted">
          Developing high-fidelity software architectures to simulate, measure, and
          manipulate complex physical phenomena.
        </p>

        <ActionButton href="#archive" variant="solid">
          Examine The Archive
        </ActionButton>
      </div>
    </section>
  );
}
