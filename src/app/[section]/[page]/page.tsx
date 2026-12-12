import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOC_PAGES, buildToc, docHref, getDocPage } from "@/content";
import { DocShell } from "@/components/doc/DocShell";
import { Blocks } from "@/components/doc/Blocks";

/** 시작하기 · 가이드 문서 페이지 */
export function generateStaticParams() {
  return DOC_PAGES.map((page) => ({ section: page.section, page: page.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[section]/[page]">): Promise<Metadata> {
  const { section, page: slug } = await params;
  const page = getDocPage(section, slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.summary,
    openGraph: { title: `${page.title} · 바이브 코딩 & 디자인 핸드북`, description: page.summary },
  };
}

export default async function DocPageRoute({ params }: PageProps<"/[section]/[page]">) {
  const { section, page: slug } = await params;
  const page = getDocPage(section, slug);
  if (!page) notFound();

  return (
    <DocShell
      href={docHref(page)}
      eyebrow={page.eyebrow}
      title={page.title}
      summary={page.summary}
      toc={buildToc(page.blocks)}
    >
      <Blocks blocks={page.blocks} />
    </DocShell>
  );
}
