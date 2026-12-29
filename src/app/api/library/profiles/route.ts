import { getRepository } from "@/lib/repository";
import { requireMutableLibrary, assertMutationOrigin } from "@/lib/api/auth";
import { apiError } from "@/lib/api/response";
import { getRequestOrigin } from "@/lib/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function profileDto(profile: { id: string; name: string; settings: unknown; createdAt: Date }, origin: string) {
  return {
    id: profile.id,
    name: profile.name,
    settings: profile.settings,
    manifestUrl: `${origin.replace(/\/$/, "")}/u/${profile.id}/manifest.json`,
    createdAt: profile.createdAt.toISOString(),
  };
}

export async function GET(request: Request): Promise<Response> {
  try {
    const repository = getRepository();
    const auth = await requireMutableLibrary(request, repository);
    const profiles = await repository!.listProfiles(auth.library.id);
    const origin = getRequestOrigin(request);
    return Response.json({ profiles: profiles.map((p) => profileDto(p, origin)) });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    const repository = getRepository();
    const auth = await requireMutableLibrary(request, repository);
    assertMutationOrigin(request, auth);
    const body = (await request.json().catch(() => ({}))) as { name?: unknown; settings?: unknown };
    const name = typeof body.name === "string" && body.name.trim() ? body.name.trim().slice(0, 60) : "Main";
    const settings = body.settings && typeof body.settings === "object" ? body.settings : {};
    const profile = await repository!.createProfile(auth.library.id, name, settings as never);
    return Response.json({ profile: profileDto(profile, getRequestOrigin(request)) }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
