export const company = {
  name: "Concrete Structure Works",
  shortName: "CSW Concrete",
  domain: "https://concretestructureworks.com",
  phoneRaw: "+13057934429", // Replace with your tracking number
  phoneDisplay: "(305) 793-4429", // Replace with your formatted number
  email: "quotes@concretestructureworks.com",
  licenseLabel: "Florida State Certified Building Contractor",
  licenseNumber: "CBC# 1269167", // Add your CBC number
  serviceAreaHeadline: "Miami-Dade, Broward & Palm Beach Counties",
  minimumPrice: 450,
  responseGuarantee: "Live Answer or 15-Minute Callback Guaranteed",
  smsQuoteTemplate:
    "Hi Concrete Structure Works! I'd like a fast quote. Here is my city and what I need done:",
};

export function getSmsHref(customMessage?: string) {
  const body = encodeURIComponent(customMessage || company.smsQuoteTemplate);
  return `sms:${company.phoneRaw}?&body=${body}`;
}
