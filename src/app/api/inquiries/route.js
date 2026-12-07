import { proxyEnquiryRequest } from "@/lib/enquiry-proxy";

export function POST(request) {
  return proxyEnquiryRequest(request, "POST", "/api/inquiries");
}
