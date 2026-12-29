import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["주소 발견", "식별자 계산", "요약 교환", "양방향 판정", "호환 피어 유지"] as const;

const NOTES = [
  "상대의 주소를 찾았다. 두 노드가 같은 첫 블록에서 출발해 같은 변경을 거쳤는지, 상대가 신뢰할 만한지는 아직 모른다.",
  "내 최신 높이는 12다. 내 노드는 5와 10을 모두 반영한다. 높이가 9인 상대는 5까지만 반영하고 다음 지점 10을 알린다.",
  "양쪽이 FORK_HASH와 FORK_NEXT를 교환한다. EIP-2124는 두 값을 RLP라는 형식으로 묶어 노드 탐색용 ENR에 넣거나 eth 연결 때 보내는 등 여러 방식을 허용한다.",
  "상대의 값은 내 노드가 예전에 쓰던 값이다. 상대도 자신이 아는 변경 지점 10을 반영하면 내 값을 얻는다. 양쪽 모두 동기화 위치가 다르다고 판단한다.",
  "호환성 검사는 통과했다. 이어서 통신 세션과 프로토콜을 점검하고 블록 헤더와 거래 실행 결과를 검증해야 한다.",
] as const;

const LOCAL_STATUS = [
  "주소 후보를 확인하는 중",
  "head 12 · H₁₀ · next 0",
  "(H₁₀, 0) 전송",
  "H₅는 과거의 값",
  "호환 가능 · 자료 검증은 별도",
] as const;

const REMOTE_STATUS = [
  "체인 이력은 아직 모름",
  "head 9 · H₅ · next 10",
  "(H₅, 10) 전송",
  "H₁₀은 10 이후의 값",
  "호환 가능 · 동기화 계속",
] as const;

function nodeClass(active: number, side: "local" | "remote") {
  const highlighted = active >= 1 || (active === 0 && side === "local");
  return `min-w-0 border px-2 py-2 transition-colors sm:px-5 sm:py-4 ${
    highlighted ? "border-primary/55 bg-primary/[0.055]" : "border-border bg-background"
  }`;
}

export default function ForkIdHandshakeTraceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4400, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="한 피어 연결 추적"
      title="높이 12와 높이 9가 서로를 받아들이는 과정"
      description="각자 아는 일정에 상대의 Fork ID를 대입해 본다."
      note="H₅와 H₁₀은 각각 5와 10까지 CRC32를 계산한 값을 나타낸다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-fork-id-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Fork ID를 이용한 피어 호환성 판정 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] items-stretch gap-1.5 sm:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] sm:gap-2">
          <div className={nodeClass(active, "local")}>
            <p className="text-xs font-black text-primary sm:text-xs">로컬 노드 A</p>
            <p className="mt-1 break-keep text-xs font-bold leading-4 sm:mt-2 sm:text-sm sm:leading-5">fork · 5 → 10</p>
            <p className="mt-1 min-h-10 break-keep font-mono text-xs leading-4 text-muted-foreground sm:mt-2 sm:min-h-12 sm:text-xs sm:leading-5">
              {LOCAL_STATUS[active]}
            </p>
          </div>

          <div className="flex min-h-0 items-center justify-center border-x border-border text-center">
            <span className={`text-xs font-bold transition-colors sm:text-xs ${active >= 2 ? "text-primary" : "text-muted-foreground"}`}>
              {active < 2 ? "발견" : active === 2 ? "교환" : active === 3 ? "검증" : "유지"}
            </span>
          </div>

          <div className={nodeClass(active, "remote")}>
            <p className="text-xs font-black text-primary sm:text-xs">원격 노드 B</p>
            <p className="mt-1 break-keep text-xs font-bold leading-4 sm:mt-2 sm:text-sm sm:leading-5">fork · 5 → 10</p>
            <p className="mt-1 min-h-10 break-keep font-mono text-xs leading-4 text-muted-foreground sm:mt-2 sm:min-h-12 sm:text-xs sm:leading-5">
              {REMOTE_STATUS[active]}
            </p>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px text-center text-xs leading-4 sm:mt-4 sm:text-[11px] sm:leading-5">
          {[
            ["같은 첫 블록", active >= 1],
            ["알려진 일정으로 설명", active >= 3],
            ["자료 유효성", false],
          ].map(([label, done], index) => (
            <div key={String(label)} className={`min-w-0 bg-background px-1 py-2 ${done ? "text-foreground" : "text-muted-foreground"}`}>
              <strong className="block text-primary">{done ? "✓" : index === 2 && active === 4 ? "다음" : "·"}</strong>
              {label}
            </div>
          ))}
        </div>

        <div className="mt-2 border-l-2 border-primary/50 pl-3 sm:mt-4 sm:pl-4">
          <p className="text-xs font-black text-primary">
            {String(active + 1).padStart(2, "0")} · {SCENES[active]}
          </p>
          <p className="mt-1 min-h-24 break-keep text-xs leading-5 text-muted-foreground sm:min-h-16 sm:text-sm sm:leading-6">
            {NOTES[active]}
          </p>
        </div>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["발견", "계산", "교환", "판정", "유지"]}
          playLabel="호환성 판정 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
