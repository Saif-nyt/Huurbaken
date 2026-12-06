"use client";

import { createContext, useContext, useState } from "react";

const EnquiryDraftContext = createContext(null);

/**
 * Keeps the in-progress enquiry above the locale routes so switching between
 * German and English does not wipe what the visitor already typed.
 */
export function EnquiryDraftProvider({ children }) {
  const [draft, setDraft] = useState(null);
  return (
    <EnquiryDraftContext.Provider value={{ draft, setDraft }}>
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