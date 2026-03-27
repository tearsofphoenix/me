import { useMemo, useState } from 'react';
import { archiveItems } from '../../data/siteContent';
import { ActionButton } from '../ui/ActionButton';
import { SectionDivider } from '../ui/SectionDivider';
import { SectionHeading } from '../ui/SectionHeading';
import { ArchiveItemRow } from './ArchiveItemRow';

export function ArchiveSection() {
  const [showAll, setShowAll] = useState(false);
  const shouldShowArchiveToggle = archiveItems.length > 5;

  const visibleItems = useMemo(
    () => (shouldShowArchiveToggle && !showAll ? archiveItems.slice(0, 5) : archiveItems),
    [showAll, shouldShowArchiveToggle],
  );

  return (
    <section
      id="archive"
      className="relative overflow-hidden border-y border-gold/20 bg-bg-surface px-[5%] py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 mx-auto max-w-[900px]">
        <SectionHeading eyebrow="From The Archive" title="Research Index" />
        <SectionDivider />

        <div className="flex flex-col gap-6">
          {visibleItems.map((item) => (
            <ArchiveItemRow key={`${item.date}-${item.title}`} item={item} />
          ))}
        </div>

        {shouldShowArchiveToggle ? (
          <div className="mt-16 text-center">
            <ActionButton onClick={() => setShowAll((value) => !value)}>
              {showAll ? 'Show Less' : 'Load Complete Archive'}
            </ActionButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
