import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { faqs } from "@/lib/db/schema";
import { FaqForm } from "../faq-form";

type Props = { params: Promise<{ id: string }> };

export default async function FaqEditPage({ params }: Props) {
  const session = await requireSession();
  const raw = (await params).id;
  if (raw === "new") {
    return (
      <AdminShell path="/admin/faq" username={session.username} title="新增常见问题">
        <FaqForm />
      </AdminShell>
    );
  }
  const id = Number(raw);
  if (!Number.isFinite(id)) notFound();
  const [row] = await db.select().from(faqs).where(eq(faqs.id, id)).limit(1);
  if (!row) notFound();
  return (
    <AdminShell path="/admin/faq" username={session.username} title={`编辑问题 #${row.id}`}>
      <FaqForm initial={row} />
    </AdminShell>
  );
}
