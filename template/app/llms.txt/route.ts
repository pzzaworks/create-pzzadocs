import { source } from "@/lib/source";

export const dynamic = "force-static";

export async function GET() {
  return new Response(await source.getLlmsTxt(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
