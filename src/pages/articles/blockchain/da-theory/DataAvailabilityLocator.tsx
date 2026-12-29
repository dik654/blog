import { Link } from "react-router-dom";
import {
  DATA_AVAILABILITY_NODES,
  getDataAvailabilityNode,
  getDataAvailabilityTrackNodes,
  type DataAvailabilityNodeId,
  type DataAvailabilityTrack,
} from "@/content/data-availability-learning-tree";

const TRACK_LABEL: Record<DataAvailabilityTrack, string> = {
  concept: "개념",
  practice: "실무",
  reference: "참고",
};

export default function DataAvailabilityLocator({ current }: { current: DataAvailabilityNodeId }) {
  const node = getDataAvailabilityNode(current);
  const track = getDataAvailabilityTrackNodes(node.track);
  const currentIndex = track.findIndex((candidate) => candidate.id === current);
  const previous = currentIndex > 0 ? track[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 && currentIndex < track.length - 1 ? track[currentIndex + 1] : undefined;

  return (
    <aside
      id="data-availability-map"
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="데이터 가용성 학습 지도에서 현재 글의 위치"
      data-data-availability-track={node.track}
    >
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground">
        <Link to="/cs/blockchain" className="hover:text-primary">블록체인</Link>
        <span aria-hidden>›</span>
        <Link to="/cs/blockchain/rollup-fundamentals#names" className="hover:text-primary">롤업</Link>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">{node.shortTitle}</strong>
      </nav>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-primary/40 px-2 py-1 text-[10px] font-bold text-primary">{TRACK_LABEL[node.track]}</span>
            <span className="text-[11px] text-muted-foreground">현재 영역 · 데이터 게시와 복원</span>
          </div>
          <p className="mt-3 max-w-3xl break-keep text-base font-bold leading-7">{node.question}</p>
        </div>
        <div className="border-l-2 border-primary/45 pl-3">
          <p className="text-[10px] font-bold text-muted-foreground">앞에서 배운 개념</p>
          <Link to={node.parentHref} className="mt-1 block break-keep text-sm font-bold leading-6 hover:text-primary">{node.parentLabel} ↗</Link>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-px bg-border p-px" aria-label="데이터 가용성 개념과 실무 경로">
        {DATA_AVAILABILITY_NODES.map((candidate, index) => {
          const active = candidate.id === current;
          return (
            <Link
              key={candidate.id}
              to={candidate.href}
              aria-current={active ? "step" : undefined}
              className={`min-w-0 bg-background px-3 py-3 ${active ? "text-foreground" : "text-muted-foreground hover:text-primary"}`}
            >
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-xs leading-5">{candidate.shortTitle}</strong>
              <span className="mt-0.5 block text-[9px] font-medium">{TRACK_LABEL[candidate.track]}</span>
            </Link>
          );
        })}
      </div>

      {node.anchors && (
        <div className="mt-5">
          <p className="text-[10px] font-bold text-muted-foreground">이 글에서 다시 쓰는 개념</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {node.anchors.map((anchor) => (
              <Link key={anchor.href} to={anchor.href} className="border border-border px-2 py-1 text-[10px] leading-4 hover:border-primary hover:text-primary">{anchor.label}</Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-[11px]">
        <div>{previous && <Link to={previous.href} className="hover:text-primary">← 같은 과정 · {previous.shortTitle}</Link>}</div>
        <div>{next && <Link to={next.href} className="hover:text-primary">같은 과정 · {next.shortTitle} →</Link>}</div>
      </div>
    </aside>
  );
}

export function DataAvailabilityMapReturn({ current }: { current: DataAvailabilityNodeId }) {
  const node = getDataAvailabilityNode(current);
  return (
    <aside id="return-map" aria-label="데이터 가용성 학습 경로로 돌아가기" className="scroll-mt-20 border-y border-border py-6">
      <p className="text-xs font-bold text-primary">다음 글로 가기 전에</p>
      <p className="mt-2 break-keep text-base font-bold leading-7">
        {current === "da-theory"
          ? "롤업이 자료를 게시했어도 원본을 되찾을 수 있는지 확인해야 한다. 조각의 진위와 인코딩 규칙을 검사하고 기한 안에 복원에 필요한 만큼 응답을 받았는지 살핀다."
          : "가용성 검사를 바꿀 때는 같은 원본과 조각으로 누락, 잘못된 증거, 재시작을 시험한다. 판정과 복원 결과가 일치하고 이전 설정으로 되돌린 뒤에도 기준 검사를 통과해야 변경을 채택할 수 있다."}
      </p>
      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        <Link to={node.parentHref} className="font-bold text-primary hover:underline">앞의 개념으로 돌아가기 ↗</Link>
        {node.curriculumPrevious && <Link to={node.curriculumPrevious.href} className="text-muted-foreground hover:text-primary">← {node.curriculumPrevious.label}</Link>}
        {node.curriculumNext && <Link to={node.curriculumNext.href} className="text-muted-foreground hover:text-primary">{node.curriculumNext.label} →</Link>}
      </div>
    </aside>
  );
}
