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
    email: { type: String, default: "", lowercase: true, trim: true },
    phone: { type: String, default: "", trim: true },
    /** Interest form (December 10 process): how to reach them, PA residency, and who is applying. */
    contactPreference: { type: String, default: "" },
    paResident: { type: String, default: "" },
    interestRole: { type: String, default: "" },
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
    /** Sent only after staff select the household. The family signs the agreement from this link. */
    betaInvite: {
      type: new Schema(
        {
          token: { type: String, required: true },
          plan: { type: Schema.Types.Mixed, default: {} },
          invitedAt: { type: Date, required: true },
          expiresAt: { type: Date, required: true },
          usedAt: { type: Date, default: null },
        },
        { _id: false },
      ),
      default: undefined,
    },
    agreementVersion: { type: String, default: "" },
    agreementSignedAt: { type: Date, default: null },
    beneficiaryName: { type: String, default: "", trim: true },
    reference: { type: String, default: "" },
    unsubscribeToken: { type: String, default: "" },
  },
  { timestamps: true },
);

waitlistSchema.index({ email: 1 });
waitlistSchema.index({ unsubscribeToken: 1 }, { sparse: true });
waitlistSchema.index({ "betaInvite.token": 1 }, { sparse: true });

type WaitlistDoc = InferSchemaType<typeof waitlistSchema>;
const Waitlist: Model<WaitlistDoc> =
  mongoose.models.Waitlist ?? mongoose.model("Waitlist", waitlistSchema);
export default Waitlist;
