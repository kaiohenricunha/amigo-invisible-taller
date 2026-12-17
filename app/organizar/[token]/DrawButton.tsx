"use client";

import { useActionState } from "react";
import { useDict } from "@/lib/i18n/client";
import { drawAction, type DrawState } from "./actions";

export default function DrawButton({ adminToken, enabled }: { adminToken: string; enabled: boolean }) {
  const t = useDict();
  const [state, action, pending] = useActionState<DrawState, FormData>(drawAction, null);

  return (
    <form action={action}>
      <input type="hidden" name="adminToken" value={adminToken} />
      {state && <p className="error">{state.error}</p>}
      <button type="submit" disabled={!enabled || pending}>
        {pending ? t.orgDrawing : t.orgDraw}
      </button>
    </form>
  );
}
