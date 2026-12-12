import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 인증서 한 장의 수명과 갱신 시점을 0~90일 축에 놓는다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 90일 + 60일 고정 → 여유 30일, 47일 + 60일 고정 → 13일 만료,
 * 47일 × 2/3 → 31일째 갱신·여유 16일, 30일 경고선 → 17일째부터 헛경보.
 */
const AXIS = 90;

type Scene = {
  label: string;
  life: number;
  renew: number;
  warnFrom?: number;
  verdict: string;
  ok: boolean;
};

const SCENES: readonly Scene[] = [
  { label: "90일 인증서, 60일 고정", life: 90, renew: 60, verdict: "60일째 갱신 · 옛 인증서 30일 남음", ok: true },
  { label: "47일 인증서, 60일 고정", life: 47, renew: 60, verdict: "47일째 만료 · 60일째까지 13일 동안 만료 상태", ok: false },
  { label: "47일 인증서, 2/3 지점", life: 47, renew: 31, verdict: "31일째 갱신 · 16일 여유", ok: true },
  { label: "30일 경고선을 그대로 두면", life: 47, renew: 31, warnFrom: 17, verdict: "17일째부터 31일째까지 매번 헛경보", ok: false },
];

const NOTES = [
  "지금까지의 90일 인증서입니다. 60일째 갱신 작업이 돌 때 옛 인증서가 아직 30일 남아 있어, 한두 번 실패해도 다시 시도할 시간이 있습니다.",
  "같은 작업이 47일 인증서를 만났습니다. 47일째 만료된 뒤에도 작업은 60일째에야 돌므로 그 사이 13일 동안 만료된 인증서가 나갑니다.",
  "갱신 시점을 수명의 2/3로 바꾸면 47일 인증서는 31일째쯤 갱신되고 16일의 여유가 남습니다. 수명이 줄어도 비율은 같습니다.",
  "갱신은 고쳤는데 남은 기간 30일 경고는 그대로입니다. 발급 17일 뒤부터 갱신 전까지 아무 이상 없이 울려 경고가 소음이 됩니다.",
] as const;

const TICKS = [0, 30, 60, 90] as const;

function pos(day: number) {
  return `${(Math.min(day, AXIS) / AXIS) * 100}%`;
}

function Timeline({ s }: { s: Scene }) {
  const expiredFrom = s.renew > s.life ? s.life : null;
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">인증서 수명 {s.life}일</span>
        <span className="tabular-nums text-muted-foreground">갱신 {s.renew}일째</span>
      </div>
      <div className="relative mt-2 h-8 border border-border bg-background">
        <div className="absolute top-0 h-full bg-primary/60" style={{ left: 0, width: pos(s.life) }} />
        {expiredFrom !== null && (
          <div
            className="absolute top-0 h-full bg-[#b45309]/70"
            style={{ left: pos(expiredFrom), width: `${((s.renew - expiredFrom) / AXIS) * 100}%` }}
          />
        )}
        {s.warnFrom !== undefined && (
          <div
            className="absolute top-0 h-full border-x border-[#b45309] bg-[#b45309]/25"
            style={{ left: pos(s.warnFrom), width: `${((s.renew - s.warnFrom) / AXIS) * 100}%` }}
          />
        )}
        <span
          className="absolute top-0 h-full border-l-2 border-foreground"
          style={{ left: pos(s.renew) }}
          aria-hidden="true"
        />
      </div>
      <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
        {TICKS.map((t) => (
          <span key={t} className="absolute -translate-x-1/2 tabular-nums" style={{ left: pos(t) }}>
            {t}일
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 bg-primary/60" aria-hidden="true" />
          유효
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 bg-[#b45309]/70" aria-hidden="true" />
          만료 상태
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 bg-[#b45309]/25" aria-hidden="true" />
          헛경보
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-0 border-l-2 border-foreground" aria-hidden="true" />
          갱신 작업
        </span>
      </div>
    </div>
  );
}

export default function CertCycleViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="인증서 한 장, 갱신 작업 하나"
      title="갱신 시점을 날짜로 고정하면 수명이 줄어드는 날 공백이 생깁니다"
      description="60일 고정 주기는 계산을 보이려고 정한 값입니다(가정). 47일은 2029-03-15부터 공개 인증서의 최대 수명입니다."
      note="갱신은 시도하면 성공한다고 단순화했습니다. 실패와 다시 읽기 누락은 6절에서 따라갑니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="인증서 수명과 갱신 시점이 바뀔 때 만료 구간과 헛경보 구간이 어떻게 생기는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <Timeline s={s} />
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.ok ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
                }`}
              >
                {s.verdict}
              </p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
