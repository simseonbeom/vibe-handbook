import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-6 py-24 md:px-10">
      <div className="mx-auto max-w-[720px]">
        <p className="font-mono text-[12px] tracking-[0.16em] text-accent-ink">404 · NOT FOUND</p>
        <h1 className="mt-4 text-[40px] font-bold tracking-tight">요청하신 문서를 찾을 수 없습니다.</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          주소가 바뀌었거나 삭제된 문서일 수 있습니다. 상단의 검색(⌘K)을 이용하거나 아래 링크로 이동해 주세요.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-on-ink">핸드북 홈</Link>
          <Link href="/guide/prompts" className="rounded-full border border-ink px-5 py-3 text-sm font-semibold">프롬프트 모아 보기</Link>
        </div>
      </div>
    </div>
  );
}
