"use client";

import { createContext, useContext, useState } from "react";

const EnquiryDraftContext = createContext(null);

/**
 * Keeps draft and submitted receipt state above the locale routes. The receipt
 * is also recoverable from a same-origin HttpOnly access cookie.
 */
export function EnquiryDraftProvider({ children }) {
  const [draft, setDraft] = useState(null);
  const [submission, setSubmission] = useState(null);
  return (
    <EnquiryDraftContext.Provider
      value={{ draft, setDraft, submission, setSubmission }}
    >
      {children}
    </EnquiryDraftContext.Provider>
  );
}

export function useEnquiryDraft() {
  const context = useContext(EnquiryDraftContext);
  if (!context) {
    throw new Error("useEnquiryDraft must be used within EnquiryDraftProvider");
  }
  return context;
}