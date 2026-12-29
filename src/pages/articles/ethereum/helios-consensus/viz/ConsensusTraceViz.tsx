import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = ["전체 지도", "입력", "조건", "경로", "BLS", "적용"] as const;

const NOTES = [
  "헬리오스는 T0에 있던 위원회와 헤더를 기준으로 u-8193을 확인한다. 조건과 경로, BLS 검증을 통과한 뒤 적용 조건이 맞아야 이 예의 T1이 된다.",
  "T0에는 확정 슬롯 8,191과 현재 위원회 K0, 다음 위원회 K1이 있다. u-8193에서 서명 대상과 확정 헤더는 모두 슬롯 8,192에 속한다. 서명 슬롯은 8,193이다. 참여 비트 342개와 다음 위원회 K2도 들어 있다.",
  "현재 슬롯 8,200 ≥ 서명 슬롯 8,193 > 서명 대상 슬롯 8,192 ≥ 확정 슬롯 8,192다. 서명 기간은 1이고 T0에 K1이 있으므로 기간 0에서 다음 기간으로 이어진다.",
  "확정 헤더와 다음 위원회 K2가 서명 대상 헤더의 상태에 포함됐는지 두 경로를 따로 확인한다. 하나라도 틀리면 u-8193을 거절한다.",
  "기간 0의 K0와 달리 서명 기간 1을 맡은 K1에서 참여 비트가 1인 342칸의 공개 키를 모은다. 포크의 기준은 서명 슬롯에서 1을 뺀 8,192다. 포크 버전과 최초 루트가 들어간 도메인으로 서명 대상 루트를 만들어 집계 서명을 확인한다.",
  "342×3=1,026은 512×2=1,024 이상이고 확정 슬롯 8,192는 더 최근이다. 메모리의 T1에서 확정 헤더와 잠정 헤더가 8,192로 옮겨 갔다. 현재 위원회는 K1, 다음 위원회는 K2다.",
] as const;

type StageState = "idle" | "active" | "done";

function stageState(active: number, first: number, last = first): StageState {
  if (active < first) return "idle";
  if (active <= last) return "active";
  return "done";
}

function Stage({
  label,
  title,
  body,
  value,
  status,
}: {
  label: string;
  title: string;
  body: string;
  value: string;
  status: StageState;
}) {
  return (
    <div
      className={`min-w-0 border-l-2 px-3 py-3 ${
        status === "active"
          ? "border-primary bg-primary/[0.055]"
          : status === "done"
            ? "border-foreground/35 bg-background"
            : "border-border bg-background"
      }`}
    >
      <p className="font-mono text-xs font-black tracking-wide text-muted-foreground">{label}</p>
      <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-sm leading-5">{title}</strong>
      <p className="mt-1.5 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{body}</p>
      <p className={`mt-2 break-keep [overflow-wrap:anywhere] font-mono text-xs font-bold ${status === "idle" ? "text-muted-foreground" : "text-primary"}`}>
        {value}
      </p>
    </div>
  );
}

function Connector({ active, label }: { active: boolean; label: string }) {
  return (
    <div className={`flex items-center justify-center text-center ${active ? "text-primary" : "text-muted-foreground/55"}`}>
      <span className="font-mono text-base">→</span>
      <span className="sr-only">{label}</span>
    </div>
  );
}

export default function ConsensusTraceViz() {
  const scenes = useAnimatedScenes(LABELS.length, 8200, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="Consensus update · u-8193"
      title="T0을 기준으로 u-8193을 확인하고 T1으로 넘어간다"
      description="한 건을 따라가며 검증과 적용을 구분한다. 참여 비트 342개는 2/3 기준을 채운다. BLS 서명은 따로 확인한다."
      note="슬롯과 ID는 순서를 설명할 때 쓰는 예다. 루트와 공개 키, 서명은 실제 네트워크에서 측정한 값이 아니다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-consensus-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Update u-8193이 Store T0을 T1로 바꾸는 여섯 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-8 items-center justify-between border-b border-border px-1">
          <strong className="text-xs">{String(active + 1).padStart(2, "0")} · {LABELS[active]}</strong>
          <span className="font-mono text-xs text-muted-foreground">u-8193 · {active + 1}/6</span>
        </div>

        <div className="mt-3 hidden grid-cols-[minmax(0,1.05fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1.05fr)] items-stretch gap-px bg-border p-px md:grid">
          <Stage
            label="INPUT"
            title="T0 + u-8193"
            body="기존 저장 상태와 새 갱신 자료"
            value="T0: K0·K1 · U: 342 bits"
            status={stageState(active, 1)}
          />
          <Connector label="슬롯과 기간 검사" active={active >= 2} />
          <Stage
            label="CONTEXT"
            title="시간과 기간"
            body="8,200 ≥ 8,193 > 8,192"
            value={active >= 2 ? "K1 선택 가능" : "검사 대기"}
            status={stageState(active, 2)}
          />
          <Connector label="머클 경로 검사" active={active >= 3} />
          <Stage
            label="PROOF"
            title="확정 기록과 K2의 경로"
            body="두 값이 같은 상태에 있는지 확인"
            value={active >= 3 ? "BRANCH OK" : "검사 대기"}
            status={stageState(active, 3)}
          />
          <Connector label="집계 서명 검사" active={active >= 4} />
          <Stage
            label="SIGNATURE"
            title="K1 · BLS"
            body="공개 키 342개와 서명 대상 루트"
            value={active >= 4 ? "SIGNATURE OK" : "검사 대기"}
            status={stageState(active, 4)}
          />
          <Connector label="검증한 자료 적용" active={active >= 5} />
          <Stage
            label="LOCAL STATE"
            title="Store T1"
            body="확정 8,192 · 현재 K1 · 다음 K2"
            value={active >= 5 ? "T1 반영됨" : "T0 유지"}
            status={stageState(active, 5)}
          />
        </div>

        <ol className="mt-3 space-y-1 md:hidden">
          {[
            ["T0 + u-8193", "T0의 K0·K1과 자료의 342비트·K2"],
            ["Context", "시간 순서와 서명 기간 1을 확인해 K1 선택"],
            ["Merkle branch", "확정 헤더와 K2의 포함 여부 대조"],
            ["BLS", "K1의 참여 공개 키와 서명 대상 루트로 서명 확인"],
            ["Store T1", "2/3 이상 참여와 새 확정 기록을 확인해 K1·K2 반영"],
          ].map(([title, body], index) => {
            const scene = index + 1;
            return (
              <li
                key={title}
                className={`grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 border-l-2 px-2 py-2 ${
                  active === scene
                    ? "border-primary bg-primary/[0.055]"
                    : active > scene
                      ? "border-foreground/30"
                      : "border-border"
                }`}
              >
                <span className="font-mono text-xs font-black text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <strong className="block break-keep [overflow-wrap:anywhere] text-xs">{title}</strong>
                  <span className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{body}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-3 border-y border-border px-2 py-3 sm:px-4">
          <div className="flex items-center justify-between gap-3">
            <strong className="text-xs">현재 판정</strong>
            <span className="font-mono text-xs font-bold text-primary">{active < 5 ? "T0 UNCHANGED" : "T1 APPLIED"}</span>
          </div>
          <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:text-xs sm:leading-5">{NOTES[active]}</p>
        </div>

        <AnimatedSceneControls
          labels={LABELS}
          controlLabels={["지도", "입력", "조건", "경로", "BLS", "적용"]}
          active={active}
          playing={scenes.playing}
          reducedMotion={scenes.reducedMotion}
          setActive={scenes.setActive}
          setPlaying={scenes.setPlaying}
          playLabel="갱신 과정 재생"
        />
      </div>
      <StaticSceneList labels={LABELS} notes={NOTES} />
    </VizFrame>
  );
}
