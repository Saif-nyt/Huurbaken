"use client";

import { createAuthClient } from "better-auth/react";
import { API_BASE } from "./api";

// The browser talks to the Express backend, which hosts Better Auth under
// /api/auth. Cookies are sent because apiFetch/authClient use credentials.
export const authClient = createAuthClient({
  baseURL: API_BASE,
});

export const { useSession, signIn, signOut } = authClient;
