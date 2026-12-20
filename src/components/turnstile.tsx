"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

interface Widget {
  render: (el: HTMLElement, options: Record<string, string>) => string;
  remove: (id: string) => void;
}

export function Turnstile({ action }: { action: string }) {
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const widget = (window as Window & { turnstile?: Widget }).turnstile;
    if (!ready || !key || !widget || !ref.current) return;
    const id = widget.render(ref.current, { sitekey: key, action, "refresh-expired": "auto" });
    return () => widget.remove(id);
  }, [ready, key, action]);
  if (!key) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={() => setReady(true)} />
      <div ref={ref} className="absolute" />
    </>
  );
}
