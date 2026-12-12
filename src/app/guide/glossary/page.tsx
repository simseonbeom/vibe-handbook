import type { Metadata } from "next";
import Link from "next/link";
import { TERMS, videoHref } from "@/content/videos";
import { DocShell } from "@/components/doc/DocShell";
import { Rich } from "@/components/ui/Rich";

export const metadata: Metadata = {
  title: "용어 사전",
  description: "강의에 나오는 낯선 말을 쉬운 말로 풀었습니다.",
};

export default function GlossaryPage() {
  return (
    <DocShell
      href="/guide/glossary"
      eyebrow="GLOSSARY"
      title="용어 사전"
      summary={`강의에 처음 나오는 말 ${TERMS.length}개를 가나다순으로 모았습니다. 오른쪽 번호를 누르면 처음 나오는 영상으로 갑니다.`}
    >
      <dl className="border-t border-ink">
        {TERMS.map((t) => (
          <div key={t.term} className="grid gap-x-8 gap-y-1.5 border-b border-line py-5 md:grid-cols-[200px_minmax(0,1fr)_56px]">
            <dt>
              <span className="text-[16.5px] font-semibold tracking-tight">{t.term}</span>
              {t.en && <span className="mt-0.5 block font-mono text-[11.5px] text-faint">{t.en}</span>}
            </dt>
            <dd className="text-[15px] leading-[1.8] text-ink-2">
              <Rich text={t.desc} />
            </dd>
            <dd className="md:text-right">
              <Link href={videoHref(t.first)} className="font-mono text-[12px] text-muted underline-offset-4 hover:text-ink hover:underline">
                {t.first}
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </DocShell>
  );
}
