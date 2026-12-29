import { getRepository } from "@/lib/repository";
import { apiError } from "@/lib/api/response";
import { normalizeEmail, verifyPassword } from "@/lib/account-auth";
import { requireMutableLibrary } from "@/lib/api/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Sign in and claim the current library (sent via cookie/bearer token)
 * so its profiles sync to this account across devices.
 */
export async function POST(request: Request): Promise<Response> {
  try {
    const repository = getRepository();
    if (!repository) return Response.json({ error: "database_not_configured" }, { status: 503 });
    const body = (await request.clone().json().catch(() => ({}))) as { email?: unknown; password?: unknown };
    const email = normalizeEmail(body.email);
    const password = typeof body.password === "string" ? body.password : "";
    if (!email || !password) return Response.json({ error: "invalid_input" }, { status: 400 });
    const account = await repository.findAccountByEmail(email);
    if (!account || !verifyPassword(password, account.passwordHash)) {
      return Response.json({ error: "invalid_credentials" }, { status: 401 });
    }
    let claimedLibraryId: string | null = null;
    try {
      const auth = await requireMutableLibrary(request, repository);
      await repository.claimLibrary(account.id, auth.library.id);
      claimedLibraryId = auth.library.id;
    } catch {
      // No library token presented: sign-in still succeeds, nothing claimed.
    }
    const libraryIds = await repository.listAccountLibraryIds(account.id);
    const profiles = [];
    for (const libraryId of libraryIds) {
      profiles.push(...(await repository.listProfiles(libraryId)));
    }
    return Response.json({
      account: { id: account.id, email: account.email },
      claimedLibraryId,
      libraryIds,
      profiles: profiles.map((p) => ({ id: p.id, name: p.name, settings: p.settings })),
    });
  } catch (error) {
    return apiError(error);
  }
}
