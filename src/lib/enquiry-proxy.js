import { NextResponse } from "next/server";
import { apiUrl } from "@/lib/api";

const ACCESS_COOKIE = "huurbaken_enquiry_access";
const ACCESS_TTL_SECONDS = 180 * 24 * 60 * 60;
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/inquiries",
};

function getAccessToken(request) {
  const cookies = request.headers.get("cookie")?.split(";") ?? [];
  const entry = cookies.find((cookie) =>
    cookie.trim().startsWith(`${ACCESS_COOKIE}=`),
  );
  return entry?.trim().slice(ACCESS_COOKIE.length + 1) || null;
}

function backendAccessToken(response) {
  const cookie = response.headers
    .getSetCookie()
    .find((entry) => entry.startsWith(`${ACCESS_COOKIE}=`));
  return cookie?.slice(ACCESS_COOKIE.length + 1).split(";")[0] || null;
}

export async function proxyEnquiryRequest(request, method, backendPath) {
  const headers = {};
  const accessToken = getAccessToken(request);
  if (accessToken) {
    headers.Cookie = `${ACCESS_COOKIE}=${accessToken}`;
  }

  let body;
  if (method === "POST") {
    headers["Content-Type"] = "application/json";
    body = await request.text();
  }

  const backendResponse = await fetch(apiUrl(backendPath), {
    method,
    headers,
    body,
    cache: "no-store",
  });
  const response = new NextResponse(await backendResponse.text(), {
    status: backendResponse.status,
    headers: {
      "Content-Type":
        backendResponse.headers.get("content-type") ?? "application/json",
      "Cache-Control": "no-store",
    },
  });

  if (method === "POST" && backendResponse.ok) {
    const token = backendAccessToken(backendResponse);
    if (token) {
      response.cookies.set(ACCESS_COOKIE, token, {
        ...COOKIE_OPTIONS,
        maxAge: ACCESS_TTL_SECONDS,
      });
    }
  } else if (
    (method === "GET" && backendResponse.status === 404) ||
    (method === "DELETE" && backendResponse.ok)
  ) {
    response.cookies.set(ACCESS_COOKIE, "", {
      ...COOKIE_OPTIONS,
      maxAge: 0,
    });
  }

  return response;
}
