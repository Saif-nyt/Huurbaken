import { proxyEnquiryRequest } from "@/lib/enquiry-proxy";

export function GET(request) {
  return proxyEnquiryRequest(request, "GET", "/api/inquiries/current");
}

export function DELETE(request) {
  return proxyEnquiryRequest(request, "DELETE", "/api/inquiries/current");
}
