import { BookOpen, Compass, Keyboard, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, type ComponentType, type ReactNode } from 'react';

export interface KeyboardShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

type KeyToken =
  | { type: 'key'; label: string }
  | { type: 'sep'; text: '+' | '/' | 'or' };

interface ShortcutRowDef {
  id: string;
  description: string;
  tokens: readonly KeyToken[];
}

interface ShortcutGroupDef {
  id: string;
  title: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
  rows: readonly ShortcutRowDef[];
}

const k = (label: string): KeyToken => ({ type: 'key', label });
const sep = (text: '+' | '/' | 'or'): KeyToken => ({ type: 'sep', text });

const NAVIGATION_GROUP: ShortcutGroupDef = {
  id: 'navigation',
  title: 'Navigation & Search',
  Icon: Compass,
  rows: [
    {
      id: 'cmd-k',
      description: 'Command Palette',
      tokens: [k('Ctrl/Cmd'), sep('+'), k('K')],
    },
    {
      id: 'atlas-search',
      description: 'Search Chapter Atlas',
      tokens: [k('/')],
    },
    {
      id: 'prev-next-item',
      description: 'Previous / Next item',
      tokens: [k('['), sep('/'), k(']')],
    },
    {
      id: 'prev-next-chapter',
      description: 'Previous / Next chapter',
      tokens: [k('{'), sep('/'), k('}')],
    },
    {
      id: 'history-nav',
      description: 'Visited history back / forward',
      tokens: [k('Alt'), sep('+'), k('←'), sep('/'), k('Alt'), sep('+'), k('→')],
    },
    {
      id: 'copy-link',
      description: 'Copy deep link',
      tokens: [k('C')],
    },
  ],
};

const READING_GROUP: ShortcutGroupDef = {
  id: 'reading',
  title: 'Reading & Proofs',
  Icon: BookOpen,
  rows: [
    {
      id: 'cycle-view',
      description: 'Cycle Visual / Algebraic / Split',
      tokens: [k('A')],
    },
    {
      id: 'toggle-practice',
      description: 'Toggle Practice Mode',
      tokens: [k('H'), sep('or'), k('P')],
    },
    {
      id: 'step-nav',
      description: 'Previous / Next step',
      tokens: [k('←'), sep('/'), k('→')],
    },
    {
      id: 'play-pause',
      description: 'Play / Pause visual',
      tokens: [k('Space')],
    },
    {
      id: 'playback-speed',
      description: 'Playback speed',
      tokens: [k('S'), sep('/'), k('-'), sep('/'), k('+')],
    },
  ],
};

const BOARD_GROUP: ShortcutGroupDef = {
  id: 'board',
  title: 'Board & Display',
  Icon: SlidersHorizontal,
  rows: [
    {
      id: 'tools',
      description: 'Drag / Highlight / Pen',
      tokens: [k('1'), sep('/'), k('2'), sep('/'), k('3')],
    },
    {
      id: 'undo-scribble',
      description: 'Undo scribble',
      tokens: [k('Ctrl/Cmd'), sep('+'), k('Z')],
    },
    {
      id: 'reset-proof',
      description: 'Reset proof & ink',
      tokens: [k('R')],
    },
    {
      id: 'toggle-theme',
      description: 'Light / Dark theme',
      tokens: [k('D')],
    },
    {
      id: 'toggle-grid',
      description: 'Toggle grid',
      tokens: [k('G')],
    },
    {
      id: 'toggle-focus',
      description: 'Focus reading mode',
      tokens: [k('Z')],
    },
    {
      id: 'zoom',
      description: 'Zoom',
      tokens: [k('Ctrl/Cmd'), sep('+'), k('-'), sep('/'), k('+'), sep('/'), k('0')],
    },
    {
      id: 'toggle-sheet',
      description: 'Toggle this sheet',
      tokens: [k('?')],
    },
    {
      id: 'escape-close',
      description: 'Close dialog or drawer',
      tokens: [k('Esc')],
    },
  ],
};

function KbdBadge({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1.5 rounded-md border border-[var(--island-border)] bg-[var(--chip-bg)] text-[var(--ink)] font-mono text-[11px] font-semibold leading-none shadow-[0_1px_0_var(--island-border)] whitespace-nowrap">
      {children}
    </kbd>
  );
}

function KeySequence({ tokens }: { tokens: readonly KeyToken[] }) {
  return (
    <span className="inline-flex items-center justify-end flex-wrap gap-1 shrink-0">
      {tokens.map((token, idx) =>
        token.type === 'key' ? (
          <KbdBadge key={idx}>{token.label}</KbdBadge>
        ) : (
          <span
            key={idx}
            className="text-[10.5px] font-medium text-[var(--muted)] px-0.5 select-none"
          >
            {token.text}
          </span>
        )
      )}
    </span>
  );
}

function ShortcutGroupCard({ group }: { group: ShortcutGroupDef }) {
  const GroupIcon = group.Icon;
  return (
    <section
      aria-labelledby={`shortcuts-group-${group.id}`}
      className="rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 overflow-hidden"
    >
      <div className="px-3.5 py-2.5 border-b border-[var(--island-border)] bg-[var(--chip-bg)]/60 flex items-center gap-2">
        <GroupIcon size={14} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
        <h3
          id={`shortcuts-group-${group.id}`}
          className="text-[12px] font-bold tracking-wide text-[var(--ink)]"
        >
          {group.title}
        </h3>
      </div>

      <ul className="divide-y divide-[var(--island-border)]/70">
        {group.rows.map((row) => (
          <li
            key={row.id}
            className="px-3.5 py-2 flex items-center justify-between gap-3 text-[12.5px]"
          >
            <span className="text-[var(--ink)] leading-snug">{row.description}</span>
            <KeySequence tokens={row.tokens} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function KeyboardShortcutsModal({ open, onClose }: KeyboardShortcutsModalProps) {
  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape' && !ev.defaultPrevented) {
        ev.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="keyboardShortcutsModal"
      className="fixed inset-0 z-[75] flex items-center justify-center p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[3px]"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Centered Sheet */}
      <div className="relative z-10 w-full max-w-[780px] max-h-[min(88dvh,700px)] rounded-2xl border border-[var(--island-border)] bg-[var(--drawer-bg)] shadow-[0_24px_64px_rgba(15,23,42,0.28)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.68)] flex flex-col overflow-hidden">
        {/* Header */}
        <header className="px-5 py-3.5 border-b border-[var(--island-border)] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl border border-[var(--island-border)] bg-[var(--chip-bg)] text-[var(--accent)] shrink-0">
              <Keyboard size={16} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-[15px] font-bold text-[var(--ink)] leading-tight">
                Keyboard Shortcuts
              </h2>
              <p className="text-[11.5px] text-[var(--muted)] mt-0.5 truncate">
                Workspace navigation, proof reading, and whiteboard controls
              </p>
            </div>
          </div>

          <button
            type="button"
            id="closeShortcutsBtn"
            onClick={onClose}
            aria-label="Close keyboard shortcuts"
            className="tool-btn icon-only border border-[var(--island-border)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
          >
            <X size={16} />
          </button>
        </header>

        {/* Responsive 2-column grid */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <div className="space-y-4">
              <ShortcutGroupCard group={NAVIGATION_GROUP} />
              <ShortcutGroupCard group={READING_GROUP} />
            </div>
            <div className="space-y-4">
              <ShortcutGroupCard group={BOARD_GROUP} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="px-5 py-2.5 border-t border-[var(--island-border)] bg-[var(--chip-bg)]/55 flex items-center justify-between gap-3 text-[11.5px] text-[var(--muted)] shrink-0 flex-wrap">
          <span className="inline-flex items-center gap-1.5">
            <span>Tip: hold</span>
            <KbdBadge>Alt</KbdBadge>
            <span>+ Scroll on the canvas to zoom smoothly.</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span>Press</span>
            <KbdBadge>?</KbdBadge>
            <span>to toggle</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
