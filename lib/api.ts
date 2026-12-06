import { NextResponse, type NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/session";
import { fail, type Result, type Viewer } from "@/lib/server-types";

// Every endpoint answers with the same shapes:
//   success -> the data itself with 200/201      failure -> { "error": "message" }
export function respond<T>(r: Result<T>) {
  return r.ok ? NextResponse.json(r.data, { status: r.status }) : NextResponse.json({ error: r.message }, { status: r.status });
}

interface RouteArgs {
  req: NextRequest;
  viewer: Viewer | null;
  params: Record<string, string>;
  query: Record<string, string>;
  body: () => Promise<unknown>;
}

// Wraps a handler: loads the viewer, parses the query string, and turns any
// unexpected crash into a plain 500 so stack traces never reach the browser.
export function route<T>(handler: (args: RouteArgs) => Promise<Result<T>>) {
  return async (req: NextRequest, ctx: { params: Promise<Record<string, string>> }) => {
    try {
      const viewer = await getCurrentUser();
      const params = await ctx.params;
      const query = Object.fromEntries(req.nextUrl.searchParams);
      const body = async () => {
        try {
          return await req.json();
        } catch {
          return undefined; // missing or broken JSON is caught by validation as a 400
        }
      };
      return respond(await handler({ req, viewer, params, query, body }));
    } catch (error) {
      console.error("API error:", error);
      return respond(fail(500, "Something went wrong. Please try again."));
    }
  };
}
