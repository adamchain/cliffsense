import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const screeningSchema = new Schema(
  {
    role: { type: String, required: true },
    adult: { type: Boolean, required: true },
    benefits: { type: [String], default: [] },
    work: { type: String, required: true },
    events: { type: [String], default: [] },
    financialAlertInterest: { type: String, required: true },
    feedbackCommitment: { type: String, required: true },
  },
  { _id: false },
);

const waitlistSchema = new Schema(
  {
    name: { type: String, default: "", trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    notes: { type: String, default: "", trim: true },
    zipOrCounty: { type: String, default: "", trim: true },
    programInterests: { type: [String], default: [] },
    betaInterest: { type: String, default: "" },
    betaStatus: { type: String, default: "" },
    screening: { type: screeningSchema, default: undefined },
    subscriptionStatus: { type: String, default: "interested" },
    marketingOptIn: { type: Boolean, default: false },
    unsubscribedAt: { type: Date, default: null },
    signature: { type: String, default: "", trim: true },
    agreementCapacity: { type: String, default: "", trim: true },
    agreementAcknowledgments: { type: [String], default: [] },
    privacyVersion: { type: String, default: "" },
    privacyAcceptedAt: { type: Date },
    referral: { type: String, default: "" },
    reference: { type: String, default: "" },
    unsubscribeToken: { type: String, default: "" },
  },
  { timestamps: true },
);

waitlistSchema.index({ email: 1 });
waitlistSchema.index({ unsubscribeToken: 1 }, { sparse: true });

type WaitlistDoc = InferSchemaType<typeof waitlistSchema>;
const Waitlist: Model<WaitlistDoc> =
  mongoose.models.Waitlist ?? mongoose.model("Waitlist", waitlistSchema);
export default Waitlist;
