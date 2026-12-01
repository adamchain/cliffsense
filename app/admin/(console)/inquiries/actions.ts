"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";
import { connectDB } from "@/lib/db/mongodb";
import InstitutionalInquiry from "@/lib/db/models/InstitutionalInquiry";

const STAGES = [
  "received",
  "acknowledged",
  "qualified",
  "introductory_call",
  "scoping",
  "proposal_sent",
  "diligence",
  "agreement_executed",
  "pilot_active",
  "completed",
  "not_proceeding",
] as const;

export async function setInquiryStage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const stage = String(formData.get("stage") ?? "");
  if (!STAGES.includes(stage as (typeof STAGES)[number])) return;
  await connectDB();
  await InstitutionalInquiry.findByIdAndUpdate(id, { stage });
  revalidatePath("/admin/inquiries");
}

export async function deleteInquiry(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await connectDB();
  await InstitutionalInquiry.findByIdAndDelete(id);
  revalidatePath("/admin/inquiries");
}
