import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { assertBeneficiaryAccess, assertBeneficiaryWriteAccess } from "@/lib/beneficiaries/access";
import { connectDB } from "@/lib/db/mongodb";
import VaultDocument from "@/lib/db/models/Document";
import { logActivity } from "@/lib/activity/log-activity";

export const runtime = "nodejs";

async function loadReadable(id: string, userId: string) {
  await connectDB();
  const doc = await VaultDocument.findById(id);
  if (!doc) return null;
  const allowed = await assertBeneficiaryAccess(userId, doc.beneficiaryId.toString());
  if (!allowed) return null;
  return doc;
}

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const doc = await loadReadable(id, session.user.id);
  if (!doc) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const url = new URL(req.url);
  const download = url.searchParams.get("download") === "1";
  const inline = url.searchParams.get("inline") === "1";

  // Inline preview for images and PDFs. Attachment disposition makes the
  // browser download instead of showing the reader.
  if (inline) {
    const mime = doc.mimeType || "";
    const pdf = mime === "application/pdf" || doc.filename.toLowerCase().endsWith(".pdf");
    if (!mime.startsWith("image/") && !pdf) {
      return NextResponse.json({ error: "Not previewable" }, { status: 415 });
    }
    const body = new Uint8Array(doc.content);
    return new NextResponse(body, {
      status: 200,
      headers: {
        "content-type": pdf ? "application/pdf" : mime,
        "content-length": String(doc.sizeBytes),
        "content-disposition": "inline",
        "cache-control": "private, max-age=300",
      },
    });
  }

  if (!download) {
    return NextResponse.json({
      document: {
        id: doc._id.toString(),
        beneficiaryId: doc.beneficiaryId.toString(),
        filename: doc.filename,
        mimeType: doc.mimeType,
        sizeBytes: doc.sizeBytes,
        category: doc.category,
        scanStatus: doc.scanStatus,
        createdAt: doc.createdAt,
      },
    });
  }

  await logActivity({
    userId: session.user.id,
    beneficiaryId: doc.beneficiaryId,
    category: "vault",
    action: "vault.downloaded",
    resourceType: "document",
    resourceId: doc._id.toString(),
  });

  const body = new Uint8Array(doc.content);
  return new NextResponse(body, {
    status: 200,
    headers: {
      "content-type": doc.mimeType || "application/octet-stream",
      "content-length": String(doc.sizeBytes),
      "content-disposition": `attachment; filename="${encodeURIComponent(doc.filename)}"`,
      "cache-control": "private, no-store",
    },
  });
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const doc = await loadReadable(id, session.user.id);
  if (!doc) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const canWrite = await assertBeneficiaryWriteAccess(session.user.id, doc.beneficiaryId.toString());
  if (!canWrite) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await VaultDocument.deleteOne({ _id: doc._id });
  await logActivity({
    userId: session.user.id,
    beneficiaryId: doc.beneficiaryId,
    category: "vault",
    action: "vault.deleted",
    resourceType: "document",
    resourceId: doc._id.toString(),
    details: { filename: doc.filename },
  });
  return NextResponse.json({ ok: true });
}
