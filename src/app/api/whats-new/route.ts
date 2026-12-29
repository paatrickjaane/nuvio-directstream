import { WHATS_NEW } from "@/lib/whats-new";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  return Response.json({ entries: WHATS_NEW });
}
