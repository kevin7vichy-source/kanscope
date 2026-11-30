import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { centres } from "@/lib/db/schema";
import { CentreForm } from "../centre-form";

type Props = { params: Promise<{ id: string }> };

export default async function CentreEditPage({ params }: Props) {
  const session = await requireSession();
  const raw = (await params).id;
  if (raw === "new") {
    return (
      <AdminShell path="/admin/centres" username={session.username} title="新增中心">
        <CentreForm />
      </AdminShell>
    );
  }
  const id = Number(raw);
  if (!Number.isFinite(id)) notFound();
  const [row] = await db.select().from(centres).where(eq(centres.id, id)).limit(1);
  if (!row) notFound();
  return (
    <AdminShell path="/admin/centres" username={session.username} title={`编辑中心 #${row.id}`}>
      <CentreForm
        initial={{
          id: row.id,
          slug: row.slug,
          contentSet: row.contentSet,
          published: row.published,
          sort: row.sort,
          nameZhHk: row.nameZhHk,
          nameSc: row.nameSc,
          nameEn: row.nameEn,
          areaZhHk: row.areaZhHk,
          areaSc: row.areaSc,
          areaEn: row.areaEn,
          addressZhHk: row.addressZhHk,
          addressSc: row.addressSc,
          addressEn: row.addressEn,
          summaryZhHk: row.summaryZhHk,
          summarySc: row.summarySc,
          summaryEn: row.summaryEn,
          offers: JSON.stringify(row.offers ?? [], null, 2),
          rooms: JSON.stringify(row.rooms ?? [], null, 2),
          images: JSON.stringify(row.images ?? [], null, 2),
        }}
      />
    </AdminShell>
  );
}
