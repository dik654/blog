import { Link } from "react-router-dom";
import {
  HELIOS_NODES,
  getHeliosNode,
  type HeliosNodeId,
  type HeliosTrack,
} from "@/content/helios-learning-tree";

const TRACK_LABEL: Record<HeliosTrack, string> = {
  concept: "개념",
  practice: "실무",
  reference: "참고",
};

const REGION_LABEL = {
  whole: "전체",
  consensus: "합의",
  execution: "실행",
  evidence: "증거 형식",
  operations: "운영",
} as const;

export default function HeliosLocator({ current }: { current: HeliosNodeId }) {
  const node = getHeliosNode(current);

  return (
    <aside
      id="helios-map"
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="Helios 학습 지도에서 현재 글의 위치"
      data-helios-track={node.track}
    >
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground">
        <Link to="/cs/blockchain" className="hover:text-primary">블록체인</Link>
        <span aria-hidden>›</span>
        <Link to={getHeliosNode("helios").parentHref} className="hover:text-primary">Helios 첫 장 목차</Link>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">{node.shortTitle}</strong>
      </nav>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-primary/40 px-2 py-1 text-xs font-bold text-primary">{TRACK_LABEL[node.track]}</span>
            <span className="text-[11px] text-muted-foreground">현재 영역 · {REGION_LABEL[node.region]}</span>
          </div>
          <p className="mt-3 max-w-3xl break-keep text-base font-bold leading-7">{node.question}</p>
        </div>
        <div className="border-l-2 border-primary/45 pl-3">
          <p className="text-xs font-bold text-muted-foreground">이 글과 이어지는 개념</p>
          <Link to={node.parentHref} className="mt-1 block break-keep text-sm font-bold leading-6 hover:text-primary">{node.parentLabel} ↗</Link>
        </div>
      </div>

      <div className="mt-5 grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Helios 개념·참고·실무 경로">
        {HELIOS_NODES.map((candidate, index) => {
          const active = candidate.id === current;
          return (
            <Link
              key={candidate.id}
              to={candidate.href}
              aria-current={active ? "step" : undefined}
              className={`min-w-0 bg-background px-3 py-3 ${active ? "text-foreground" : "text-muted-foreground hover:text-primary"}`}
            >
              <span className="font-mono text-xs font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-xs leading-5">{candidate.shortTitle}</strong>
              <span className="mt-0.5 block text-xs font-medium">{TRACK_LABEL[candidate.track]}</span>
            </Link>
          );
        })}
      </div>

      {node.anchors && (
        <div className="mt-5">
          <p className="text-xs font-bold text-muted-foreground">운영 전에 확인할 개념</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {node.anchors.map((anchor) => (
              <Link key={anchor.href} to={anchor.href} className="border border-border px-2 py-1 text-xs leading-4 hover:border-primary hover:text-primary">{anchor.label}</Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export function HeliosMapReturn({ current }: { current: HeliosNodeId }) {
  const node = getHeliosNode(current);
  const fact = current === "helios"
    ? "헬리오스(Helios)는 체크포인트에서 출발해 합의 규칙을 통과한 블록을 유지한다. 잔액을 물으면 그 블록의 해시로 계정 증명을 받아 실행 상태 루트에 대조한다. 응답이 가리키는 블록과 검증한 블록이 다르면 결과 전체를 거절한다."
    : current === "helios-bootstrap"
      ? "체크포인트 C는 프로토콜 밖에서 신뢰할 수 있다고 판단한 값이다. 헬리오스는 HTR(H)=C와 Fold(HTR(K),B)=H.state_root를 모두 확인해야 H와 K로 첫 저장 상태(LightClientStore S1)를 만든다. HTTP 응답을 받거나 형식을 읽는 데 성공한 것만으로는 저장 상태가 바뀌지 않는다."
      : current === "helios-consensus"
        ? "저장한 현재 위원회와 다음 위원회 정보를 바탕으로 시각과 기간, 머클 경로와 BLS 서명을 검사한다. 잠정 헤더와 확정 헤더, 위원회를 바꾸는 조건은 다르다. 서명이 맞아도 참여 비율이 2/3에 이르는지, 새로 확정할 기록이 있는지 더 살펴야 한다."
      : current === "helios-update"
        ? "갱신 자료가 검사를 통과하면 우선 가장 나은 후보와 최대 참여 수를 기록한다. 잠정 헤더에는 안전 임계값을, 확정 헤더에는 2/3 참여 조건 등을 적용한다. 확정된 기간이 넘어갈 때만 확인해 둔 다음 위원회를 현재 위원회로 옮긴다. 저장 항목마다 바뀌는 조건이 다르다."
      : current === "helios-state"
        ? "선택한 블록 H의 헤더 해시로 eth_getProof의 기준을 고정한다. 상태 루트 R에서 계정을 검증한 뒤 그 계정의 저장소 루트에서 슬롯 증명을 확인해야 값을 돌려주거나 저장할 수 있다. RPC가 응답했어도 이전 블록에만 맞는 증명으로 현재 조회에 답할 수는 없다."
      : current === "helios-execution"
        ? "조회할 블록을 헤더 해시 H로 고정한다. ProofDB에 없는 계정과 슬롯은 H의 증명으로 채운다. 같은 호출과 환경, 포크를 유지해 revm에서 다시 실행한다. 호출과 가스는 H에서 모의 실행하고 영수증과 로그는 영수증 루트에 대조한다. 서명한 거래는 제출한 뒤 블록에 포함됐는지 따로 확인한다."
        : current === "helios-config"
          ? "헬리오스 0.12.0은 기본값, TOML, CLI 순으로 설정을 합치고 직접 지정한 값, FileDB, 네트워크 기본값 순으로 체크포인트를 고른다. 합의를 동기화하는 중에 JSON-RPC 소켓이 열릴 수 있어 연결 대기, 내부 Synced 상태, 서비스 준비를 구분한다. 대체 출처가 고른 최신 에포크와 최다 루트만으로 신뢰가 생기지 않는다. 운영자가 서비스 준비와 복구 기준을 따로 정한다."
        : "위 개념으로 돌아가 같은 블록과 루트, 요청 식별자를 유지했는지 확인한 뒤 다음 글로 넘어간다.";

  return (
    <aside id="return-map" aria-label="헬리오스 학습 경로로 돌아가기" className="scroll-mt-20 border-y border-border py-6">
      <p className="text-xs font-bold text-primary">다음 글로 가기 전에</p>
      <p className="mt-2 break-keep text-base font-bold leading-7">{fact}</p>
      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        <Link to={node.parentHref} className="font-bold text-primary hover:underline">{node.parentLabel} ↗</Link>
        {node.curriculumPrevious && <Link to={node.curriculumPrevious.href} className="text-muted-foreground hover:text-primary">← {node.curriculumPrevious.label}</Link>}
        {node.curriculumNext && <Link to={node.curriculumNext.href} className="text-muted-foreground hover:text-primary">{node.curriculumNext.label} →</Link>}
      </div>
    </aside>
  );
}
