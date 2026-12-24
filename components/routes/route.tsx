import type { ComponentType } from "react";
import JsonLd from "@/components/seo/JsonLd";
import TextProvider from "@/components/TextProvider";
import type { Lang } from "@/lib/i18n";
import { toLang } from "@/lib/locale";
import type { PageKey } from "@/lib/page-meta";
import { factsOfPage, metadataOfPage } from "@/lib/seo";
import { pageTexts, pickTexts } from "@/lib/texts";

/** English pages have no `lang` in their address. */
export type RouteProps = { params: Promise<{ lang?: string }> };

/** What a page file exports: the page with its facts, and its title and description, in the address's language. */
export function route(key: PageKey, Page: ComponentType<{ lang: Lang }>) {
  async function Route({ params }: RouteProps) {
    const lang = toLang((await params).lang);
    const facts = factsOfPage(key, lang);
    return (
      <>
        {facts.length ? <JsonLd items={facts} /> : null}
        <TextProvider texts={pickTexts(lang, pageTexts[key])}>
          <Page lang={lang} />
        </TextProvider>
      </>
    );
  }
  const generateMetadata = async ({ params }: RouteProps) => metadataOfPage(key, toLang((await params).lang));
  return { Route, generateMetadata };
}
