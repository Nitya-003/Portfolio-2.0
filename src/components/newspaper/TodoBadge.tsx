import { UI_COPY } from '@/data/content';
import type { ContentStatus, TextField } from '@/data/types';

export interface TodoBadgeProps {
  label?: string;
  status?: ContentStatus;
  className?: string;
}

export function TodoBadge({
  label,
  status = 'todo',
  className = '',
}: TodoBadgeProps) {
  const badgeLabel =
    status === 'confirm' ? UI_COPY.confirmBadgePrefix : UI_COPY.todoBadgeText;

  return (
    <span
      title={label}
      className={`inline-flex items-center gap-1.5 rounded-sm border border-dashed border-rose bg-rose/20 px-2 py-0.5 font-sans text-xs font-semibold text-[color:var(--color-accent-rose-ink)] ${className}`}
    >
      <span>{badgeLabel}</span>
      {label ? <span className="font-normal opacity-90">({label})</span> : null}
    </span>
  );
}

export interface EditorialTextProps {
  field: TextField;
  className?: string;
}

export function EditorialText({ field, className = '' }: EditorialTextProps) {
  if (field.status === 'todo') {
    return <TodoBadge label={field.todoLabel} status="todo" className={className} />;
  }

  if (field.status === 'confirm') {
    return (
      <span className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
        <span>{field.text}</span>
        <TodoBadge label={field.todoLabel} status="confirm" />
      </span>
    );
  }

  return <span className={className}>{field.text}</span>;
}
