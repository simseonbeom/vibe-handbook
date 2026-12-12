import Image from "next/image";
import logo from "@/assets/logo.png";
import { AppShell } from "@/components/layout/AppShell";
import { SidebarToggle } from "@/components/layout/SidebarToggle";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SidebarNav } from "@/components/layout/SidebarNav";
import { Topbar } from "@/components/layout/Topbar";
import { ProgressMeter } from "@/components/layout/ProgressMeter";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { TRACKED_CHECKLISTS } from "@/content";

const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });


export const metadata: Metadata = {
  title: {
    default: "바이브 코딩 & 바이브 디자인 — 수강생 핸드북",
    template: "%s · 바이브 코딩 & 디자인 핸드북",
  },
  description:
    "인프런 강의 「바이브 코딩 & 바이브 디자인」 수강생용 핸드북. 영상별 파트 가이드, 함께 알아두면 좋은 것, 영상에서 쓴 프롬프트를 바로 복사해 쓸 수 있습니다.",
  openGraph: {
    title: "바이브 코딩 & 바이브 디자인 — 수강생 핸드북",
    description: "영상별 파트 가이드 · 알아두면 좋은 것 · 바로 쓰는 프롬프트",
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfa",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-ink px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          본문으로 건너뛰기
        </a>

        <AppShell
          sidebar={
            <aside className="no-print flex h-dvh w-[304px] flex-col border-r border-line bg-paper">
              <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-line pl-5 pr-3">
                <Link href="/" className="flex min-w-0 items-center gap-2.5">
                  <Image src={logo} alt="" width={28} height={28} className="size-7 shrink-0" priority />
                  <span className="truncate text-[14px] font-semibold tracking-tight">VIBE CODING &amp; DESIGN</span>
                </Link>
                <SidebarToggle className="ml-auto" />
              </div>
              <div className="scrollbar-none flex-1 overflow-y-auto px-4 py-5">
                <SidebarNav />
              </div>
              <div className="shrink-0 border-t border-line p-4">
                <ProgressMeter checklists={TRACKED_CHECKLISTS} />
              </div>
            </aside>
          }
          topbar={<Topbar checklists={TRACKED_CHECKLISTS} />}
        >
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
        </AppShell>
        <SearchDialog />
      </body>
    </html>
  );
}
