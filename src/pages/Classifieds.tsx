import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Botanicals, Character, Doodles, Envelope } from '@/components/illustrations';
import {
  Button,
  Caption,
  Clipping,
  Heading,
  Kicker,
  PrintedReveal,
  Rule,
  Stamp,
  UnderlineLink,
} from '@/components/newspaper';
import { CLASSIFIEDS, CLASSIFIEDS_COPY, PROFILE } from '@/data/content';
import { useMotionControl } from '@/hooks/useMotionControl';
import { TiltFrame } from '@/components/ui/TiltFrame';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Classifieds() {
  const { shouldAnimate } = useMotionControl();
  const prefersReducedMotion = !shouldAnimate;
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [resumeExists, setResumeExists] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}resume.pdf`, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') ?? '';
        const isPdf =
          res.ok &&
          !contentType.toLowerCase().includes('text/html');
        setResumeExists(isPdf);
      })
      .catch(() => {
        if (active) setResumeExists(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2600);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = CLASSIFIEDS_COPY.validation.nameRequired;
    }
    if (!trimmedEmail) {
      nextErrors.email = CLASSIFIEDS_COPY.validation.emailRequired;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = CLASSIFIEDS_COPY.validation.emailInvalid;
    }
    if (!trimmedMessage) {
      nextErrors.message = CLASSIFIEDS_COPY.validation.messageRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const subject = encodeURIComponent(
      `The Nitya Times Dispatch from ${trimmedName}`,
    );
    const body = encodeURIComponent(
      `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`,
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setSubmittedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  const handleReset = () => {
    setSubmittedMailto(null);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="space-y-10">
      {/* Classifieds Masthead */}
      <header className="space-y-4 border-b border-rule pb-6">
        <Kicker tone="brown">{CLASSIFIEDS_COPY.kicker}</Kicker>
        <Heading
          as="h1"
          id="page-heading"
          tabIndex={-1}
          variant="masthead"
          className="text-3xl sm:text-5xl"
        >
          {CLASSIFIEDS_COPY.headline}
        </Heading>
        <Heading as="p" variant="deck">
          {CLASSIFIEDS_COPY.deck}
        </Heading>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button variant="secondary" size="sm" onClick={handleCopyEmail}>
            {emailCopied
              ? CLASSIFIEDS_COPY.emailCopiedLabel
              : CLASSIFIEDS_COPY.copyEmailLabel}
          </Button>

          {resumeExists ? (
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ink inline-flex items-center justify-center rounded-sm border border-ink bg-ink px-3 py-1.5 font-sans text-xs font-semibold text-paper transition-colors hover:bg-ink-soft"
            >
              {CLASSIFIEDS_COPY.resumeButtonLabel}
            </a>
          ) : null}

          <span className="sr-only" aria-live="polite">
            {emailCopied ? CLASSIFIEDS_COPY.emailCopiedLabel : ''}
          </span>
        </div>
      </header>

      {/* Interactive Sealed Envelope + Letter & Contact Form */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Envelope Trigger + Character holding paper plane */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-col items-center rounded-sm border border-rule bg-paper-card p-6 shadow-sheet">
            <button
              type="button"
              aria-expanded={isEnvelopeOpen}
              aria-controls="correspondence-desk"
              onClick={() => setIsEnvelopeOpen((prev) => !prev)}
              className="focus-ink group w-full rounded-sm p-2 text-center transition-transform hover:scale-[1.01] motion-reduce:hover:scale-100"
            >
              <Envelope
                isOpen={isEnvelopeOpen}
                title={
                  isEnvelopeOpen
                    ? CLASSIFIEDS_COPY.envelopeOpenedLabel
                    : CLASSIFIEDS_COPY.envelopeOpenPrompt
                }
                className="mx-auto h-48 w-full max-w-[280px]"
              />
              <Caption align="center" className="mt-2">
                {isEnvelopeOpen
                  ? CLASSIFIEDS_COPY.envelopeOpenedLabel
                  : CLASSIFIEDS_COPY.envelopeOpenPrompt}
              </Caption>
            </button>
          </div>

          <figure className="flex items-center justify-center rounded-sm border border-rule bg-paper-card/85 p-4">
            <TiltFrame>
              <Character
                pose="holding-paper-plane"
                title={`${PROFILE.name} holding a paper plane`}
                className="h-44 w-44"
              />
            </TiltFrame>
          </figure>
        </div>

        {/* Handwritten Letter & Contact Form */}
        <div id="correspondence-desk" className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {isEnvelopeOpen ? (
              <motion.div
                key="opened-letter"
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                }
                animate={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="space-y-6"
              >
                {/* Handwritten Letter Clipping */}
                <Clipping tilt="none">
                  <div className="space-y-3 p-1 font-hand text-2xl leading-snug text-ink">
                    <p>{CLASSIFIEDS_COPY.letterSalutation}</p>
                    <p>{CLASSIFIEDS_COPY.letterBody}</p>
                    <p className="pt-1 font-bold text-brown">
                      {CLASSIFIEDS_COPY.letterSignoff}
                    </p>
                  </div>
                </Clipping>

                {/* Contact Form or Thank-You Confirmation */}
                {submittedMailto ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="relative overflow-hidden rounded-sm border-2 border-deep-sage bg-paper-card p-6 shadow-sheet"
                  >
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { x: -20, y: 12, opacity: 0.4 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { x: 180, y: -36, opacity: [1, 1, 0], rotate: -10 }
                      }
                      transition={{ duration: prefersReducedMotion ? 0.2 : 1.1, ease: 'easeOut' }}
                      className="pointer-events-none mb-2 inline-block"
                      aria-hidden="true"
                    >
                      <Doodles kind="paper-plane" className="h-12 w-16" />
                    </motion.div>

                    <div className="space-y-3">
                      <Stamp
                        label={CLASSIFIEDS_COPY.dispatchSentStamp}
                        shape="rectangular"
                        tone="sage"
                      />
                      <Heading as="h2" variant="subhead">
                        {CLASSIFIEDS_COPY.thankYouTitle}
                      </Heading>
                      <p className="font-serif text-ink-soft">
                        {CLASSIFIEDS_COPY.thankYouBody}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <UnderlineLink href={submittedMailto}>
                          {CLASSIFIEDS_COPY.fallbackMailtoLabel}
                        </UnderlineLink>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={handleReset}
                        >
                          {CLASSIFIEDS_COPY.resetFormLabel}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="rounded-sm border border-rule-strong bg-paper-card p-5 shadow-sheet sm:p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-rule pb-2">
                      <Heading as="h2" variant="subhead">
                        {CLASSIFIEDS_COPY.formHeading}
                      </Heading>
                      <Botanicals variant="sprig" className="h-8 w-8 opacity-75" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-sans text-xs font-bold uppercase tracking-wider text-ink"
                        >
                          {CLASSIFIEDS_COPY.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder={CLASSIFIEDS_COPY.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          className="focus-ink mt-1 w-full rounded-sm border border-rule-strong bg-paper px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-soft"
                        />
                        {errors.name ? (
                          <p
                            id="error-name"
                            role="alert"
                            className="mt-1 font-sans text-xs font-semibold text-[color:var(--color-accent-rose-ink)]"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-sans text-xs font-bold uppercase tracking-wider text-ink"
                        >
                          {CLASSIFIEDS_COPY.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder={CLASSIFIEDS_COPY.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className="focus-ink mt-1 w-full rounded-sm border border-rule-strong bg-paper px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-soft"
                        />
                        {errors.email ? (
                          <p
                            id="error-email"
                            role="alert"
                            className="mt-1 font-sans text-xs font-semibold text-[color:var(--color-accent-rose-ink)]"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-sans text-xs font-bold uppercase tracking-wider text-ink"
                      >
                        {CLASSIFIEDS_COPY.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder={CLASSIFIEDS_COPY.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-message' : undefined}
                        className="focus-ink mt-1 w-full rounded-sm border border-rule-strong bg-paper px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-soft"
                      />
                      {errors.message ? (
                        <p
                          id="error-message"
                          role="alert"
                          className="mt-1 font-sans text-xs font-semibold text-[color:var(--color-accent-rose-ink)]"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <Button type="submit" variant="primary">
                        {CLASSIFIEDS_COPY.submitLabel}
                      </Button>
                      <Doodles kind="paper-plane" className="h-8 w-12 opacity-70" />
                    </div>
                  </form>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="sealed-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-sm border border-dashed border-rule-strong bg-paper-alt/45 p-6 text-center"
              >
                <Doodles kind="arrow" className="mx-auto mb-2 h-10 w-14 opacity-75" />
                <p className="font-serif text-base text-ink-soft">
                  {CLASSIFIEDS_COPY.envelopeOpenPrompt}
                </p>
                <div className="mt-4">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsEnvelopeOpen(true)}
                  >
                    {CLASSIFIEDS_COPY.formHeading}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Rule variant="ornamental" />

      {/* Vintage Newspaper Classified Ad Boxes */}
      <section aria-labelledby="classified-ads-heading" className="space-y-5">
        <PrintedReveal>
          <Heading as="h2" id="classified-ads-heading" variant="headline">
            {CLASSIFIEDS_COPY.adColumnsHeading}
          </Heading>
        </PrintedReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {CLASSIFIEDS.map((notice, idx) => (
            <article
              key={notice.id}
              className="flex flex-col justify-between rounded-sm border-2 border-dashed border-rule-strong bg-paper-card p-5 shadow-clipping"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 border-b border-rule pb-2">
                  <Kicker tone={idx % 2 === 0 ? 'sage' : 'brown'}>
                    {CLASSIFIEDS_COPY.adBoxPrefix}
                    {idx + 1}
                  </Kicker>
                  <Stamp
                    label={notice.heading}
                    shape="rectangular"
                    tone={idx % 2 === 0 ? 'olive' : 'rose'}
                  />
                </div>

                <h3 className="font-serif text-xl font-bold text-ink">
                  {notice.heading}
                </h3>

                <p className="font-sans text-sm text-ink-soft break-all">
                  {notice.body.text}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-rule pt-3 text-sm">
                {notice.href && notice.actionLabel ? (
                  <UnderlineLink
                    href={notice.href}
                    external={notice.href.startsWith('http')}
                  >
                    {notice.actionLabel}
                  </UnderlineLink>
                ) : null}

                {notice.id === 'direct-mail' ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopyEmail}
                  >
                    {emailCopied
                      ? CLASSIFIEDS_COPY.emailCopiedLabel
                      : CLASSIFIEDS_COPY.copyEmailLabel}
                  </Button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
