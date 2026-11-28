import { links, site } from "./site";

export type Enquiry = {
  name: string;
  phone: string;
  brand: string;
  model: string;
  service: string;
  message: string;
  photoCount?: number;
};

export function buildEnquiryMessage(e: Enquiry): string {
  const lines = [
    `Hi ${site.shortName},`,
    "",
    "I would like to enquire about a service.",
    "",
    `Name: ${e.name.trim()}`,
    `Phone: ${e.phone.trim()}`,
    `Vehicle: ${`${e.brand.trim()} ${e.model.trim()}`.trim()}`,
    `Service Required: ${e.service}`,
    `Additional Details: ${e.message.trim() || "—"}`,
  ];
  if (e.photoCount) {
    lines.push("", `I have ${e.photoCount} photo${e.photoCount > 1 ? "s" : ""} of the vehicle and will attach ${e.photoCount > 1 ? "them" : "it"} in this chat.`);
  }
  lines.push("", "Please let me know the next steps.");
  return lines.join("\n");
}

export function enquiryUrl(e: Enquiry): string {
  return links.whatsapp(buildEnquiryMessage(e));
}

/** Indian mobile/landline: 10 digits, optional +91 / 91 / 0 prefix. */
export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[\s\-()]/g, "");
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits) || /^(?:\+?91|0)?\d{10}$/.test(digits);
}
