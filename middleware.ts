import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/chat(.*)",
]);

const isAdminRoute = createRouteMatcher(["/upload"]);

type SessionClaims = {
  metadata?: {
    role?: string;
  };
  publicMetadata?: {
    role?: string;
  };
};

export default clerkMiddleware(async (auth, req) => {
  const { userId, sessionClaims } = await auth();

  const claims = sessionClaims as SessionClaims | undefined;

  const role =
    claims?.metadata?.role ||
    claims?.publicMetadata?.role;

  // Only admin can access /upload
  if (isAdminRoute(req)) {
    if (!userId) {
      await auth.protect();
    }

    if (role !== "admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  // Other non-public routes need login
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};