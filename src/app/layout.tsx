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
import { CourseCTA } from "@/components/course/CourseCTA";
import { SITE_KEYWORDS, SITE_URL } from "@/content/site";

const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });


export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "바이브 코딩 & 바이브 디자인 핸드북 — Claude · Higgsfield로 AI 티 안 나는 웹 만들기",
    template: "%s · 바이브 코딩 & 바이브 디자인 핸드북",
  },
  description:
    "바이브 코딩과 바이브 디자인을 처음부터 끝까지. Claude Design으로 시안, Higgsfield로 제품 사진 · 모델 · 히어로 영상, Claude Code로 개발, GitHub Pages 배포, Figma MCP, Supabase 로그인까지. 인프런 강의 「바이브 코딩 & 바이브 디자인」의 영상별 가이드와 바로 복사해 쓰는 프롬프트, AI 티 체크리스트를 모았습니다.",
  keywords: SITE_KEYWORDS,
  alternates: { canonical: "./" },
  openGraph: {
    title: "바이브 코딩 & 바이브 디자인 핸드북",
    description: "AI 티 안 나는 웹을 디자인부터 배포 · 로그인 · 광고까지. 영상별 가이드 · 프롬프트 · AI 티 체크리스트",
    type: "website",
    locale: "ko_KR",
    siteName: "바이브 코딩 & 바이브 디자인 핸드북",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f10" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${pretendard.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement,t=localStorage.getItem("vhb:theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t;var m=localStorage.getItem("vhb:motion")!=="off";d.dataset.motion=m?"on":"off";if(m&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("motion")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-ink px-4 py-2 text-sm text-on-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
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
                <CourseCTA variant="compact" />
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
