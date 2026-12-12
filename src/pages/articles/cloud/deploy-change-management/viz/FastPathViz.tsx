import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 2절의 네 걸음(만든다 · 일부에게 먼저 · 떼어 지켜본다 · 넓히거나 되돌린다)에
 * 공개 사후 분석의 변경을 겹쳐, 어느 걸음을 건너뛰었는지 장면마다 하나씩 보인다.
 * 사건 숫자는 리서치 노트 02 §4.2 표(공식 사후 분석·조사 보도)와 같다.
 */
type Step = "taken" | "skipped";
type Scene = {
  label: string;
  changed: string;
  steps: readonly [Step, Step, Step, Step];
  speed: string;
  impact: string;
};

const STEP_NAMES = ["만든다", "일부에게 먼저", "떼어 지켜본다", "넓히거나 되돌린다"] as const;

const SCENES: readonly Scene[] = [
  {
    label: "Cloudflare 2019",
    changed: "공격 차단 규칙 1개(정규식)",
    steps: ["taken", "skipped", "skipped", "skipped"],
    speed: "전 세계 수 초",
    impact: "CPU 거의 100%, 502 오류 약 27분",
  },
  {
    label: "CrowdStrike 2024",
    changed: "보안 센서용 콘텐츠 파일",
    steps: ["taken", "skipped", "skipped", "skipped"],
    speed: "온라인인 모든 호스트",
    impact: "윈도 기기 약 850만 대 부팅 실패",
  },
  {
    label: "Google Cloud 2025",
    changed: "할당량 정책 데이터(빈 필드)",
    steps: ["taken", "skipped", "skipped", "skipped"],
    speed: "수 초, 전 리전 복제",
    impact: "외부 API 503, 한 리전 복구 약 2시간 40분",
  },
  {
    label: "Cloudflare 2025-11",
    changed: "DB 권한 → 봇 판별 파일 2배",
    steps: ["taken", "skipped", "skipped", "skipped"],
    speed: "5분 주기로 전체 네트워크",
    impact: "핵심 트래픽 5xx, 주 영향 약 3시간",
  },
  {
    label: "KT 2021",
    changed: "라우터 교체 중 설정 명령(exit 누락)",
    steps: ["taken", "skipped", "skipped", "skipped"],
    speed: "수 분, 전국",
    impact: "전국 유·무선 인터넷 약 89분",
  },
  {
    label: "코드 배포",
    changed: "애플리케이션 새 버전",
    steps: ["taken", "taken", "taken", "taken"],
    speed: "단계마다 굽는 시간",
    impact: "결함은 첫 단계 비율에서 멈춤",
  },
];

const NOTES = [
  "규칙 변경은 위협에 빨리 대응하려고 절차상 전역 배포가 허용돼 있었습니다. 관찰만 하는 모드였는데도 규칙은 실제로 실행됐습니다.",
  "센서 코드는 단계 배포와 고객 버전 정책을 탔지만 콘텐츠는 아니었습니다. 검증기는 입력 21개를, 센서는 20개를 가정했습니다.",
  "코드는 5월 29일에 리전별로 천천히 나갔지만, 문제 경로는 6월 12일 정책 데이터가 들어와서야 실행됐습니다. 정책 데이터는 수 초 만에 전역으로 복제됩니다.",
  "봇 대응 파일은 몇 분마다 전체 네트워크에 새로 깔립니다. 권한 변경이 퍼지는 중이라 멀쩡한 파일과 망가진 파일이 번갈아 나가 공격처럼 보였습니다.",
  "야간 작업으로 승인됐지만 주간에 관리자 없이 작업했고, 명령 누락은 사전 검증에서 못 잡았습니다. 지역 오류의 전국 확산을 막는 장치도 없었습니다.",
  "Cloudflare의 코드 단계 배포, CrowdStrike의 센서 코드, Google의 리전별 코드 배포는 네 걸음을 밟았습니다. 사고는 이 길을 건너뛴 변경에서 났습니다.",
] as const;

export default function FastPathViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="공개 사후 분석 다섯 건과 코드 배포"
      title="사고는 일부에게 먼저 보내는 걸음을 건너뛴 변경에서 났습니다"
      description="건너뛴 걸음은 공식 사후 분석과 조사 보도의 서술로 판정했습니다. 맨 끝 장면은 비교용 일반형입니다."
      note="사건마다 건너뛴 이유는 달랐고, 대부분 빨라야 할 정당한 이유가 있었습니다. Meta 2021과 Cloudflare 2025-12는 본문에서 다룹니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="사고마다 변경이 네 걸음 중 어느 걸음을 건너뛰었는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-1 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="mb-3 text-xs text-muted-foreground">바꾼 것: {s.changed}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {STEP_NAMES.map((name, i) => {
                  const taken = s.steps[i] === "taken";
                  return (
                    <div
                      key={name}
                      className={`border px-2 py-2 text-xs ${
                        taken ? "border-primary bg-primary/10 text-foreground" : "border-dashed border-[#b45309] text-[#b45309]"
                      }`}
                    >
                      <span className="block font-bold">{name}</span>
                      <span className="block">{taken ? "밟음" : "건너뜀"}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 grid gap-1 text-xs sm:grid-cols-2">
                <p className="text-foreground">
                  <span className="font-bold">퍼진 속도</span> · {s.speed}
                </p>
                <p className="text-foreground">
                  <span className="font-bold">영향</span> · {s.impact}
                </p>
              </div>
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
