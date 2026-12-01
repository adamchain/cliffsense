import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const inquirySchema = new Schema(
  {
    reference: { type: String, required: true },
    organization: { type: String, required: true, trim: true },
    orgType: { type: String, required: true },
    contactName: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: "" },
    contactRole: { type: String, required: true },
    interests: { type: [String], default: [] },
    geography: { type: String, default: "" },
    population: { type: String, default: "" },
    cohortBand: { type: String, default: "" },
    note: { type: String, default: "" },
    contactMethod: { type: String, default: "email" },
    discussionWindow: { type: String, default: "" },
    marketingOptIn: { type: Boolean, default: false },
    privacyVersion: { type: String, default: "" },
    referral: { type: String, default: "" },
    stage: { type: String, default: "received" },
  },
  { timestamps: true },
);

inquirySchema.index({ email: 1, organization: 1 });
inquirySchema.index({ reference: 1 }, { unique: true });

type InquiryDoc = InferSchemaType<typeof inquirySchema>;
const InstitutionalInquiry: Model<InquiryDoc> =
  mongoose.models.InstitutionalInquiry ??
  mongoose.model("InstitutionalInquiry", inquirySchema);
export default InstitutionalInquiry;
