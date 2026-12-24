import { Link } from "react-router-dom";
import type { StandalonePage } from "@/content/standalone-pages";

/** 카테고리 페이지와 글 상단에서 독립 페이지(예: 큰 그림 지도)로 가는 한 줄 링크 */
export default function StandalonePageLink({ page, lead }: { page: StandalonePage; lead: string }) {
  return (
    <Link
      to={page.path}
      className="not-prose mb-6 flex min-h-10 flex-col gap-0.5 rounded-lg border border-primary/40 bg-primary/5 px-3 py-2 hover:border-primary"
      data-standalone-link={page.path}
    >
      <span className="text-xs font-semibold leading-5 text-primary">{lead}</span>
      <span className="break-keep text-sm font-bold leading-6">{page.title} →</span>
      <span className="break-keep text-xs leading-5 text-muted-foreground">{page.blurb}</span>
    </Link>
  );
}
