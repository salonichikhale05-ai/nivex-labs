import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';

type ThemeChoice = 'light' | 'dark' | 'system';
const KEY = 'nivex-theme';
const ORDER: ThemeChoice[] = ['light', 'dark', 'system'];

function readChoice(): ThemeChoice {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  } catch {
    /* storage may be unavailable */
  }
  return 'system';
}

function applyChoice(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === 'system') root.removeAttribute('data-theme');
  else root.dataset.theme = choice;
  const dark =
    choice === 'dark' ||
    (choice === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const meta = document.getElementById('theme-color-meta');
  if (meta) meta.setAttribute('content', dark ? '#07070b' : '#f3eee4');
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const [choice, setChoice] = useState<ThemeChoice>(readChoice);

  useEffect(() => {
    applyChoice(choice);
    try {
      window.localStorage.setItem(KEY, choice);
    } catch {
      /* ignore */
    }
  }, [choice]);

  useEffect(() => {
    if (choice !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyChoice('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [choice]);

  const next = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
  const Icon = choice === 'light' ? Sun : choice === 'dark' ? Moon : Monitor;

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`.trim()}
      onClick={() => setChoice(next)}
      aria-label={`Color theme: ${choice}. Switch to ${next} theme.`}
      title={`Theme: ${choice} — switch to ${next}`}
    >
      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
      <span className="theme-toggle-label" aria-hidden="true">
        {choice}
      </span>
    </button>
  );
}
