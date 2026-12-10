export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    {
      status: "ok",
      service: "zenith-porcelain",
      version: "geo-2026-12-10",
      baseVersion: process.env.APP_VERSION || "development",
      sourceCommit: process.env.RENDER_GIT_COMMIT || null,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
