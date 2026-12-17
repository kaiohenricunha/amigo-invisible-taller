"use client";

import { useEffect } from "react";

// Remembers the personal link in this browser so the invite page can send the participant back here.
export default function SaveToken({ inviteToken, token }: { inviteToken: string; token: string }) {
  useEffect(() => localStorage.setItem(`amigo-invisible:${inviteToken}`, token), [inviteToken, token]);
  return null;
}
