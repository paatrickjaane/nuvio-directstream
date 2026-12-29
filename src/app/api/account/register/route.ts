import { getRepository } from "@/lib/repository";
import { apiError } from "@/lib/api/response";
import { hashPassword, normalizeEmail } from "@/lib/account-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  try {
    const repository = getRepository();
    if (!repository) return Response.json({ error: "database_not_configured" }, { status: 503 });
    const body = (await request.json().catch(() => ({}))) as { email?: unknown; password?: unknown };
    const email = normalizeEmail(body.email);
    const password = typeof body.password === "string" ? body.password : "";
    if (!email || password.length < 10) {
      return Response.json({ error: "invalid_input", message: "Valid email and a password of 10+ characters required." }, { status: 400 });
    }
    if (await repository.findAccountByEmail(email)) {
      return Response.json({ error: "email_taken" }, { status: 409 });
    }
    const account = await repository.createAccount(email, hashPassword(password));
    return Response.json({ account: { id: account.id, email: account.email } }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
