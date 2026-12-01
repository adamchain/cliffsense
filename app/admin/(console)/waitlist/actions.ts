"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";
import { connectDB } from "@/lib/db/mongodb";
import Waitlist from "@/lib/db/models/Waitlist";

const BETA_STATUSES = [
  "",
  "updates_only",
  "info_requested",
  "screening",
  "shortlisted",
  "invited",
  "consented",
  "enrolled",
  "not_selected",
  "closed",
] as const;

export async function setHouseholdBetaStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const betaStatus = String(formData.get("betaStatus") ?? "");
  if (!BETA_STATUSES.includes(betaStatus as (typeof BETA_STATUSES)[number])) return;
  await connectDB();
  await Waitlist.findByIdAndUpdate(id, { betaStatus });
  revalidatePath("/admin/waitlist");
}

export async function deleteHouseholdLead(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await connectDB();
  await Waitlist.findByIdAndDelete(id);
  revalidatePath("/admin/waitlist");
}
