import { philosophyImage } from '../../data/siteContent';

export function PhilosophySection() {
  return (
    <section className="relative overflow-hidden px-[5%] py-32 text-center">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 grayscale"
        style={{ backgroundImage: `url('${philosophyImage}')` }}
      />

      <div className="relative z-10 mx-auto max-w-[1000px]">
        <blockquote className="font-serif text-[clamp(2rem,4vw,3rem)] italic leading-[1.3] text-text-main">
          <span className="mb-[-1rem] block text-6xl text-gold/50">&quot;</span>
          Software defines the theoretical limit of our understanding;
          <br />
          physics enforces the practical one. The truth exists in the friction between
          them.
        </blockquote>

        <cite className="mt-8 block font-sans text-[0.7rem] not-italic uppercase tracking-[0.2em] text-gold">
          Isaac Liu, Abstract Dimensions
        </cite>
      </div>
    </section>
  );
}
