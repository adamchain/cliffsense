/** Files the advisor can read and the chat can preview. */
export const CHAT_FILE_MAX_BYTES = 8 * 1024 * 1024;
export const CHAT_FILE_MAX_COUNT = 3;

export const CHAT_FILE_MEDIA = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
] as const;

export type ChatFileMedia = (typeof CHAT_FILE_MEDIA)[number];

export function chatFileMediaType(filename: string, mime: string): ChatFileMedia | null {
  const lower = filename.toLowerCase();
  const m = mime.toLowerCase();
  if (m === "application/pdf" || lower.endsWith(".pdf")) return "application/pdf";
  if (m === "image/jpg" || m === "image/jpeg" || lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
    return "image/jpeg";
  }
  if (m === "image/png" || lower.endsWith(".png")) return "image/png";
  if (m === "image/gif" || lower.endsWith(".gif")) return "image/gif";
  if (m === "image/webp" || lower.endsWith(".webp")) return "image/webp";
  return null;
}

export function chatFileRejectReason(filename: string, mime: string, size: number): string | null {
  if (!chatFileMediaType(filename, mime)) {
    return "Use a PDF or an image (JPEG, PNG, GIF, or WebP).";
  }
  if (size > CHAT_FILE_MAX_BYTES) return "Each file must be 8 MB or smaller.";
  return null;
}
