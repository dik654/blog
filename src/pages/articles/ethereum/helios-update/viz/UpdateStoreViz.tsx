import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "전체 전이",
  "검증 결과",
  "후보 저장",
  "잠정 헤더",
  "확정 헤더",
  "위원회",
  "적용 후 T1",
] as const;

const NOTES = [
  "앞에서 검증을 마친 u-8193을 받았다. T0에 있던 값 가운데 어떤 항목이 어느 조건에서 바뀌는지 따라간다.",
  "서명 대상과 확정 헤더의 슬롯은 8,192, 서명 슬롯은 8,193이다. 참여 수는 342/512이고 다음 위원회는 K2다. 이미 검증한 값이다.",
  "best_valid_update가 비어 있어 u-8193을 남긴다. 참여 최댓값은 max(400,342)=400이다. 확정 기록을 갱신하지 못해도 장기 정체를 판단할 때 후보가 남아 있을 수 있다.",
  "안전 기준은 max(380,400)/2=200이다. 342>200이고 서명 대상 슬롯 8,192가 잠정 슬롯 8,191보다 크므로 잠정 헤더가 먼저 바뀐다.",
  "342×3=1,026≥512×2=1,024이고 새 확정 슬롯 8,192>8,191도 맞는다. 적용 조건을 충족한다. 2/3 기준은 잠정 헤더에 쓰는 조건과 다르다.",
  "확정 슬롯이 속한 기간이 0에서 1로 넘어간다. K1이 현재 자리에, 검증한 K2가 다음 자리에 들어간다. 이전 참여 최댓값은 400으로, 현재 값은 0으로 바뀐다.",
  "확정 헤더와 잠정 헤더는 8,192, 현재 위원회와 다음 위원회는 K1과 K2다. 8,192는 에포크의 시작이라 체크포인트 루트를 돌려준다. best_valid_update는 다시 빈다. 메모리에서 일어난 변화다.",
] as const;

type StageState = "idle" | "active" | "done";

function state(active: number, scene: number): StageState {
  if (active < scene) return "idle";
  if (active === scene) return "active";
  return "done";
}

function Cell({
  label,
  title,
  before,
  after,
  status,
}: {
  label: string;
  title: string;
  before: string;
  after: string;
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
      <p className="font-mono text-xs font-black tracking-wide text-muted-foreground">
        {label}
      </p>
      <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-sm leading-5">
        {title}
      </strong>
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 font-mono text-xs leading-4">
        <span className="min-w-0 break-words text-muted-foreground">{before}</span>
        <span aria-hidden className={status === "idle" ? "text-muted-foreground/50" : "text-primary"}>
          →
        </span>
        <span className={`min-w-0 break-words text-right font-bold ${status === "idle" ? "text-muted-foreground" : "text-primary"}`}>
          {status === "idle" ? "대기" : after}
        </span>
      </div>
    </div>
  );
}

function Decision({
  active,
  label,
  expression,
  result,
}: {
  active: boolean;
  label: string;
  expression: string;
  result: string;
}) {
  return (
    <div className={`border px-3 py-3 ${active ? "border-primary bg-primary/[0.045]" : "border-border bg-background"}`}>
      <p className="text-xs font-bold text-muted-foreground">{label}</p>
      <p className="mt-1 break-words font-mono text-xs leading-4">{expression}</p>
      <p className={`mt-2 text-xs font-black ${active ? "text-primary" : "text-muted-foreground"}`}>
        {active ? result : "판정 대기"}
      </p>
    </div>
  );
}

function CompactLine({
  label,
  before,
  after,
  emphasized = false,
}: {
  label: string;
  before: string;
  after: string;
  emphasized?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 border-l-2 px-2 py-2 ${
        emphasized
          ? "border-primary bg-primary/[0.055]"
          : "border-border bg-background"
      }`}
    >
      <strong className="break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">
        {label}
      </strong>
      <span className="min-w-0 break-words text-right font-mono text-xs leading-4">
        {before}
      </span>
      <span aria-hidden className={emphasized ? "text-primary" : "text-muted-foreground"}>
        →
      </span>
      <span
        className={`min-w-0 break-words font-mono text-xs font-bold leading-4 ${
          emphasized ? "text-primary" : "text-foreground"
        }`}
      >
        {after}
      </span>
    </div>
  );
}

function CompactScene({ active }: { active: number }) {
  if (active === 0) {
    return (
      <div className="grid gap-2">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2">
          <div className="border-l-2 border-foreground/40 px-3 py-3">
            <p className="font-mono text-xs font-black text-muted-foreground">STORE T0</p>
            <p className="mt-1 text-xs font-bold">슬롯 8,191</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">K0/K1 · 380/400</p>
          </div>
          <span aria-hidden className="self-center text-primary">→</span>
          <div className="border-l-2 border-primary bg-primary/[0.055] px-3 py-3">
            <p className="font-mono text-xs font-black text-muted-foreground">STORE T1</p>
            <p className="mt-1 text-xs font-bold">슬롯 8,192</p>
            <p className="mt-1 font-mono text-xs text-primary">K1/K2 · checkpoint</p>
          </div>
        </div>
        <p className="border-t border-border px-2 pt-2 text-xs leading-4 text-muted-foreground">
          후보를 남긴 뒤 잠정 헤더와 확정 헤더를 확인하고 위원회를 교체한다.
        </p>
      </div>
    );
  }

  if (active === 1) {
    return (
      <div className="grid gap-2">
        <div className="border-l-2 border-foreground/40 px-3 py-3">
          <p className="font-mono text-xs font-black text-muted-foreground">STORE T0</p>
          <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold">finalized 8,191 · K0/K1 · max 380/400</p>
        </div>
        <div className="border-l-2 border-primary bg-primary/[0.055] px-3 py-3">
          <p className="font-mono text-xs font-black text-muted-foreground">VERIFIED UPDATE</p>
          <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold">u-8193 · attested 8,192 · 342/512 · K2</p>
        </div>
      </div>
    );
  }

  if (active === 2) {
    return (
      <div className="grid gap-1.5">
        <CompactLine label="후보" before="None" after="u-8193" emphasized />
        <CompactLine label="현재 최대" before="400" after="max(400,342)=400" emphasized />
        <p className="px-2 pt-1 text-xs leading-4 text-muted-foreground">
          지금 확정하지 못해도 장기 정체 여부를 판단할 때 볼 후보를 남긴다.
        </p>
      </div>
    );
  }

  if (active === 3) {
    return (
      <div className="grid gap-2">
        <div className="border border-primary bg-primary/[0.045] px-3 py-3">
          <p className="text-xs font-bold text-muted-foreground">잠정 헤더 조건</p>
          <p className="mt-1 font-mono text-xs font-bold">342 &gt; max(380,400)/2 = 200</p>
        </div>
        <CompactLine label="잠정값" before="슬롯 8,191" after="슬롯 8,192" emphasized />
      </div>
    );
  }

  if (active === 4) {
    return (
      <div className="grid gap-2">
        <div className="border border-primary bg-primary/[0.045] px-3 py-3">
          <p className="text-xs font-bold text-muted-foreground">확정 기록 적용 조건</p>
          <p className="mt-1 font-mono text-xs font-bold">342×3 = 1,026 ≥ 512×2 = 1,024</p>
        </div>
        <CompactLine label="확정값" before="슬롯 8,191" after="슬롯 8,192" emphasized />
      </div>
    );
  }

  if (active === 5) {
    return (
      <div className="grid gap-1.5">
        <p className="border-l-2 border-primary bg-primary/[0.055] px-3 py-2 font-mono text-xs font-bold">
          period(finalized)=1 = period(store)+1
        </p>
        <CompactLine label="현재 위원회" before="K0" after="K1" emphasized />
        <CompactLine label="다음 위원회" before="K1" after="K2" emphasized />
        <CompactLine label="참여 최대" before="현재 400" after="이전 400 · 현재 0" />
      </div>
    );
  }

  return (
    <div className="grid gap-1.5">
      <CompactLine label="헤더" before="8,191" after="8,192" emphasized />
      <CompactLine label="위원회" before="K0/K1" after="K1/K2" emphasized />
      <CompactLine label="후보" before="u-8193" after="없음 · 적용 완료" />
      <CompactLine label="출력" before="없음" after="체크포인트 루트" emphasized />
    </div>
  );
}

export default function UpdateStoreViz() {
  const scenes = useAnimatedScenes(LABELS.length, 8800, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="Store transition · T0 → T1"
      title="u-8193을 적용할 때 값마다 바뀌는 조건이 다르다"
      description="앞에서 확인한 갱신 자료를 받아 후보를 남긴다. 잠정 헤더와 확정 헤더의 갱신, 위원회 교체, 체크포인트 반환을 같은 메모리에서 따라간다."
      note="슬롯과 위원회 ID, 이전과 현재의 참여 최댓값은 가정이다. 실제 네트워크에서 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-update-store-scene={active}
        tabIndex={0}
        role="group"
        aria-label="검증된 u-8193이 Store T0을 T1으로 바꾸는 일곱 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-8 items-center justify-between border-b border-border px-1">
          <strong className="text-xs">
            {String(active + 1).padStart(2, "0")} · {LABELS[active]}
          </strong>
          <span className="font-mono text-xs text-muted-foreground">
            u-8193 · {active + 1}/7
          </span>
        </div>

        <div className="mt-3 hidden gap-3 xl:grid xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="grid gap-3">
            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <div className={active === 1 ? "bg-primary/[0.055] px-3 py-3" : "bg-background px-3 py-3"}>
                <p className="font-mono text-xs font-black text-muted-foreground">STORE T0</p>
                <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold">8191 · K0/K1 · max 380/400</p>
              </div>
              <div className={active === 1 ? "bg-primary/[0.055] px-3 py-3" : "bg-background px-3 py-3"}>
                <p className="font-mono text-xs font-black text-muted-foreground">VERIFIED UPDATE</p>
                <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold">u-8193 · 342 bits · K2</p>
              </div>
            </div>
            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <Cell
                label="CANDIDATE"
                title="best_valid_update"
                before="None"
                after={active >= 6 ? "없음 · 적용 완료" : "u-8193"}
                status={state(active, 2)}
              />
              <Cell
                label="PARTICIPATION"
                title="current max"
                before="400"
                after={active >= 5 ? "0 · 이전=400" : "max(400,342)=400"}
                status={state(active, 2)}
              />
              <Cell label="FAST HEAD" title="optimistic header" before="슬롯 8,191" after="슬롯 8,192" status={state(active, 3)} />
              <Cell label="STRONG HEAD" title="finalized header" before="슬롯 8,191" after="슬롯 8,192" status={state(active, 4)} />
              <Cell label="SIGNER SET" title="current committee" before="K0" after="K1" status={state(active, 5)} />
              <Cell label="NEXT SET" title="next committee" before="K1" after="K2" status={state(active, 5)} />
            </div>
          </div>

          <div className="grid gap-2">
            <Decision
              active={active >= 3}
              label="잠정 헤더 조건"
              expression="342 > max(380,400)/2 = 200"
              result="서명 대상 8,192 적용"
            />
            <Decision
              active={active >= 4}
              label="확정 기록 적용 조건"
              expression="342×3 = 1,026 ≥ 1,024 · 확정 슬롯이 더 최근"
              result="확정 기록 적용"
            />
            <Decision
              active={active >= 5}
              label="위원회 교체 조건"
              expression="period(finalized)=1 = period(store)+1"
              result="K1 → current · K2 → next"
            />
          </div>
        </div>

        <div className="mt-3 xl:hidden">
          <CompactScene active={active} />
        </div>

        <div className="mt-3 border-y border-border px-2 py-3 sm:px-4">
          <div className="flex items-center justify-between gap-3">
            <strong className="text-xs">현재 결과</strong>
            <span className="font-mono text-xs font-bold text-primary">
              {active < 6 ? "T0 TRANSITIONING" : "T1 + CHECKPOINT"}
            </span>
          </div>
          <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:text-xs sm:leading-5">
            {NOTES[active]}
          </p>
        </div>

        <AnimatedSceneControls
          labels={LABELS}
          controlLabels={["지도", "입력", "후보", "잠정값", "확정값", "교대", "결과"]}
          active={active}
          playing={scenes.playing}
          reducedMotion={scenes.reducedMotion}
          setActive={scenes.setActive}
          setPlaying={scenes.setPlaying}
          playLabel="재생"
          className="sm:[&_button]:!min-w-0"
        />
      </div>
      <StaticSceneList labels={LABELS} notes={NOTES} />
    </VizFrame>
  );
}
