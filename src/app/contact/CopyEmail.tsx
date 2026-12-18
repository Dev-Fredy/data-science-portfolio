"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 bg-[#FAFAFA] text-[#09090B] px-5 py-2.5 rounded-md text-sm font-medium hover:bg-zinc-200 transition-colors min-w-[170px] justify-center"
    >
      {copied ? (
        <>
          <Check size={16} className="text-emerald-600" />
          <span className="text-emerald-600">Copied</span>
        </>
      ) : (
        <>
          <Copy size={16} />
          Copy email
        </>
      )}
    </button>
  );
}
