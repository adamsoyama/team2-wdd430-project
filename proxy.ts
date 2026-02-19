// proxy.ts
import { withAuth } from "next-auth/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Export a function (required by Next.js proxy)
export default withAuth(
  function proxy(req: NextRequest) {
    // You can add custom logic here if needed
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token, // only allow if token exists
    },
  },
);

// Configure which routes are protected
export const config = {
  matcher: ["/dashboard/:path*"],
};
