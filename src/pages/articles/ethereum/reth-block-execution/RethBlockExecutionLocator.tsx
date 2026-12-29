import { Link } from "react-router-dom";
import {
  RETH_BLOCK_EXECUTION_NODES,
  getRethBlockExecutionNode,
  getRethBlockExecutionTrackNodes,
  type RethBlockExecutionNodeId,
  type RethBlockExecutionTrack,
} from "@/content/reth-block-execution-learning-tree";

const TRACK_LABEL: Record<RethBlockExecutionTrack, string> = {
  concept: "개념",
  practice: "실무",
  reference: "참고",
};

export default function RethBlockExecutionLocator({
  current,
}: {
  current: RethBlockExecutionNodeId;
}) {
  const node = getRethBlockExecutionNode(current);
  const track = getRethBlockExecutionTrackNodes(node.track);
  const currentIndex = track.findIndex((candidate) => candidate.id === current);
  const previous = currentIndex > 0 ? track[currentIndex - 1] : undefined;
  const next =
    currentIndex >= 0 && currentIndex < track.length - 1
      ? track[currentIndex + 1]
      : undefined;

  return (
    <aside
      id="reth-block-execution-map"
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="Reth Block Execution 학습 지도에서 현재 글의 위치"
      data-reth-block-execution-track={node.track}
    >
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground">
        <Link to="/cs/blockchain" className="hover:text-primary">블록체인</Link>
        <span aria-hidden>›</span>
        <Link to="/cs/blockchain/reth#overview" className="hover:text-primary">Reth 전체 구조</Link>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">{node.shortTitle}</strong>
      </nav>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-primary/40 px-2 py-1 text-[10px] font-bold text-primary">
              {TRACK_LABEL[node.track]}
            </span>
            <span className="text-[11px] text-muted-foreground">현재 영역 · 블록 실행과 결과 검증</span>
          </div>
          <p className="mt-3 max-w-3xl break-keep text-base font-bold leading-7">{node.question}</p>
        </div>
        <div className="border-l-2 border-primary/45 pl-3">
          <p className="text-[10px] font-bold text-muted-foreground">직속 부모 지도</p>
          <Link to={node.parentHref} className="mt-1 block break-keep text-sm font-bold leading-6 hover:text-primary">
            {node.parentLabel} ↗
          </Link>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-px bg-border p-px" aria-label="Reth Block Execution 개념과 실무 경로">
        {RETH_BLOCK_EXECUTION_NODES.map((candidate, index) => {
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
              <span className="mt-0.5 block text-[9px] font-bold text-primary/80">{TRACK_LABEL[candidate.track]}</span>
              <span className="mt-1 block break-keep text-[10px] leading-4">{candidate.mapLabel}</span>
            </Link>
          );
        })}
      </div>

      {node.track === "practice" && node.anchors?.length ? (
        <div className="mt-4 border-t border-border pt-4">
          <p className="text-[10px] font-bold text-muted-foreground">먼저 읽을 개념</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {node.anchors.map((anchor) => (
              <Link key={anchor.href} to={anchor.href} className="hover:text-primary">{anchor.label} ↗</Link>
            ))}
          </div>
        </div>
      ) : null}

      {(previous || next) && (
        <div className="mt-4 flex justify-between border-t border-border pt-3 text-xs">
          {previous ? <Link to={previous.href}>← {previous.shortTitle}</Link> : <span />}
          {next ? <Link to={next.href}>{next.shortTitle} →</Link> : <span />}
        </div>
      )}
      <div className="mt-4 flex flex-wrap justify-between gap-3 border-t border-border pt-3 text-xs">
        {node.curriculumPrevious ? <Link to={node.curriculumPrevious.href} className="hover:text-primary">← {node.curriculumPrevious.label}</Link> : <span />}
        {node.curriculumNext ? <Link to={node.curriculumNext.href} className="hover:text-primary">{node.curriculumNext.label} →</Link> : <span />}
      </div>
    </aside>
  );
}

export function RethBlockExecutionMapReturn({
  current,
}: {
  current: RethBlockExecutionNodeId;
}) {
  const node = getRethBlockExecutionNode(current);
  return (
    <aside id="return-map" className="not-prose scroll-mt-20 border-y border-border py-5">
      <p className="text-[10px] font-bold text-primary">블록 실행과 검증에서 확인한 내용</p>
      <p className="mt-2 max-w-3xl break-keep text-sm leading-6">
        {node.track === "concept"
          ? "Reth는 부모 상태에 이 블록의 규칙을 적용한다. 사전 변경과 본문 순서의 거래, 사후 변경을 차례로 처리하고 영수증과 요청, 가스 사용량과 변경 묶음을 돌려준다. 블록을 받아들이려면 별도 검증 코드가 이 결과를 헤더와 대조해야 한다."
          : "실행 코드를 바꾸면 같은 입력의 상태와 영수증, 요청, 가스 사용량과 검증 결과부터 대조한다. 실행과 검증에서 기록을 쓰는 쪽을 나누고 이전 판본으로도 돌아가 본다. 모든 시험을 다시 통과해야 서비스를 재개하고 처리량을 비교할 수 있다."}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
        <Link to="/cs/blockchain/evm-advanced#return-map" className="font-bold hover:text-primary">EVM 심화 지도로 돌아가기 ↗</Link>
        {node.curriculumNext ? <Link to={node.curriculumNext.href} className="hover:text-primary">다음 글 · {node.curriculumNext.label} ↗</Link> : null}
      </div>
    </aside>
  );
}
