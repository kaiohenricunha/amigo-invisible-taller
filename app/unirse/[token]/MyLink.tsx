"use client";

import Link from "next/link";
import { useDict } from "@/lib/i18n/client";
import { useEffect, useState } from "react";

// Shows the way back to the personal page saved in this browser by /yo/[token].
export default function MyLink({ inviteToken }: { inviteToken: string }) {
  const t = useDict();
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => setToken(localStorage.getItem(`amigo-invisible:${inviteToken}`)), [inviteToken]);
  if (!token) return null;
  return (
    <Link className="button secondary" href={`/yo/${token}`}>
      {t.joinMyLink}
    </Link>
  );
}
