import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "요청 접수",
  "로그 제안",
  "과반 저장",
  "순서대로 적용",
  "응답 유실",
  "재시도 판별",
] as const;

const NOTES = [
  "클라이언트가 요청 식별자 r-17과 출금 3을 보낸다. 아직 로그에서 명령의 자리가 정해지지 않아 모든 복제본의 잔액은 10이다.",
  "리더가 r-17을 로그 42번의 후보로 적고 다른 복제본에 보낸다. 자기 로그에 썼다는 사실만으로 확정하거나 고객에게 성공을 알릴 수 없다.",
  "A와 B가 같은 임기와 번호, 명령을 복구할 수 있는 로그에 적어 과반을 채웠다. 이제 리더는 42번까지 확정됐음을 알 수 있다.",
  "각 복제본은 확정한 부분만 로그의 앞에서부터 적용한다. r-17의 결과 7도 요청 식별자와 함께 저장한다.",
  "로그와 결과를 확정했는데도 클라이언트에게 성공 응답이 닿지 않았다. 응답을 잃었다고 명령이 실패한 것은 아니다.",
  "클라이언트가 r-17을 다시 보내면 복제본은 저장해 둔 결과 7을 돌려준다. 출금 명령을 한 번 더 적용하지 않는다.",
] as const;

const CLIENT = [
  "r-17 전송",
  "응답 대기",
  "응답 대기",
  "응답 대기",
  "결과 모름",
  "7 확인",
] as const;

const REPLICAS = [
  ["상태 10 · 빈 슬롯", "상태 10 · 빈 슬롯", "상태 10 · 빈 슬롯"],
  ["42:r-17 · 제안", "42 · 수신 중", "42 · 수신 중"],
  ["42:r-17 · commit", "42:r-17 · 저장", "42 · 지연"],
  ["상태 7 · 적용", "상태 7 · 적용", "42:r-17 · 따라잡기"],
  ["결과 7 · 보존", "결과 7 · 보존", "상태 7 · 적용"],
  ["r-17 → 결과 7", "재실행 없음", "재실행 없음"],
] as const;

const LOG_STATE = [
  "아직 로그에 확정된 항목이 없다.",
  "42번에 쓸 후보를 정했다.",
  "로그 42번을 확정했다.",
  "commit 42 · applied 42",
  "응답이 사라져도 확정한 기록은 남는다.",
  "같은 요청 식별자로 기존 결과를 찾는다.",
] as const;

function replicaClass(active: number, index: number) {
  const highlighted =
    (active === 1 && index === 0) ||
    (active === 2 && index < 2) ||
    (active === 3 && index < 2) ||
    (active >= 4 && index <= 2);

  return `min-w-0 border px-2 py-2 transition-colors sm:px-4 sm:py-3 ${
    highlighted
      ? "border-primary/60 bg-primary/[0.06] text-foreground"
      : "border-border bg-background text-muted-foreground"
  }`;
}

export default function SMRRequestTraceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="한 요청 추적 · r-17"
      title="출금 3이 로그에 한 번만 들어가고, 응답 유실 뒤에도 다시 실행되지 않는 과정"
      description="잔액 10으로 시작하는 세 복제본에서 요청 하나를 따라가 보자. 저장과 확정, 적용과 응답은 서로 다른 사건이다."
      note="잔액과 로그 42번, 복제본 수는 설명을 위한 예다. 그림에서 과반을 세는 규칙은 참여자가 고정되고 중단 고장만 일어난다고 가정한다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-smr-scene={active}
        tabIndex={0}
        role="group"
        aria-label="상태 머신 복제 요청 r-17의 로그와 상태 변화"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-[5.6rem_minmax(0,1fr)] gap-2 md:grid-cols-[minmax(0,0.55fr)_minmax(0,1.7fr)] md:gap-3">
          <div className="border border-border bg-background p-2 sm:p-4">
            <p className="text-[9px] font-black text-primary sm:text-[10px]">클라이언트</p>
            <p className="mt-2 font-mono text-[10px] font-bold sm:mt-3 sm:text-xs">r-17</p>
            <p className="mt-1 break-keep text-xs font-bold sm:text-sm">출금 3</p>
            <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground sm:mt-3 sm:text-xs sm:leading-5">
              {CLIENT[active]}
            </p>
          </div>

          <div className="min-w-0 border border-border bg-background p-2 sm:p-4">
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2" aria-label="복제본별 로그와 상태">
              {(["A · 리더", "B · 복제본", "C · 복제본"] as const).map((label, index) => (
                <div key={label} className={replicaClass(active, index)}>
                  <p className="text-[9px] font-black text-primary sm:text-[10px]">{label}</p>
                  <p className="mt-1 break-keep text-[10px] font-bold leading-4 sm:mt-2 sm:text-sm sm:leading-5">
                    {REPLICAS[active][index]}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2 border-y border-border px-1 py-2 sm:mt-3 sm:px-2 sm:py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[9px] font-black text-primary sm:text-[10px]">결정된 로그 경계</span>
                <span className="font-mono text-[9px] text-muted-foreground sm:text-[11px]">
                  {active < 2 ? "commitIndex=41" : "commitIndex=42"}
                </span>
              </div>
              <p className="mt-1 break-keep text-[10px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">
                {LOG_STATE[active]}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-4 gap-px bg-border p-px text-center text-[9px] leading-4 sm:mt-4 sm:text-[11px] sm:leading-5">
          {[
            ["append", active >= 1],
            ["commit", active >= 2],
            ["apply", active >= 3],
            ["reply", active >= 5],
          ].map(([label, done]) => (
            <div key={String(label)} className={`min-w-0 bg-background px-1 py-2 ${done ? "text-foreground" : "text-muted-foreground"}`}>
              <strong className="block text-primary">{done ? "✓" : "·"}</strong>
              {label}
            </div>
          ))}
        </div>

        <div className="mt-2 border-l-2 border-primary/50 pl-3 sm:mt-4 sm:pl-4">
          <p className="text-[10px] font-black text-primary">
            {String(active + 1).padStart(2, "0")} · {SCENES[active]}
          </p>
          <p className="mt-1 min-h-20 break-keep text-xs leading-5 text-muted-foreground sm:min-h-12 sm:text-sm sm:leading-6">
            {NOTES[active]}
          </p>
        </div>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["접수", "제안", "과반", "적용", "유실", "재시도"]}
          playLabel="요청 흐름 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
