"use client";

import { useEffect, useState } from "react";

interface TypingRoleProps {
  phrases: string[];
}

export function TypingRole({ phrases }: TypingRoleProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length === 0) return;
    const current = phrases[phraseIdx % phrases.length];

    if (!deleting && charCount === current.length) {
      const pause = window.setTimeout(() => setDeleting(true), 2000);
      return () => window.clearTimeout(pause);
    }

    if (deleting && charCount === 0) {
      const next = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }, 260);
      return () => window.clearTimeout(next);
    }

    const speed = deleting ? 34 : 62;
    const timer = window.setTimeout(() => {
      setCharCount((c) => c + (deleting ? -1 : 1));
    }, speed);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, phraseIdx, phrases]);

  const displayed = (phrases[phraseIdx % phrases.length] ?? "").slice(0, charCount);

  return (
    <span className="typing-role" aria-live="polite">
      <span>{displayed}</span>
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}
