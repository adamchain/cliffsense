import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const notificationPrefsSchema = new Schema(
  {
    // Kept so older accounts still load. Emails always send as alerts are created;
    // daily and weekly are no longer offered and are ignored by the mailer.
    frequency: {
      type: String,
      enum: ["realtime", "daily", "weekly"],
      default: "realtime",
    },
    alertTypes: {
      predictive: { type: Boolean, default: true },
      breach: { type: Boolean, default: true },
      trend: { type: Boolean, default: true },
      cliff: { type: Boolean, default: true },
      reporting: { type: Boolean, default: true },
      snt: { type: Boolean, default: true },
      able: { type: Boolean, default: true },
    },
    email: { type: String, default: "" },
    // Extra recipients copied on every alert email, in addition to the primary address.
    additionalEmails: { type: [String], default: [] },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    hashedPassword: { type: String, required: true },
    emailVerified: { type: Date, default: null },
    accountType: {
      type: String,
      enum: ["beneficiary", "family", "fiduciary", "nonprofit"],
      required: true,
    },
    name: { type: String, default: "" },
    lastLoginAt: { type: Date, default: null },
    notificationPrefs: { type: notificationPrefsSchema, default: () => ({}) },
    isAdmin: { type: Boolean, default: false },
    // Account standing. "disabled" blocks all future sign-ins (enforced in auth).
    status: {
      type: String,
      enum: ["active", "disabled"],
      default: "active",
      index: true,
    },
    // Application review gate. Self-beneficiaries, existing users, and admins are
    // "approved" (default) — no gate. Applicants acting for someone else (family,
    // fiduciary, nonprofit) start "pending_review" until an admin approves. See
    // lib/applications and the Application model. "rejected" parks them on the
    // status page with the reason.
    applicationStatus: {
      type: String,
      enum: ["approved", "pending_review", "rejected"],
      default: "approved",
      index: true,
    },
    onboardingStep: {
      type: String,
      enum: [
        "none",
        "role",
        "profile",
        "beneficiary",
        "authority",
        "plaid",
        "benefits",
        "notifications",
        "agreement",
        "setup",
        "complete",
      ],
      default: "none",
    },
    /** Set when the family-and-friends beta agreement is signed. */
    betaAgreementAcceptedAt: { type: Date, default: null },
    /** Name typed as the signature on the beta agreement. */
    betaAgreementSignature: { type: String, default: "", trim: true },
    /** Agreement version the current signature accepted, for example 2026-12-05. */
    betaAgreementVersion: { type: String, default: "", trim: true },
    /** self or authorized_representative. */
    betaAgreementCapacity: { type: String, default: "", trim: true },
    /** Acknowledgment ids checked at the current acceptance. */
    betaAgreementAcknowledgments: { type: [String], default: [] },
    /** Prior acceptances, kept when a later version is signed. */
    betaAgreementHistory: {
      type: [
        new Schema(
          {
            version: { type: String, required: true },
            signature: { type: String, required: true },
            capacity: { type: String, default: "" },
            acknowledgments: { type: [String], default: [] },
            acceptedAt: { type: Date, required: true },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
    /** Set when the in-app product walkthrough finishes or is skipped. Null = not done yet. */
    walkthroughCompletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export type UserDoc = InferSchemaType<typeof userSchema> & { _id: mongoose.Types.ObjectId };

const User: Model<UserDoc> =
  mongoose.models?.User ?? mongoose.model<UserDoc>("User", userSchema);

export default User;
