import type { ComponentType } from "react";
import JsonLd from "@/components/seo/JsonLd";
import { toLang } from "@/lib/locale";
import type { PageKey } from "@/lib/page-meta";
import { factsOfPage, metadataOfPage } from "@/lib/seo";

/** English pages have no `lang` in their address. */
export type RouteProps = { params: Promise<{ lang?: string }> };

/** What a page file exports: the page with its facts, and its title and description, in the address's language. */
export function route(key: PageKey, Page: ComponentType) {
  async function Route({ params }: RouteProps) {
    const facts = factsOfPage(key, toLang((await params).lang));
    return (
      <>
        {facts.length ? <JsonLd items={facts} /> : null}
        <Page />
      </>
    );
  }
  const generateMetadata = async ({ params }: RouteProps) => metadataOfPage(key, toLang((await params).lang));
  return { Route, generateMetadata };
}
