import type { ReactNode } from "react";
import { DocsLayout } from "pzzadocs/ui";

import config from "@/docs.config";
import { source } from "@/lib/source";

export default async function Layout({ children }: { children: ReactNode }) {
  const tree = await source.getPageTree();
  return (
    <DocsLayout tree={tree} config={config}>
      {children}
    </DocsLayout>
  );
}
