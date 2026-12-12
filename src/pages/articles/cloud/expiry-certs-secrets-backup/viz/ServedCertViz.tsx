import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case의 47일 인증서를 31일째 갱신한다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 31일째 파일 47일 vs 서빙 16일, 33일째 파일 45일 vs 서빙 14일(경고),
 * 다시 읽은 뒤 서빙 45일. 경고 14일·긴급 7일은 가정.
 */
const LIFE = 47;
const WARN = 14;
const CRIT = 7;

type Reading = { days: number; tone: "ok" | "warn" };
type Scene = { label: string; day: number; file: Reading; served: Reading; verdict: string };

const SCENES: readonly Scene[] = [
  {
    label: "0일째 발급",
    day: 0,
    file: { days: 47, tone: "ok" },
    served: { days: 47, tone: "ok" },
    verdict: "파일과 서빙 인증서가 같습니다",
  },
  {
    label: "31일째 갱신 성공",
    day: 31,
    file: { days: 47, tone: "ok" },
    served: { days: 16, tone: "ok" },
    verdict: "파일은 새것, 서빙은 옛것 · 아직 경고선 위",
  },
  {
    label: "33일째 경고",
    day: 33,
    file: { days: 45, tone: "ok" },
    served: { days: 14, tone: "warn" },
    verdict: "바깥 측정만 14일에 닿아 경고",
  },
  {
    label: "다시 읽은 뒤",
    day: 33,
    file: { days: 45, tone: "ok" },
    served: { days: 45, tone: "ok" },
    verdict: "두 값이 다시 같아지고 경고가 풀림",
  },
];

const NOTES = [
  "0일째 인증서를 발급하고 웹 서버가 그 파일을 읽었습니다. 디스크의 파일과 실제로 내보내는 인증서가 같으므로 어느 쪽을 재도 47일입니다.",
  "31일째 도메인을 다시 검증하고 새 파일을 썼습니다. 그런데 배포 훅이 빠져 웹 서버는 옛 인증서를 계속 내보냅니다. 파일은 47일, 서빙은 16일입니다.",
  "이틀 뒤 서빙 인증서의 남은 기간이 경고선 14일에 닿습니다. 파일 날짜를 보는 감시는 45일이라 조용하고, 바깥 probe만 울립니다.",
  "웹 서버를 다시 읽게 하자 서빙 인증서도 31일째 발급한 새것이 되어 45일이 남습니다. 두 값이 같아져야 갱신이 끝난 것입니다.",
] as const;

function DaysBar({ name, reading }: { name: string; reading: Reading }) {
  const width = (reading.days / LIFE) * 100;
  const fill = reading.tone === "warn" ? "bg-[#b45309]" : "bg-primary/70";
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">{name}</span>
        <span className="tabular-nums text-muted-foreground">
          {reading.days}일 남음{reading.tone === "warn" ? " · 경고" : ""}
        </span>
      </div>
      <div className="relative mt-2 h-7 border border-border bg-background">
        <div className={`h-full ${fill}`} style={{ width: `${width}%` }} />
        {[CRIT, WARN].map((line) => (
          <span
            key={line}
            className="absolute top-0 h-full border-l border-dashed border-foreground/50"
            style={{ left: `${(line / LIFE) * 100}%` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
        <span className="absolute -translate-x-full pr-1" style={{ left: `${(CRIT / LIFE) * 100}%` }}>
          긴급 {CRIT}
        </span>
        <span className="absolute pl-1" style={{ left: `${(WARN / LIFE) * 100}%` }}>
          경고 {WARN}
        </span>
      </div>
    </div>
  );
}

export default function ServedCertViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="47일 인증서 한 장, 측정 두 가지"
      title="갱신이 끝났는지는 파일이 아니라 실제로 내보내는 인증서로 판정합니다"
      description="31일째 갱신은 수명의 2/3 규칙입니다. 배포 훅 누락과 경고 14일·긴급 7일은 계산을 보이려고 정한 값입니다(가정)."
      note="막대 길이는 남은 일수를 47일에 견준 것입니다. 체인 안 중간 인증서의 만료는 단순화해 뺐습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="디스크의 인증서 파일과 서빙 중인 인증서의 남은 기간이 갈리는 과정"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">
                {labels[index]} · <span className="tabular-nums">{s.day}일째</span>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <DaysBar name="디스크의 인증서 파일" reading={s.file} />
                <DaysBar name="바깥에서 잰 서빙 인증서" reading={s.served} />
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.served.tone === "warn" ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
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
