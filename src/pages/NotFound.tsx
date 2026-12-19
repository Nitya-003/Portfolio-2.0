import { Botanicals } from '@/components/illustrations';
import { Heading, Kicker, Rule, UnderlineLink } from '@/components/newspaper';
import { UI_COPY } from '@/data/content';

export default function NotFound() {
  return (
    <section
      aria-labelledby="page-heading"
      className="mx-auto max-w-xl rounded-sm border border-rule bg-paper-card p-6 text-center shadow-sheet sm:p-10 space-y-4"
    >
      <div className="flex justify-center">
        <Botanicals variant="sprig" className="h-14 w-14 opacity-75" />
      </div>
      <Kicker tone="rose">404</Kicker>
      <Heading as="h1" id="page-heading" tabIndex={-1} variant="headline">
        {UI_COPY.notFoundTitle}
      </Heading>
      <p className="font-serif text-ink-soft">{UI_COPY.notFoundBody}</p>
      <Rule variant="thin" />
      <div className="pt-1">
        <UnderlineLink to="/">{UI_COPY.returnHomeLabel}</UnderlineLink>
      </div>
    </section>
  );
}
