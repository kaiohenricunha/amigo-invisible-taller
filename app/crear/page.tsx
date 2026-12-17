import { getDict } from "@/lib/i18n/server";
import CreateGroupForm from "./CreateGroupForm";

export default async function CrearPage() {
  const t = await getDict();
  return (
    <main>
      <h1>{t.createTitle}</h1>
      <CreateGroupForm />
    </main>
  );
}
