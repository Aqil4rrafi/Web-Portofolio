"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CopyEmailButtonProps = {
  email: string;
  className?: string;
};

export function CopyEmailButton({ email, className = "" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 text-sm font-medium text-[var(--fg-primary)] transition-all hover:bg-[var(--bg-elevated)] active:scale-[0.98] ${className}`}
      aria-label={`Copy ${email} to clipboard`}
    >
      {copied ? (
        <Check className="h-4 w-4 text-[var(--fg-primary)]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-[var(--fg-secondary)]" aria-hidden="true" />
      )}
      <span>{copied ? "Email copied" : email}</span>
    </button>
  );
}
