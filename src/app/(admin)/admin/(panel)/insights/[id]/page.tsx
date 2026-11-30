import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { insights } from "@/lib/db/schema";
import { InsightForm } from "../insight-form";

type Props = { params: Promise<{ id: string }> };

export default async function InsightEditPage({ params }: Props) {
  const session = await requireSession();
  const raw = (await params).id;
  if (raw === "new") {
    return (
      <AdminShell path="/admin/insights" username={session.username} title="新增指南">
        <InsightForm />
      </AdminShell>
    );
  }
  const id = Number(raw);
  if (!Number.isFinite(id)) notFound();
  const [row] = await db.select().from(insights).where(eq(insights.id, id)).limit(1);
  if (!row) notFound();
  return (
    <AdminShell path="/admin/insights" username={session.username} title={`编辑指南 #${row.id}`}>
      <InsightForm
        initial={{
          ...row,
          body: JSON.stringify(row.body ?? [], null, 2),
        }}
      />
    </AdminShell>
  );
}
