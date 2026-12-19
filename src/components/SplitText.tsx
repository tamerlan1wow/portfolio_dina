"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";

interface SplitTextProps {
  text: string;
  as?: "p" | "h2";
  className?: string;
  indent?: boolean;
}

export function SplitText({
  text,
  as = "p",
  className = "",
  indent = false,
}: SplitTextProps) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  const tokens = useMemo(() => {
    const raw = text.trim().split(/\s+/);
    if (raw.length >= 2) {
      const last = raw.pop()!;
      raw[raw.length - 1] = `${raw[raw.length - 1]}\u00a0${last}`;
    }
    return raw;
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;

  return (
    <Tag ref={ref} className={`${className} ${visible ? "split-in" : ""}`}>
      {indent && <span className="lead-indent" aria-hidden="true" />}
      {tokens.map((word, idx) => (
        <Fragment key={`${word}-${idx}`}>
          <span
            className="split-word"
            style={{
              transitionDelay: `${Math.min(idx, 44) * 32}ms`,
            }}
          >
            {word}
          </span>
          {idx < tokens.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
