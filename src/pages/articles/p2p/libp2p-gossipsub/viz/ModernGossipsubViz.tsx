import { useState } from "react";
import { StableSceneStack } from "@/components/viz/StableSceneStack";

const pathStages = [
  { title: "공지", action: "앨리스가 작성", note: "CID와 버전, 시각, 서명을 담는다. 파일의 바이트는 따로 전송한다." },
  { title: "메시지 ID", action: "ID와 캐시", note: "기본값은 발신자와 일련번호를 합친 값이다. 같은 ID를 중복 처리하지 않는다." },
  { title: "첫 발행", action: "이웃에 공지", note: "기본 설정에서는 조건에 맞는 구독자들의 대기열에 공지 본문을 넣는다." },
  { title: "IHAVE", action: "ID 알림", note: "정기 점검에서 메시 밖의 이웃에게 최근 공지의 ID를 알린다." },
  { title: "IWANT", action: "밥이 요청", note: "밥이 모르는 ID만 요청한다. 캐시에 남아 있으면 공지 본문을 받는다." },
  { title: "검증", action: "파일과 CID 대조", note: "별도 프로토콜로 파일을 받은 뒤 CID를 다시 계산한다." },
] as const;

export function GossipPathViz() {
  const [active, setActive] = useState(0);
  const highlightedEdge = active < 5 ? active : 4;
  return (
    <figure data-viz="gossipsub-dual-path" className="@container not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-muted/15 p-3 sm:p-6">
      <figcaption>
        <p className="text-sm font-bold">공지는 어떻게 파일로 이어질까?</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">공지를 받은 밥이 파일을 따로 가져와 확인한다.</p>
      </figcaption>
      <div data-viz-canvas className="mt-3">
        <div className="@min-[640px]:hidden">
          <ol className="grid gap-1.5 text-sm">
            {pathStages.map((stage, i) => (
              <li
                key={stage.title}
                aria-current={active === i ? "step" : undefined}
                className={`flex items-baseline gap-2 rounded-md border px-2 py-1.5 ${active === i ? "border-primary bg-primary/10 font-bold" : "border-border"}`}
              >
                <span className="font-mono text-xs text-muted-foreground">{i + 1}</span>
                <span className="min-w-0 flex-1">{stage.title}</span>
                <span className="text-xs">{stage.action}</span>
              </li>
            ))}
          </ol>
          <StableSceneStack
            active={active}
            className="mt-2"
            scenes={pathStages.map(stage => (
              <p key={stage.title} className="border-l-2 border-primary pl-3 text-sm leading-6">{stage.note}</p>
            ))}
          />
        </div>
        <svg viewBox="0 0 780 300" role="img" aria-label="앨리스가 공지를 올리고 밥이 파일을 확인하기까지" className="hidden h-auto w-full @min-[640px]:block">
          <defs>
            <marker id="gossip-path-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0 0 L8 4 L0 8 Z" className="fill-muted-foreground" />
            </marker>
          </defs>
          {[0, 1, 2, 3].map((edge) => (
            <path key={edge} d={`M ${146 + edge * 156} 100 H ${164 + edge * 156}`} className={edge === highlightedEdge ? "fill-none stroke-primary" : "fill-none stroke-muted-foreground/50"} strokeWidth="1.25" markerEnd="url(#gossip-path-arrow)" />
          ))}
          <path d="M 702 142 C 702 210 590 220 550 220" className={active === 5 ? "fill-none stroke-primary" : "fill-none stroke-muted-foreground/50"} strokeWidth="1.25" markerEnd="url(#gossip-path-arrow)" />
          {[
            { x: 18, label: "앨리스", sub: "공지 작성" },
            { x: 174, label: "발신 노드", sub: "ID와 캐시" },
            { x: 330, label: "이웃들", sub: "공지 본문" },
            { x: 486, label: "정기 점검", sub: "IHAVE · ID 목록" },
            { x: 642, label: "밥", sub: "IWANT → 공지" },
          ].map((node, index) => (
            <g key={node.label}>
              <rect x={node.x} y="60" width="128" height="82" rx="12" className={active === index ? "fill-primary/10 stroke-primary" : "fill-background stroke-border"} strokeWidth="1.25" />
              <text x={node.x + 64} y="91" textAnchor="middle" className="fill-foreground text-[13px] font-bold">{node.label}</text>
              <text x={node.x + 64} y="116" textAnchor="middle" className="fill-muted-foreground text-[10px]">{node.sub}</text>
            </g>
          ))}
          <rect x="266" y="194" width="284" height="64" rx="12" className={active === 5 ? "fill-emerald-500/10 stroke-emerald-500" : "fill-background stroke-border"} strokeWidth="1.25" />
          <text x="408" y="219" textAnchor="middle" className="fill-foreground text-[12px] font-bold">Bitswap / QUIC 스트림</text>
          <text x="408" y="240" textAnchor="middle" className="fill-muted-foreground text-[10px]">파일 수신 → CID 대조</text>
          <rect x="90" y="272" width="600" height="24" rx="8" className="fill-background stroke-border" />
          <text x="390" y="288" textAnchor="middle" className="fill-foreground text-[10px]">{pathStages[active].note}</text>
        </svg>
      </div>
      <div role="group" aria-label="공지 전파와 파일 수신 단계" className="mt-4 grid min-w-0 grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {pathStages.map((stage, index) => (
          <button key={stage.title} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-11 min-w-0 rounded-md border px-1.5 text-xs font-bold sm:text-sm ${active === index ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground"}`}>
            {index + 1}. {stage.title}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">1~5는 공지를 전하는 과정이다. 6번에서 실제 보고서의 바이트를 받아 내용이 맞는지 확인한다.</p>
    </figure>
  );
}

const scoreStages = [
  { label: "주제", value: "12 → 10", note: "상한 적용" },
  { label: "앱", value: "+2", note: "업무 정책" },
  { label: "IP", value: "−3", note: "주소 밀집" },
  { label: "행동", value: "−1", note: "행동 감점" },
  { label: "지연", value: "−1", note: "처리 지연" },
  { label: "합계", value: "7", note: "기준점 비교" },
] as const;

export function ScoreViz() {
  const [active, setActive] = useState(0);
  const totals = [10, 12, 9, 8, 7, 7];
  return (
    <figure data-viz="gossipsub-score" className="@container not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-muted/15 p-3 sm:p-6">
      <figcaption>
        <p className="text-sm font-bold">이웃의 점수를 계산한 뒤 동작마다 기준점과 비교한다</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">숫자는 계산 예시로 정한 값이다. 라이브러리의 기본 점수는 아니다.</p>
      </figcaption>
      <div data-viz-canvas className="mt-3">
        <div className="@min-[640px]:hidden">
          <p className="text-sm font-semibold">현재 누적 점수 <strong className="text-primary tabular-nums">{totals[active]}</strong></p>
          <ol className="mt-2 space-y-2">
            {scoreStages.map((stage, i) => (
              <li key={stage.label} aria-current={active === i ? "step" : undefined} className={active === i ? "font-bold" : ""}>
                <div className="flex items-baseline justify-between gap-1 text-xs">
                  <span>{stage.label} · {stage.note}</span>
                  <span className="tabular-nums">{stage.value}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="flex-1 overflow-hidden rounded-sm bg-muted">
                    <div className={`h-2.5 ${active === i ? "bg-primary" : "bg-muted-foreground/60"}`} style={{ width: `${totals[i] / 12 * 100}%` }} />
                  </div>
                  <span className="w-6 text-right text-sm tabular-nums">{totals[i]}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <svg viewBox="0 0 780 280" role="img" aria-label="주제 점수에 상한을 적용해 최종 점수 7을 구하는 과정" className="hidden h-auto w-full @min-[640px]:block">
          <path d="M 72 220 H 730" className="fill-none stroke-border" strokeWidth="1.25" />
          {scoreStages.map((stage, index) => {
            const x = 76 + index * 112;
            const height = Math.max(24, totals[index] * 11);
            const y = 220 - height;
            return (
              <g key={stage.label}>
                <rect x={x} y={y} width="76" height={height} rx="8" className={active === index ? "fill-primary/25 stroke-primary" : index === 5 ? "fill-emerald-500/15 stroke-emerald-500" : "fill-muted stroke-border"} strokeWidth="1.25" />
                <text x={x + 38} y={y + 24} textAnchor="middle" className="fill-foreground text-[13px] font-bold">{stage.value}</text>
                <text x={x + 38} y="242" textAnchor="middle" className="fill-foreground text-[11px] font-semibold">{stage.label}</text>
                <text x={x + 38} y="260" textAnchor="middle" className="fill-muted-foreground text-[9px]">{stage.note}</text>
              </g>
            );
          })}
          <rect x="210" y="24" width="360" height="42" rx="10" className="fill-background stroke-border" />
          <text x="390" y="42" textAnchor="middle" className="fill-primary text-[11px] font-bold">현재 누적 점수 · {totals[active]}</text>
          <text x="390" y="57" textAnchor="middle" className="fill-muted-foreground text-[9px]">{scoreStages[active].note} · 누적 점수를 동작별 기준점과 비교한다</text>
        </svg>
      </div>
      <div role="group" aria-label="이웃 점수 계산 단계" className="mt-4 grid min-w-0 grid-cols-3 gap-1.5 sm:grid-cols-6">
        {scoreStages.map((stage, index) => (
          <button key={stage.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-11 min-w-0 rounded-md border px-1 text-xs font-bold sm:text-sm ${active === index ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground"}`}>
            {index + 1}. {stage.label}
          </button>
        ))}
      </div>
    </figure>
  );
}
