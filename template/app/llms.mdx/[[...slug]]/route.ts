import { source } from "@/lib/source";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const pages = await source.getPages();
  return pages.map((page) => ({ slug: page.slug }));
}

/**
 * Raw Markdown for one page. Reached directly at `/llms.mdx/<slug>` and through
 * the `proxy.ts` rewrite from the default `markdownPath` (`/docs/<slug>.mdx`).
 */
export async function GET(_request: Request, context: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await context.params;
  const markdown = await source.getMarkdown(slug);
  if (!markdown) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(markdown, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
