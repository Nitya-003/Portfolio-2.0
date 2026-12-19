import { TodoBadge } from '@/components/newspaper/TodoBadge';
import type { TextField } from '@/data/types';

export interface WorkflowDiagramProps {
  steps: TextField[];
  title?: string;
  className?: string;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

export function WorkflowDiagram({
  steps,
  title = 'System workflow diagram',
  className = '',
}: WorkflowDiagramProps) {
  const verifiedSteps = steps.filter((s) => s.status !== 'todo');

  if (verifiedSteps.length === 0) {
    return (
      <div className={`rounded-sm border border-dashed border-rule-strong bg-paper-alt/40 p-6 ${className}`}>
        <svg
          viewBox="0 0 600 90"
          fill="none"
          aria-hidden="true"
          className="mx-auto mb-3 h-20 w-full max-w-md text-ink-soft"
        >
          <rect
            x="18"
            y="16"
            width="140"
            height="56"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <rect
            x="230"
            y="16"
            width="140"
            height="56"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <rect
            x="442"
            y="16"
            width="140"
            height="56"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <path
            d="M158 44 L224 44 M218 39 L226 44 L218 49 M370 44 L436 44 M430 39 L438 44 L430 49"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="flex justify-center">
          <TodoBadge label={steps[0]?.todoLabel} />
        </div>
      </div>
    );
  }

  const boxWidth = 608;
  const startX = 26;
  const lineHeight = 19;
  const gapY = 28;

  interface NodeLayout {
    y: number;
    height: number;
    lines: string[];
    stepNumber: number;
  }

  const nodes: NodeLayout[] = [];
  let cursorY = 18;

  verifiedSteps.forEach((step, idx) => {
    const lines = wrapText(step.text, 58);
    const height = Math.max(54, lines.length * lineHeight + 24);
    nodes.push({
      y: cursorY,
      height,
      lines,
      stepNumber: idx + 1,
    });
    cursorY += height + gapY;
  });

  const totalHeight = cursorY - gapY + 18;

  return (
    <div className={`rounded-sm border border-rule bg-paper-card p-3 sm:p-5 ${className}`}>
      <svg
        viewBox={`0 0 660 ${totalHeight}`}
        fill="none"
        role="img"
        aria-label={title}
        className="h-auto w-full text-ink"
      >
        <title>{title}</title>
        {nodes.map((node, idx) => {
          const isEven = idx % 2 === 0;
          const nextNode = nodes[idx + 1];
          const arrowStartY = node.y + node.height;
          const arrowEndY = nextNode ? nextNode.y - 2 : 0;

          return (
            <g key={node.stepNumber}>
              <rect
                x={startX}
                y={node.y}
                width={boxWidth}
                height={node.height}
                rx="4"
                fill={
                  isEven
                    ? 'var(--color-paper-alt, #F3EAD3)'
                    : 'var(--color-paper-card, #FCF8EF)'
                }
                fillOpacity="0.65"
                stroke="currentColor"
                strokeWidth="1.6"
              />

              {/* Numbered watercolor badge */}
              <circle
                cx={startX + 30}
                cy={node.y + node.height / 2}
                r="14"
                fill={
                  isEven
                    ? 'var(--color-accent-soft, #9DB09A)'
                    : 'var(--color-accent-rose, #D9A5A6)'
                }
                fillOpacity="0.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <text
                x={startX + 30}
                y={node.y + node.height / 2 + 4.5}
                textAnchor="middle"
                fill="currentColor"
                fontFamily="var(--font-sans)"
                fontSize="13"
                fontWeight="700"
              >
                {node.stepNumber}
              </text>

              {/* Step text lines */}
              <text
                x={startX + 60}
                y={node.y + 24}
                fill="currentColor"
                fontFamily="var(--font-sans)"
                fontSize="13.5"
                fontWeight="500"
              >
                {node.lines.map((line, lineIdx) => (
                  <tspan
                    key={lineIdx}
                    x={startX + 60}
                    dy={lineIdx === 0 ? 0 : lineHeight}
                  >
                    {line}
                  </tspan>
                ))}
              </text>

              {/* Connecting hand-drawn arrow */}
              {nextNode ? (
                <g>
                  <path
                    d={`M330 ${arrowStartY} L330 ${arrowEndY - 3}`}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M324 ${arrowEndY - 9} L330 ${arrowEndY - 1} L336 ${arrowEndY - 9}`}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
