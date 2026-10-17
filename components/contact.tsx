"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { socialLinks } from "@/portfolio";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      setFailed(false);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      setFailed(true);
    }
  }

  return (
    <span className="copy-email-wrap">
      <button
        type="button"
        className="copy-email"
        onClick={copy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className="copy-status" role="status">
        {copied ? "Copied!" : failed ? "Select the email to copy it." : ""}
      </span>
    </span>
  );
}
