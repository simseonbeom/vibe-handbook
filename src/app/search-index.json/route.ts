export const dynamic = "force-static";

import { buildSearchIndex } from "@/lib/search-index";

/** 전체 가이드 검색 색인 (빌드 시점에 정적으로 생성됩니다) */
export function GET() {
  return Response.json(buildSearchIndex());
}
