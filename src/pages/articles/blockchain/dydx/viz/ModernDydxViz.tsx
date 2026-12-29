import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "주문 서명",
  "노드 접수",
  "체결 후보",
  "블록 제안",
  "제안 검사",
  "상태 변경",
  "블록 확정",
  "조회 화면",
] as const;

const SHORT = ["서명", "접수", "후보", "제안", "검사", "실행", "확정", "조회"] as const;

const NOTES = [
  "앨리스는 10계약 매수 주문에, 밥은 6계약 매도 주문에 서명한다. 상대방과 체결 수량, 최종 잔액은 아직 정해지지 않았다.",
  "단기 주문은 CheckTx 검사를 통과한 노드의 메모리 주문장에 들어가 이웃에게 전해진다. 한 노드가 접수해도 모든 검증자가 공유하는 기록으로 확정되지는 않는다.",
  "앨리스는 이미 2계약, 밥은 1계약이 체결됐다고 가정한다. 가격이 맞으면 남은 8과 5 중 작은 5가 후보가 된다. 담보 검사는 아직 남았다.",
  "제안자는 자기 노드의 대기열에서 주문 등록과 5계약 체결, 주문 제거 작업을 고른 뒤 MsgProposedOperations에 묶어 제안 블록의 정해진 자리에 넣는다.",
  "다른 검증자는 ProcessProposal에서 거래를 읽고 순서, 필수로 삽입하는 메시지, ValidateBasic 결과를 확인한다. ACCEPT가 나와도 체결 기록은 아직 확정되지 않았다.",
  "FinalizeBlock에서 ProposedOperations 처리기가 대기열 순서대로 작업을 실행한다. 잔량, 중복, 담보와 포지션 규칙을 통과한 5계약만 잔액, 포지션, 체결, 수수료와 이벤트 기록에 반영된다.",
  "CometBFT가 블록을 결정하고 프로그램이 상태 저장을 마치면 체인의 기록을 정산 기준으로 삼는다. 제안자가 본 모든 주문을 공정하게 포함했다는 뜻은 아니다.",
  "인덱서는 버전이 붙은 블록 이벤트로 PostgreSQL 조회용 장부를 만든다. API가 늦거나 화면이 틀려도 정산 기준은 체인이다. 이때 보관한 원본으로 대조하고 장부를 다시 만든다.",
] as const;

const NODES = [
  ["CLIENT", "매수 10 · 매도 6"],
  ["MEMCLOB", "각 노드의 주문장"],
  ["MATCH", "후보 5"],
  ["PREPARE", "작업 묶음"],
  ["PROCESS", "ACCEPT / REJECT"],
  ["FINALIZE", "위험과 잔액"],
  ["COMMIT", "체인 상태"],
  ["INDEXER", "조회 장부"],
] as const;

const STATE = [
  ["기록", "서명한 요청", "관리 주체", "사용자", "아직 없음", "체결"],
  ["기록", "미체결 주문", "관리 주체", "각 노드", "차이 가능", "도착 순서"],
  ["기록", "작업 대기열", "관리 주체", "제안자 노드", "상한", "5계약"],
  ["기록", "제안 블록", "관리 주체", "제안자", "포함", "MsgProposedOperations"],
  ["기록", "제안 판정", "관리 주체", "검증자", "결과", "ACCEPT"],
  ["기록", "실행 중 상태", "관리 주체", "프로그램", "변경", "포지션과 잔액"],
  ["기록", "확정 상태", "관리 주체", "합의", "확정", "체결 5"],
  ["기록", "조회용 기록", "관리 주체", "인덱서", "파생", "API 응답"],
] as const;

function Trace({ active }: { active: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = ref.current;
    const target = scroller?.querySelector<HTMLElement>(`[data-dydx-node="${active}"]`);
    if (!scroller || !target) return;
    const left = target.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollTo({ left: left - (scroller.clientWidth - target.offsetWidth) / 2, behavior: "auto" });
  }, [active]);

  return (
    <div aria-label="앨리스와 밥의 주문이 메모리 주문장에서 정산과 조회 화면까지 가는 경로">
      <div ref={ref} className="overflow-x-auto sm:overflow-x-visible">
        <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">
          {NODES.map(([name, value], index) => (
            <div
              key={name}
              data-dydx-node={index}
              className={`relative min-w-0 bg-background px-2 py-3 [overflow-wrap:anywhere] sm:min-h-24 ${index === active ? "ring-2 ring-inset ring-primary" : index < active ? "opacity-75" : "opacity-35"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs font-black text-primary">{name}</span>
                <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <strong className="mt-3 block break-keep text-center font-mono text-xs leading-5 sm:text-xs">{value}</strong>
              {index % 2 === 0 ? <span aria-hidden className="absolute -right-1 top-1/2 z-10 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-primary bg-background" /> : null}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center text-xs leading-4 sm:text-xs sm:leading-5">
        {[0, 1, 2].map((index) => (
          <div key={STATE[active][index * 2]} className="min-w-0 bg-background px-2 py-3 [overflow-wrap:anywhere]">
            <span className="block break-keep text-muted-foreground">{STATE[active][index * 2]}</span>
            <strong className="mt-1 block break-all text-primary">{STATE[active][index * 2 + 1]}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DydxOrderLifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false });
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = tabsRef.current;
    const target = scroller?.querySelector<HTMLElement>('button[aria-pressed="true"]');
    if (!scroller || !target) return;
    const left = target.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollTo({ left: left - (scroller.clientWidth - target.offsetWidth) / 2, behavior: "auto" });
  }, [scenes.active]);

  return (
    <VizFrame
      eyebrow="한 주문의 전체 경로 · 앨리스 매수 10 · 밥 매도 6"
      title="제안한 주문을 실행하고 블록을 확정해야 정산이 끝난다"
      description="노드의 주문장, 제안 판정, 프로그램 상태, 조회 장부를 관리하는 주체는 각각 다르다."
      note="dYdX Chain protocol/v9.7.1의 단기 주문 경로를 간추렸다. TWAP 주문, 조건부 주문과 청산에는 별도 작업이 추가된다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-dydx-scene={scenes.active}
        tabIndex={0}
        role="group"
        aria-label="dYdX 주문의 접수부터 인덱서 조회까지 여덟 장면으로 추적"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div ref={tabsRef} className="overflow-x-auto sm:overflow-x-visible">
            <div className="grid grid-cols-4 gap-px bg-border p-px lg:grid-cols-8">
              {SCENES.map((scene, index) => (
                <button
                  type="button"
                  key={scene}
                  aria-pressed={index === scenes.active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-0 bg-background px-1 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:py-2 ${index === scenes.active ? "text-primary" : index < scenes.active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-xs font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-xs leading-3 lg:hidden">{SHORT[index]}</strong>
                  <strong className="mt-1 hidden break-keep text-xs leading-3 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 sm:mt-3"><Trace active={scenes.active} /></div>
          <p data-scene-note className="mt-2 min-h-[10rem] border-l-2 border-primary/50 pl-2.5 text-xs leading-4 text-muted-foreground sm:mt-3 sm:min-h-[6.5rem] sm:pl-4 sm:text-sm sm:leading-6">
            {NOTES[scenes.active]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="dYdX 주문 경로 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}

export function OrderPathViz() {
  const rows = [
    ["단기", "flag 0", "CheckTx · MemClob", "블록 높이로 만료"],
    ["장기", "flag 64", "KV 저장소 · MemClob", "블록 시각으로 만료"],
    ["조건부", "flag 32", "KV 저장소 · 조건 대기열", "외부 가격 조건"],
    ["TWAP", "flag 128", "KV 저장소 · 하위 주문", "시간별 실행"],
  ] as const;
  return (
    <VizFrame
      eyebrow="OrderId와 주문 보관"
      title="주문 종류에 따라 저장하는 곳이 달라진다"
      description="구분값(flag)에 따라 주문 전파와 저장, 만료 기준과 실행 조건이 달라진다."
      note="v9.7.1은 구분값이 256인 TWAP 하위 주문의 상태도 저장한다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="grid gap-px bg-border p-px md:grid-cols-4">
        {rows.map(([kind, flag, store, expiry]) => (
          <div className="min-w-0 bg-background p-4" key={kind}>
            <div className="flex items-center justify-between gap-2"><strong className="text-sm">{kind}</strong><span className="font-mono text-xs text-primary">{flag}</span></div>
            <p className="mt-3 break-keep text-xs font-bold">{store}</p>
            <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{expiry}</p>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}

export function AuthorityViz() {
  const rows = [
    ["로컬", "MemClob · 작업 대기열", "각 검증자", "다를 수 있음"],
    ["후보", "MsgProposedOperations", "이번 제안자", "검사 전"],
    ["합의", "확정 잔액과 포지션, 체결", "CometBFT와 앱", "정산 기준"],
    ["파생", "PostgreSQL 조회 장부", "Indexer", "재구성 가능"],
  ] as const;
  return (
    <VizFrame
      eyebrow="상태 소유권"
      title="주문 화면과 확정 장부는 어디서 달라질까?"
      description="단계마다 기록을 쓰는 목적과 보관 기간, 복구 방법이 다르다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
        {rows.map(([level, state, owner, property], index) => (
          <div key={level} className={`min-w-0 bg-background p-4 ${index === 2 ? "ring-2 ring-inset ring-primary" : ""}`}>
            <span className="font-mono text-xs font-black text-primary">0{index + 1} · {level}</span>
            <strong className="mt-3 block break-words text-xs leading-5 [overflow-wrap:anywhere]">{state}</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">관리 · {owner}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">성질 · {property}</p>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
