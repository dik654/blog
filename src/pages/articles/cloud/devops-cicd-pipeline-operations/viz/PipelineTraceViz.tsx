import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case·why-two의 같은 PR(테스트 1,000개 → 빨간불 63.2%, 두 샤드 10분,
 * 의존성 새로 받기 90초(가정), 캐시 복원 28초)을 2025-03-15에 돌렸다고 가정하고 칸마다 따라간다.
 */
const STEPS = ["체크아웃", "캐시 복원", "변경 파일 단계", "로그", "테스트 두 샤드", "배포 열쇠"] as const;

type Scene = { label: string; at: number; state: string; risk: string; danger: boolean };

const SCENES: readonly Scene[] = [
  { label: "체크아웃", at: 0, state: "저장소 토큰을 git 설정에 남김", risk: "persist-credentials 기본값 true", danger: true },
  { label: "캐시 복원", at: 1, state: "760MB를 28초에 되살림", risk: "새로 받기 90초 · 기대 이득 47.6초", danger: false },
  { label: "변경 파일 단계", at: 2, state: "@v45 태그가 악성 커밋을 가리킴", risk: "저장소는 아무것도 안 바꿈", danger: true },
  { label: "로그", at: 3, state: "시크릿을 base64로 두 번 인코딩해 찍음", risk: "마스킹은 같은 문자열만 가림", danger: true },
  { label: "테스트와 재실행", at: 4, state: "두 샤드 10분 · 1,000개 중 하나가 흔들림", risk: "다시 돌리기가 악성 단계도 다시 돌림", danger: true },
  { label: "배포 열쇠", at: 5, state: "장기 키면 교체 전까지 유효", risk: "OIDC면 이 작업에서만 유효하고 곧 만료", danger: false },
];

const NOTES = [
  "체크아웃 단계가 저장소 토큰을 디스크에 남깁니다. 그 뒤에 도는 모든 코드가 이 토큰을 읽을 수 있습니다.",
  "같은 760MB를 GitHub 캐시는 28초에 되살렸다는 보고가 있습니다(경험담). 90초보다 빠르니 이 PR에서는 이득입니다.",
  "공격자가 여러 버전 태그를 악성 커밋 하나로 옮겼습니다. 태그로 부르던 PR은 다음 실행부터 악성 코드를 돕니다.",
  "악성 코드는 러너 프로세스 메모리에서 시크릿을 긁어 인코딩한 뒤 로그에 찍었습니다. 공개 로그면 그대로 공개입니다.",
  "테스트 하나가 흔들려 빨간불이 떴고, 재실행은 초록불을 주는 대신 악성 단계를 한 번 더 돌렸습니다.",
  "저장된 장기 키는 교체 전까지 쓸 수 있습니다. OIDC 자격 증명이었다면 교체할 것이 남지 않습니다.",
] as const;

export default function PipelineTraceViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="같은 PR, 2025년 3월 15일"
      title="시간은 캐시와 샤드에서, 위험은 움직이는 태그와 오래 사는 열쇠에서 샙니다"
      description="저장소와 PR은 앞 절의 사례이고, 그날 이 액션을 태그로 불렀다는 설정은 가정입니다. 공격 방식은 GitHub 보안 권고의 기록입니다."
      note="칸 순서는 흔한 워크플로를 단순화한 것입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="한 PR이 체크아웃부터 배포 열쇠까지 지나며 각 칸에서 무엇이 새는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {STEPS.map((step, stepIndex) => {
                  const current = stepIndex === s.at;
                  const passed = stepIndex < s.at;
                  return (
                    <div
                      key={step}
                      className={`flex h-12 items-center justify-center border px-1 text-center text-[11px] leading-4 ${
                        current
                          ? s.danger
                            ? "border-[#b45309] font-bold text-[#b45309]"
                            : "border-primary font-bold text-foreground"
                          : passed
                            ? "border-border text-muted-foreground"
                            : "border-dashed border-border text-muted-foreground/70"
                      }`}
                    >
                      {step}
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-sm font-bold text-foreground">{s.state}</p>
              <p
                className={`mt-2 border-l-2 pl-3 text-sm ${
                  s.danger ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.risk}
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
