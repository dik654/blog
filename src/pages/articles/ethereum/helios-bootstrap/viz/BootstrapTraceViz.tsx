import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = ["전체 지도", "체크포인트", "응답", "헤더 대조", "위원회 대조", "결과 공개"] as const;

const NOTES = [
  "초기화 시도 b-17은 신뢰하기로 한 체크포인트 C에서 시작한다. RPC가 보낸 헤더 H, 위원회 K와 경로 B를 두 가지 기준으로 확인해야 첫 저장 상태(LightClientStore) S1을 공개한다.",
  "네트워크와 체크포인트 C를 고정한다. 접속점을 바꿔도 b-17에서 C는 유지한다. C′를 사용하려면 신뢰할 출발점을 새로 정해야 한다.",
  "합의 RPC가 C를 기준으로 초기화 응답을 돌려준다. H와 K, B를 읽었다고 해서 검증까지 끝난 것은 아니다.",
  "헤더 H의 트리 루트를 C와 대조한다. 구현은 위원회 검사 결과를 미리 계산해 두지만 오류를 돌려줄 때는 헤더 불일치부터 확인한다.",
  "HTR(K)와 경로 B를 포크별 일반화 인덱스 순서로 확인한다. 마지막 값이 헤더 H의 상태 루트 R과 맞아야 K가 그 상태에 속한다고 판정한다.",
  "두 검사를 모두 통과하면 확정 헤더와 잠정 헤더에 같은 H를 쓰고 현재 위원회 K를 S1에 넣는다. 실패하면 이전 상태를 유지한다.",
] as const;

type StageState = "idle" | "active" | "done";

function state(active: number, first: number, last = first): StageState {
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
    <div className={`min-w-0 border-l-2 px-3 py-3 ${status === "active" ? "border-primary bg-primary/[0.055]" : status === "done" ? "border-foreground/35 bg-background" : "border-border bg-background"}`}>
      <p className="font-mono text-xs font-black tracking-wide text-muted-foreground">{label}</p>
      <strong className="mt-1.5 block [overflow-wrap:anywhere] text-sm leading-5">{title}</strong>
      <p className="mt-1.5 [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{body}</p>
      <p className={`mt-2 [overflow-wrap:anywhere] font-mono text-xs font-bold ${status === "idle" ? "text-muted-foreground" : "text-primary"}`}>{value}</p>
    </div>
  );
}

function Connector({ label, active }: { label: string; active: boolean }) {
  return (
    <div className={`flex items-center justify-center text-center ${active ? "text-primary" : "text-muted-foreground/55"}`}>
      <span className="font-mono text-base">→</span>
      <span className="sr-only">{label}</span>
    </div>
  );
}

export default function BootstrapTraceViz() {
  const scenes = useAnimatedScenes(LABELS.length, 7600, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="초기화 시도 b-17"
      title="C를 고정하고 H와 K를 검증한 뒤 저장 상태 S1을 만든다"
      description="한 번의 시도에서 응답을 읽을 때와 신뢰하는 상태를 바꿀 때를 구분한다."
      note="C, H, K, B, R, S1은 한 사례를 추적하기 위한 이름이다. 실제 루트와 공개 키 값은 생략했다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-bootstrap-scene={active}
        tabIndex={0}
        role="group"
        aria-label="체크포인트 C에서 검증된 LightClientStore S1까지 이어지는 여섯 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-8 items-center justify-between border-b border-border px-1">
          <strong className="text-xs">{String(active + 1).padStart(2, "0")} · {LABELS[active]}</strong>
          <span className="font-mono text-xs text-muted-foreground">b-17 · {active + 1}/6</span>
        </div>

        <div className="mt-3 hidden grid-cols-[minmax(0,1fr)_2rem_minmax(0,1.1fr)_2rem_minmax(0,1.15fr)_2rem_minmax(0,1fr)] items-stretch gap-px bg-border p-px md:grid">
          <Stage label="신뢰 기준" title="체크포인트 C" body="네트워크와 시작 루트" value="mainnet · C" status={state(active, 1)} />
          <Connector label="C로 요청" active={active >= 1} />
          <Stage label="검증 전 응답" title="초기 응답 H·K·B" body="헤더와 위원회, 머클 경로" value="GET bootstrap(C)" status={state(active, 2)} />
          <Connector label="두 검증" active={active >= 3} />
          <Stage label="판정" title="헤더와 경로 대조" body="HTR(H)=C, Fold(HTR(K),B)=R" value={active >= 4 ? "두 검사 통과" : "검사 대기"} status={state(active, 3, 4)} />
          <Connector label="교체" active={active >= 5} />
          <Stage label="저장 상태" title="Store S1" body="확정 헤더 H와 현재 위원회 K" value={active >= 5 ? "S1 공개" : "기존 상태 유지"} status={state(active, 5)} />
        </div>

        <ol className="mt-3 space-y-1 md:hidden">
          {[
            ["체크포인트 C", "네트워크와 신뢰한 루트를 b-17에 고정"],
            ["초기 응답 H·K·B", "C를 기준으로 받았고 아직 검증하지 않은 응답"],
            ["헤더 검사", "HTR(H)가 C와 같은지 확인"],
            ["위원회 검사", "HTR(K)와 B로 얻은 값을 헤더의 상태 루트 R에 대조"],
            ["Store S1", "두 검사를 통과한 H와 K만 함께 공개"],
          ].map(([title, body], index) => {
            const scene = index === 0 ? 1 : index === 1 ? 2 : index === 2 ? 3 : index === 3 ? 4 : 5;
            return (
              <li key={title} className={`grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 border-l-2 px-2 py-2 ${active === scene ? "border-primary bg-primary/[0.055]" : active > scene ? "border-foreground/30" : "border-border"}`}>
                <span className="font-mono text-xs font-black text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0"><strong className="block [overflow-wrap:anywhere] text-xs">{title}</strong><span className="mt-1 block [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{body}</span></span>
              </li>
            );
          })}
        </ol>

        <div className="mt-3 border-y border-border px-2 py-3 sm:px-4">
          <div className="flex items-center justify-between gap-3">
            <strong className="text-xs">현재 판정</strong>
            <span className="font-mono text-xs font-bold text-primary">{active < 5 ? "검증 전·중" : "STORE READY"}</span>
          </div>
          <p className="mt-1 [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:text-xs sm:leading-5">{NOTES[active]}</p>
        </div>

        <AnimatedSceneControls
          labels={LABELS}
          controlLabels={["지도", "C", "응답", "헤더", "위원회", "저장"]}
          active={active}
          playing={scenes.playing}
          reducedMotion={scenes.reducedMotion}
          setActive={scenes.setActive}
          setPlaying={scenes.setPlaying}
          playLabel="부트스트랩 재생"
        />
      </div>
      <StaticSceneList labels={LABELS} notes={NOTES} />
    </VizFrame>
  );
}
