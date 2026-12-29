import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "전체",
  "교체",
  "WAL",
  "전달",
  "되돌림",
  "적용",
  "완료",
  "정체",
  "복구",
] as const;

const NOTES = [
  "기준 체인이 103~105에서 103′~105′로 바뀐다. ExEx 관리자는 변경 내용을 보관하고 각 확장 기능으로 보낸다. 전달한 시점에는 바뀐 행을 아직 저장하지 않았을 수 있다.",
  "Reth는 ChainReorged에 이전 103~105와 새 103′~105′를 함께 담는다. 번호 105만 보내면 어느 갈래의 행을 지워야 할지 알 수 없다.",
  "블록체인 트리에서 온 알림은 선행 기록 로그인 WAL에 먼저 쓰고 공용 버퍼에 둔다. 처리 단계에서 온 알림 중 이미 최종 확정된 구간은 이 기록을 건너뛴다.",
  "관리자가 한 칸짜리 채널에 알림을 넣으면 Reth는 전달을 마쳤다고 본다. 확장 기능은 자기 데이터베이스의 트랜잭션을 아직 시작하지 않았을 수 있다.",
  "A가 이전 갈래의 105에서 103까지 거꾸로 지우고 공통 조상인 102로 돌아간다. B는 여전히 102에 있다.",
  "A는 103′부터 105′까지 새로 쓰고 바꾼 행과 ExExHead를 한 트랜잭션으로 저장한다. 그래야 처리를 마친 위치를 알릴 수 있다.",
  "FinishedHeight로 A는 105′, B는 102를 보고한다. 공통 완료 높이는 102다. 각 해시가 현재 갈래에 있고 최종 확정 높이가 104라면 WAL 정리 기준은 min(105, 102, 104) = 102다.",
  "B가 읽지 않으면 B의 채널이 찬다. B에 전달하지 못한 알림은 공용 버퍼에 남는다. 남은 용량이 0이 되면 send_async도 기다린다.",
  "B가 다시 시작하면 저장한 102를 확인해 103′~105′를 채운다. 그사이에 온 갈래 교체와 이후 구간의 알림도 이어서 받는다. B도 105′까지 저장하고 완료를 알렸다고 하자. 공통 높이는 105로 오르지만 확정 높이가 104라면 로그 정리 기준은 104다.",
] as const;

type NodeId = "canonical" | "manager" | "wal" | "channel" | "derived" | "finished";

const NODES: ReadonlyArray<{ id: NodeId; eyebrow: string; title: string; detail: string }> = [
  { id: "canonical", eyebrow: "입력", title: "기준 체인 변경", detail: "이전과 새 갈래" },
  { id: "manager", eyebrow: "제어", title: "ExEx 관리자", detail: "공용 버퍼" },
  { id: "wal", eyebrow: "복구", title: "알림 기록", detail: "트리에서 온 알림" },
  { id: "channel", eyebrow: "전달", title: "전용 채널", detail: "알림 1개씩" },
  { id: "derived", eyebrow: "반영", title: "행과 ExExHead", detail: "취소와 반영 후 저장" },
  { id: "finished", eyebrow: "진행", title: "FinishedHeight", detail: "위치 보고" },
];

const ACTIVE: ReadonlyArray<readonly NodeId[]> = [
  ["canonical", "manager", "wal", "channel", "derived", "finished"],
  ["canonical", "manager"],
  ["manager", "wal"],
  ["manager", "channel"],
  ["channel", "derived"],
  ["derived"],
  ["derived", "finished", "wal"],
  ["manager", "channel"],
  ["wal", "channel", "derived", "finished"],
];

const RECEIPTS = [
  ["흐름", "기준 체인 변경 → 관리자 → 확장 기능 → 완료 신호"],
  ["알림", "이전 103~105 · 새 103′~105′"],
  ["보존", "WAL 기록 · 버퍼 번호 N"],
  ["전달", "채널에 넣어도 저장은 아직일 수 있다."],
  ["A의 위치", "이전 105 → 102"],
  ["A의 위치", "102 → 105′ · 함께 저장"],
  ["WAL 정리", "min(A 105, B 102, 확정 104) = 102"],
  ["정체", "B의 채널이 참 → 남은 용량 0 → 전송 대기"],
  ["재시작", "102 확인 → 103′~105′ 채우기 → 대기분 전달"],
] as const;

const EXTENSION_STATE = [
  { a: "이전 105", b: "102", common: "미계산" },
  { a: "이전 105", b: "102", common: "갈래 교체 전" },
  { a: "이전 105", b: "102", common: "WAL 보관" },
  { a: "채널에 도착", b: "채널에 도착", common: "저장 전" },
  { a: "복귀 → 102", b: "102", common: "처리 중" },
  { a: "새 105′", b: "102", common: "B 대기" },
  { a: "105′ 보고", b: "102 보고", common: "102" },
  { a: "105′ 보고", b: "102에서 정체", common: "102" },
  { a: "105′ 보고", b: "105′까지 저장·보고", common: "105" },
] as const;

function FlowNode({
  node,
  selected,
  index,
}: {
  node: (typeof NODES)[number];
  selected: boolean;
  index: number;
}) {
  return (
    <div
      data-exex-node={node.id}
      data-active={selected ? "true" : "false"}
      className={`relative min-w-0 bg-background p-2.5 sm:p-4 ${selected ? "ring-2 ring-inset ring-primary" : "opacity-35"}`}
    >
      <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")} · {node.eyebrow}</span>
      <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-[11px] leading-4 sm:text-sm sm:leading-5">{node.title}</strong>
      <span className="mt-1 block break-keep text-[9px] leading-4 text-muted-foreground sm:text-[11px] sm:leading-5">{node.detail}</span>
      {index < NODES.length - 1 && index % 3 !== 2 ? (
        <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-1 text-primary sm:block">→</span>
      ) : null}
    </div>
  );
}

export default function RethExExFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10000, { loop: false });
  const active = scenes.active;
  const activeIds = new Set(ACTIVE[active]);

  return (
    <VizFrame
      eyebrow="기준 체인의 갈래 교체"
      title="알림 전달과 행 저장, 완료 보고를 구분한다"
      description="103~105가 103′~105′로 바뀌었다. 알림을 보관하는 곳부터 두 확장 기능이 처리를 마친 위치와 재시작까지 따라간다."
      note="Reth v2.8.1의 커밋 d763342f에서 알림과 관리자, WAL과 저장된 위치를 기준으로 알림을 받는 코드를 확인했다. 블록 이름은 갈래를 구분하려고 붙인 예시다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-exex-scene={active}
        tabIndex={0}
        role="group"
        aria-label="기준 체인이 바뀌어 확장 기능이 파생 자료를 고치는 아홉 장면"
        onKeyDown={scenes.onKeyDown}
        className="scroll-mt-20 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-9 gap-px bg-border p-px" aria-label="Reth ExEx의 아홉 장면">
          {SCENES.map((scene, index) => (
            <div key={scene} className={`min-w-0 bg-background px-0.5 py-2 text-center ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
            </div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px sm:mt-3" aria-label="기준 체인 변경부터 FinishedHeight까지">
          {NODES.map((node, index) => <FlowNode key={node.id} node={node} selected={activeIds.has(node.id)} index={index} />)}
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <div key={step} className="mt-2 grid grid-cols-3 gap-px bg-border p-px sm:mt-3" aria-label="두 ExEx의 현재 처리 위치">
              <div className="min-w-0 bg-background p-2 sm:p-3">
                <span className="text-[10px] font-bold text-muted-foreground">A · 검색 색인</span>
                <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-5 text-primary sm:text-sm">{EXTENSION_STATE[step].a}</strong>
              </div>
              <div className="min-w-0 bg-background p-2 sm:p-3">
                <span className="text-[10px] font-bold text-muted-foreground">B · 분석 자료</span>
                <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-5 text-primary sm:text-sm">{EXTENSION_STATE[step].b}</strong>
              </div>
              <div className="min-w-0 bg-background p-2 sm:p-3">
                <span className="text-[10px] font-bold text-muted-foreground">공통 완료 위치</span>
                <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-5 text-primary sm:text-sm">{EXTENSION_STATE[step].common}</strong>
              </div>
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <div key={step} className="mt-2 grid grid-cols-[0.7fr_1.3fr] gap-px bg-border p-px sm:mt-3">
              <div className="min-w-0 bg-background p-2 sm:p-3">
                <span className="text-[10px] font-bold text-muted-foreground">현재 장면</span>
                <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{SCENES[step]}</strong>
              </div>
              <div className="min-w-0 bg-background p-2 sm:p-3">
                <span className="text-[10px] font-bold text-muted-foreground">처리 결과</span>
                <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-5 text-primary sm:text-sm">{RECEIPTS[step][0]} · {RECEIPTS[step][1]}</strong>
              </div>
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => {
            const content = NOTES[step];
            return step === active
              ? <p key={step} data-scene-note className="mt-2 min-h-24 border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-24 border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["전체", "교체", "WAL", "전달", "되돌림", "적용", "완료", "정체", "복구"]}
          playLabel="재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]]:flex-nowrap [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:whitespace-nowrap [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
