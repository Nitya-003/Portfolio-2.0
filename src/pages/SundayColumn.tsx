import { useState, type ReactNode } from 'react';
import {
  Botanicals,
  CertificateArt,
  Character,
  Doodles,
  SkillArt,
} from '@/components/illustrations';
import {
  Byline,
  Caption,
  Clipping,
  EditorialText,
  Heading,
  Kicker,
  PrintedReveal,
  PullQuote,
  Rule,
  TodoBadge,
} from '@/components/newspaper';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import { TiltFrame } from '@/components/ui/TiltFrame';
import { ISSUE_INFO, PROFILE, SUNDAY_COLUMN } from '@/data/content';
import type { SundayPhotoFrame } from '@/data/types';

function IllustratedBookshelf() {
  return (
    <svg
      viewBox="0 0 280 110"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-28 w-full max-w-[280px] text-ink select-none"
    >
      {/* Wooden shelf plank & brackets */}
      <rect
        x="12"
        y="86"
        width="256"
        height="8"
        rx="2"
        fill="var(--color-accent-warm, #7A5A3C)"
        fillOpacity="0.38"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M36 94 L36 105 M244 94 L244 105"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Upright & tilted books */}
      <rect
        x="30"
        y="30"
        width="18"
        height="56"
        rx="2"
        fill="var(--color-accent-soft, #9DB09A)"
        fillOpacity="0.48"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="50"
        y="22"
        width="16"
        height="64"
        rx="2"
        fill="var(--color-paper-alt, #F3EAD3)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="68"
        y="34"
        width="17"
        height="52"
        rx="2"
        fill="var(--color-accent-rose, #D9A5A6)"
        fillOpacity="0.52"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="92"
        y="36"
        width="16"
        height="50"
        rx="2"
        transform="rotate(-10 92 86)"
        fill="var(--color-paper-tint, #E6D8BC)"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      {/* Horizontal book stack + teacup */}
      <rect
        x="146"
        y="70"
        width="64"
        height="16"
        rx="2"
        fill="var(--color-paper-alt, #F3EAD3)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="152"
        y="55"
        width="54"
        height="15"
        rx="2"
        fill="var(--color-accent-soft, #9DB09A)"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* Tiny potted sprout on shelf */}
      <path
        d="M224 86 L227 72 L245 72 L248 86 Z"
        fill="var(--color-accent-rose, #D9A5A6)"
        fillOpacity="0.52"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M236 72 C231 61, 224 60, 226 66 C228 70, 233 72, 236 72 Z M236 72 C241 61, 248 60, 246 66 C244 70, 239 72, 236 72 Z"
        fill="var(--color-accent-soft, #9DB09A)"
        fillOpacity="0.65"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function TapedPhotoFrame({
  photo,
  tilt,
}: {
  photo: SundayPhotoFrame;
  tilt: 'left' | 'right';
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const photoSrc = photo.imagePath
    ? photo.imagePath.startsWith('http')
      ? photo.imagePath
      : `${import.meta.env.BASE_URL}${photo.imagePath.replace(/^\/+/, '')}`
    : null;

  return (
    <figure
      className={`relative rounded-sm border border-rule-strong bg-paper-card p-4 shadow-clipping transition-transform duration-200 ${
        tilt === 'left'
          ? 'md:-rotate-[1deg] md:hover:rotate-0'
          : 'md:rotate-[1deg] md:hover:rotate-0'
      }`}
    >
      {/* Washi tape corners */}
      <span
        aria-hidden="true"
        className="absolute -top-2 left-5 h-4 w-12 -rotate-6 border border-rose/50 bg-rose/35"
      />
      <span
        aria-hidden="true"
        className="absolute -top-2 right-5 h-4 w-12 rotate-6 border border-deep-sage/40 bg-sage/35"
      />

      {!imgFailed && photoSrc ? (
        <img
          src={photoSrc}
          alt={photo.alt}
          onError={() => setImgFailed(true)}
          className="h-48 w-full rounded-sm border border-rule object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={photo.alt}
          className="flex min-h-[168px] flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-rule-strong bg-paper-alt/45 p-4 text-center"
        >
          <CertificateArt kind="photo" className="h-20 w-28" />
          <TodoBadge label={photo.caption.todoLabel} />
          <p className="font-sans text-xs text-ink-soft">
            {SUNDAY_COLUMN.photoDropHint}
          </p>
        </div>
      )}

      <Caption align="center" className="mt-3">
        <EditorialText field={photo.caption} />
      </Caption>
    </figure>
  );
}

function renderItemArt(id: string): ReactNode {
  switch (id) {
    case 'books-reading':
      return <SkillArt kind="books" className="h-11 w-11 shrink-0" />;
    case 'photography':
      return <Doodles kind="camera" className="h-11 w-12 shrink-0" />;
    case 'design-interests':
      return (
        <div className="flex shrink-0 items-center gap-1">
          <SkillArt kind="pencils" className="h-10 w-10" />
          <SkillArt kind="notebook" className="h-10 w-10" />
        </div>
      );
    case 'creative-inspiration':
    default:
      return <Doodles kind="stars" className="h-11 w-12 shrink-0" />;
  }
}

export default function SundayColumn() {
  const journalEntries = SUNDAY_COLUMN.items.filter(
    (item) => item.id !== 'personal-thoughts',
  );
  const personalThoughts = SUNDAY_COLUMN.items.find(
    (item) => item.id === 'personal-thoughts',
  );

  return (
    <article aria-labelledby="page-heading" className="space-y-10">
      <ReadingProgress />

      {/* Warm Journal Masthead + Relaxed Character */}
      <header className="grid grid-cols-1 gap-8 border-b border-rule pb-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-4">
          <Kicker tone="rose">{SUNDAY_COLUMN.kicker}</Kicker>

          <Heading
            as="h1"
            id="page-heading"
            tabIndex={-1}
            variant="masthead"
            className="text-3xl sm:text-5xl"
          >
            {SUNDAY_COLUMN.title}
          </Heading>

          <Heading as="p" variant="deck">
            {SUNDAY_COLUMN.subtitle}
          </Heading>

          <Byline
            author={PROFILE.name}
            location={ISSUE_INFO.locationLabel}
            date={ISSUE_INFO.publicationDate}
          />

          <p className="editorial-measure rounded-sm border-l-2 border-deep-sage bg-paper-alt/55 px-4 py-3 font-hand text-2xl leading-snug text-ink">
            {SUNDAY_COLUMN.journalIntroNote}
          </p>
        </div>

        <figure className="relative lg:col-span-4 rounded-sm border border-rule bg-paper-card p-5 shadow-sheet">
          <Botanicals
            variant="corner"
            flip
            className="pointer-events-none absolute right-1 top-1 h-14 w-14 opacity-70"
          />
          <TiltFrame>
            <Character
              pose="writing-notebook"
              title={`${PROFILE.name} writing in a notebook`}
              className="mx-auto h-52 w-full max-w-[230px]"
            />
          </TiltFrame>
          <Caption align="center">{SUNDAY_COLUMN.characterCaption}</Caption>
        </figure>
      </header>

      {/* Illustrated Bookshelf & Optional Taped-In Snapshots */}
      <section
        className={`grid grid-cols-1 gap-8 ${
          SUNDAY_COLUMN.photos.length > 0 ? 'lg:grid-cols-12' : 'mx-auto max-w-2xl'
        }`}
      >
        <div className={SUNDAY_COLUMN.photos.length > 0 ? 'lg:col-span-5' : ''}>
          <Clipping kicker={SUNDAY_COLUMN.bookshelfHeading} tilt="left" className="h-full">
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <IllustratedBookshelf />
              </div>

              {SUNDAY_COLUMN.favoriteBooks.length > 0 ? (
                <ul className="space-y-2 border-t border-rule pt-3 font-serif text-base text-ink">
                  {SUNDAY_COLUMN.favoriteBooks.map((book, idx) => (
                    <li key={idx}>
                      <EditorialText field={book} />
                    </li>
                  ))}
                </ul>
              ) : null}

              <Caption align="center">{SUNDAY_COLUMN.bookshelfCaption}</Caption>
            </div>
          </Clipping>
        </div>

        {SUNDAY_COLUMN.photos.length > 0 ? (
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <PrintedReveal>
                <Heading as="h2" variant="subhead">
                  {SUNDAY_COLUMN.photosHeading}
                </Heading>
              </PrintedReveal>
              <Doodles kind="camera" className="h-9 w-12 opacity-75" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SUNDAY_COLUMN.photos.map((photo, idx) => (
                <TapedPhotoFrame
                  key={photo.id}
                  photo={photo}
                  tilt={idx % 2 === 0 ? 'left' : 'right'}
                />
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <Rule variant="ornamental" />

      {/* Personal Journal Corners (Coffee, Flowers, Creative Inspiration, Design, Discoveries) */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {journalEntries.map((entry) => (
          <article
            key={entry.id}
            className="flex items-start gap-4 rounded-sm border border-rule bg-paper-card/85 p-5 shadow-clipping"
          >
            {renderItemArt(entry.id)}
            <div className="min-w-0 flex-1 space-y-1.5">
              <PrintedReveal>
                <Heading as="h2" variant="subhead" className="text-xl">
                  {entry.title}
                </Heading>
              </PrintedReveal>
              <div className="font-serif text-base text-ink-soft">
                <EditorialText field={entry.body} />
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Personal Thoughts Reflection */}
      {personalThoughts ? (
        <section className="mx-auto max-w-3xl space-y-3 pt-2">
          <div className="flex items-center justify-center gap-3">
            <Botanicals variant="sprig" className="h-10 w-10 opacity-75" />
            <Heading as="h2" variant="subhead">
              {personalThoughts.title}
            </Heading>
            <Botanicals variant="sprig" flip className="h-10 w-10 opacity-75" />
          </div>

          <PullQuote attribution={PROFILE.name}>
            <EditorialText field={personalThoughts.body} />
          </PullQuote>
        </section>
      ) : null}
    </article>
  );
}
