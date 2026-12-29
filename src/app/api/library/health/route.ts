import { getRepository } from "@/lib/repository";
import { requireLibrary } from "@/lib/api/auth";
import { apiError } from "@/lib/api/response";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Source health for the signed-in library, from recorded link inspection. */
export async function GET(request: Request): Promise<Response> {
  try {
    const repository = getRepository();
    const auth = await requireLibrary(request, repository);
    const stats = await repository!.getStats(auth.library.id);
    const { links } = await repository!.listLinks(auth.library.id, { limit: 100, offset: 0 });
    const byStatus: Record<string, number> = {};
    for (const link of links) byStatus[link.status] = (byStatus[link.status] ?? 0) + 1;
    return Response.json({
      stats,
      byStatus,
      sources: links.map((link) => ({
        id: link.id,
        name: link.displayName,
        host: link.host,
        status: link.status,
        statusDetail: link.statusDetail,
        httpStatus: link.httpStatus,
        rangeSupported: link.rangeSupported,
        inspectedAt: link.inspectedAt?.toISOString() ?? null,
      })),
    });
  } catch (error) {
    return apiError(error);
  }
}
