import { handleAddonRequest } from "@/lib/addon/handlers";
import { getRepository } from "@/lib/repository";
import { getRequestOrigin } from "@/lib/request";
import { addonJson } from "@/lib/addon/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const maxDuration = 300;

interface RouteContext {
  params: Promise<{ profileId: string; path: string[] }>;
}

/**
 * Profile manifest route, CNCVerse-style: /u/<profile-id>/manifest.json
 * Phase 2a: the profile id is the library token, so existing libraries
 * work unchanged and old /<token>/manifest.json URLs keep working.
 * Phase 2b will swap this for stored profile rows with their own settings.
 */
async function handler(request: Request, context: RouteContext): Promise<Response> {
  try {
    const params = await context.params;
    return await handleAddonRequest({
      token: params.profileId,
      path: params.path ?? [],
      method: request.method,
      origin: getRequestOrigin(request),
      repository: getRepository(),
      requestHeaders: request.headers,
    });
  } catch {
    return addonJson({ error: "server_error" }, 500);
  }
}

export const GET = handler;
export const HEAD = handler;
export const OPTIONS = handler;
