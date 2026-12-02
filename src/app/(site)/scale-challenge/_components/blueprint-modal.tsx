'use client';

import { useActionState, useEffect, useRef } from 'react';
import { IconCheck, IconX } from '@tabler/icons-react';

import { MonoLabel } from '@/components/typography/mono-label';
import { cn } from '@/lib/utils';
import { submitBlueprint, type BlueprintState } from '../actions';
import { BAD, BTN_PRIMARY } from './shared';

/** Mirrors the contact form's control idiom (contact/_components/field.tsx). */
const CONTROL =
  'w-full border border-[var(--rule-color)] bg-transparent px-4 py-3 text-body-sm ' +
  'text-[var(--heading-color)] transition-colors placeholder:text-[var(--muted-color)] ' +
  'focus:border-accent focus:outline-none';

const INITIAL: BlueprintState = { status: 'idle' };

/**
 * The emailed-blueprint dialog. Always mounted so a sent form stays sent if
 * the dialog is closed and reopened; it renders nothing while closed. The
 * caller makes everything behind it inert. Escape or the close button dismiss
 * it, and focus goes back to whichever control opened it.
 */
export function BlueprintModal({
  open,
  onClose,
  summary,
  calendlyHref,
  trigger,
}: {
  open: boolean;
  onClose: () => void;
  /** The game-generated plan, sent with the form. */
  summary: string;
  calendlyHref: string;
  trigger: React.RefObject<HTMLElement | null>;
}) {
  const [blueprint, formAction, pending] = useActionState(submitBlueprint, INITIAL);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = trigger.current;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [open, onClose, trigger]);

  // On success the submit button, which held focus, is removed; without this
  // the keyboard would land on <body> behind the overlay.
  useEffect(() => {
    if (open && blueprint.status === 'success') panelRef.current?.focus();
  }, [open, blueprint.status]);

  if (!open) return null;

  const e = blueprint.errors ?? {};
  const v = blueprint.values ?? {};

  return (
    <div
      // The dialog renders outside the game's section, so it sets its own
      // tone: without it the label, rule and heading colours are undefined
      // and the form's labels and field borders disappear.
      data-tone="deep"
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-surface-ink/80 p-5 text-on-dark backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sc-blueprint-title"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        // Focused by script, never by Tab: it should not wear the site's focus ring.
        style={{ outline: 'none' }}
        className="relative my-auto w-[460px] max-w-full border border-[var(--rule-color)] bg-surface-deep p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2 top-2 grid h-11 w-11 place-items-center text-on-dark-muted transition-colors duration-200 hover:text-on-dark-strong motion-reduce:transition-none"
        >
          <IconX size={18} stroke={1.9} aria-hidden="true" />
        </button>

        {blueprint.status === 'success' ? (
          <div role="status" className="py-3 text-center">
            <span
              className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-accent text-[var(--accent-text)]"
              aria-hidden="true"
            >
              <IconCheck size={24} stroke={1.9} />
            </span>
            <h2 id="sc-blueprint-title" className="mt-5 font-display text-heading text-on-dark-strong">
              Your blueprint is on its way.
            </h2>
            <p className="mt-2 text-body-sm text-on-dark-muted">
              Want to walk through it with us? We&rsquo;ll map your real roles and show what each
              option would cost.
            </p>
            <a
              href={calendlyHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(BTN_PRIMARY, 'mt-6 w-full sm:w-auto')}
            >
              Book a call
            </a>
          </div>
        ) : (
          <>
            <h2 id="sc-blueprint-title" className="font-display text-heading text-on-dark-strong">
              Your team blueprint
            </h2>
            <p className="mt-2 text-body-sm text-on-dark-muted">
              We&rsquo;ll send your hire / outsource / embed mix and its estimated monthly cost,
              built from the exact team you just set.
            </p>

            <form action={formAction} noValidate className="mt-6 flex flex-col gap-5">
              <input type="hidden" name="summary" value={summary} />

              {/* Honeypot. Off-screen rather than display:none, because some
                  bots skip hidden inputs; never tabbable, never announced. */}
              <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
                <label htmlFor="sc-website">Website</label>
                <input id="sc-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <Field name="name" label="Your name" required defaultValue={v.name} error={e.name} />
              <Field name="email" type="email" label="Work email" required defaultValue={v.email} error={e.email} />
              <Field name="company" label="Company (optional)" defaultValue={v.company} error={e.company} />

              {blueprint.status === 'error' && blueprint.message ? (
                <p role="alert" className="border-l-2 pl-4 text-body-sm" style={{ borderColor: BAD, color: BAD }}>
                  {blueprint.message}
                </p>
              ) : null}

              {/* `aria-disabled`, not `disabled`: a disabled button drops focus
                  to <body>. The click guard is what blocks the double submit. */}
              <button
                type="submit"
                aria-disabled={pending}
                onClick={(ev) => {
                  if (pending) ev.preventDefault();
                }}
                className={cn(BTN_PRIMARY, pending && 'cursor-not-allowed opacity-60')}
              >
                {pending ? 'Sending…' : 'Send my blueprint'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required,
  defaultValue,
  error,
}: {
  name: string;
  label: string;
  type?: 'text' | 'email';
  required?: boolean;
  defaultValue?: string;
  error?: string;
}) {
  const id = `sc-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id}>
        {/* White, not muted: these are the only labels on the form. */}
        <MonoLabel size="caption" className="text-on-dark-strong">
          {label}
        </MonoLabel>
      </label>
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={CONTROL}
        style={error ? { borderColor: BAD } : undefined}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-caption" style={{ color: BAD }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
