import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "원본 나누기",
  "복구 조각 만들기",
  "조각 번호 붙이기",
  "네 조각 손실",
  "원본 복원",
  "오류와 빈칸",
  "사용 목적 선택",
] as const;

const SCENES = [
  {
    title: "600 MiB 파일을 100 MiB씩 여섯 조각으로 나눈다",
    detail:
      "아직 복구 조각이 없다. 한 조각이라도 잃으면 원본 600 MiB를 모두 읽을 수 없다.",
    state: "원본 6 · 복구 0",
    stored: "600 MiB",
    available: 6,
    missing: 0,
    corrupt: 0,
    outcome: "원본만 분할",
  },
  {
    title: "원본에서 복구 조각 네 개를 계산해 총 열 조각을 만든다",
    detail:
      "(n=10,k=6)인 MDS 부호라면 서로 다른 위치의 정확한 조각 여섯 개로 복원할 수 있다. 총 1,000 MiB를 저장한다.",
    state: "원본 6 · 복구 4",
    stored: "1,000 MiB",
    available: 10,
    missing: 0,
    corrupt: 0,
    outcome: "최대 4개 소실 허용",
  },
  {
    title: "각 조각에 원본 해시값과 번호, 크기, 설정 버전을 붙인다",
    detail:
      "복호기는 이 기록을 보고 조각을 구분한다. 개수가 같아도 파일이나 생성 규칙이 다른 조각은 섞을 수 없다.",
    state: "파일 A · 번호 0…9",
    stored: "설정 고정",
    available: 10,
    missing: 0,
    corrupt: 0,
    outcome: "조각 구분 가능",
  },
  {
    title: "네 조각이 빠지고 여섯 조각이 남았다",
    detail:
      "검사합과 시간 초과 기록을 보니 2·4·7·9번이 비었다. 이렇게 빈 위치를 아는 경우를 소실이라고 한다.",
    state: "누락 2 · 4 · 7 · 9",
    stored: "읽은 양 600 MiB",
    available: 6,
    missing: 4,
    corrupt: 0,
    outcome: "복원 조건 충족",
  },
  {
    title:
      "남은 여섯 조각을 보간해 원본 여섯 조각을 복원한다",
    detail:
      "복호기가 값을 내면 복원한 파일 전체의 해시값을 계산한다. 기록해 둔 원본 해시값과 일치하는지 확인한 뒤 성공으로 판정한다.",
    state: "서로 독립인 6개",
    stored: "복원 600 MiB",
    available: 6,
    missing: 4,
    corrupt: 0,
    outcome: "해시값 일치 → 성공",
  },
  {
    title: "위치를 모르는 오류 하나는 빈칸 두 개로 센다",
    detail:
      "(10,6)의 한도는 4칸이다. 빈칸 네 개는 4칸, 위치를 모르는 오류 두 개도 2×2=4칸이다. 오류 두 개에 빈칸 하나가 더 있으면 5칸이므로 복원을 보장할 수 없다.",
    state: "2e+s≤4",
    stored: "예: e=2 · s=0",
    available: 8,
    missing: 0,
    corrupt: 2,
    outcome: "경계 안, 인증은 별도",
  },
  {
    title: "자료를 저장하고 전송하고 확인할 때 필요한 조건을 따져 본다",
    detail:
      "고정된 개수로 복원을 보장하려면 RS, 수신량이 다르면 RaptorQ, 큰 묶음을 희소 그래프로 처리하려면 LDPC를 검토한다. DAS에서는 조각의 일치 여부와 부호화의 정확성, 실제 가용성을 따로 확인한다.",
    state: "보장 조건·통신 환경·복호기",
    stored: "같은 예시로 측정",
    available: 10,
    missing: 0,
    corrupt: 0,
    outcome: "정확성 뒤 p95 비교",
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.title}. ${scene.detail} 이 단계의 결과는 ‘${scene.outcome}’이다.`,
);

function SymbolStrip({ sceneIndex }: { sceneIndex: number }) {
  const cells = Array.from({ length: 10 }, (_, index) => {
    const notCreated = sceneIndex === 0 && index >= 6;
    const isMissing =
      (sceneIndex === 3 || sceneIndex === 4) && [2, 4, 7, 9].includes(index);
    const isCorrupt = sceneIndex === 5 && [1, 8].includes(index);
    return { index, notCreated, isMissing, isCorrupt };
  });

  return (
    <div
      className="grid grid-cols-5 gap-1.5 sm:grid-cols-10"
      aria-label="저장할 열 조각의 상태"
    >
      {cells.map(({ index, notCreated, isMissing, isCorrupt }) => (
        <div
          key={index}
          className={`min-w-0 border px-1 py-3 text-center font-mono text-xs font-black ${
            notCreated
              ? "border-dashed border-border bg-muted/20 text-muted-foreground/60"
              : isMissing
                ? "border-dashed border-muted-foreground/50 bg-muted/30 text-muted-foreground"
                : isCorrupt
                  ? "border-destructive bg-destructive/10 text-destructive"
                  : index < 6
                    ? "border-foreground/30 bg-foreground/5"
                    : "border-primary/50 bg-primary/10 text-primary"
          }`}
        >
          {notCreated
            ? "미생성"
            : isMissing
              ? "없음"
              : isCorrupt
                ? "오류"
                : index < 6
                  ? `S${index}`
                  : `R${index - 6}`}
        </div>
      ))}
    </div>
  );
}

export default function ErasureObjectTraceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8200, { loop: false });
  const scene = SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="600 MiB 파일 · RS (10,6) · 조각당 100 MiB"
      title="열 조각 중 어느 여섯 조각이 남아도 원본을 되살릴 수 있다"
      description="원본 조각 S0~S5는 0~5번, 복구 조각 R0~R3은 6~9번이다. 같은 파일에서 어느 번호가 비었고 어느 값에 오류가 났는지 따라가 본다."
      note="(10,6) MDS와 조각당 100 MiB는 설명용 예시다. 실제로는 유한체와 생성 규칙, 값을 담는 방식과 파일 식별자가 모두 맞아야 한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="600 MiB 파일을 나누고 복원하는 과정"
      >
        <div data-viz-live-only className="space-y-4">
          <div
            data-viz-scene-stage
            className="min-h-[47rem] space-y-4 sm:min-h-[33rem] xl:min-h-[29rem]"
          >
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`border px-1 py-2 text-center text-xs font-black ${
                    index === scenes.active
                      ? "border-primary bg-primary/10"
                      : index < scenes.active
                        ? "border-foreground/30 bg-background"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.45fr)_minmax(13rem,0.55fr)]">
              <div className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-[10px] font-black text-primary">
                  현재 단계 · {LABELS[scenes.active]}
                </p>
                <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">
                  {scene.title}
                </h4>
                <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">
                  {scene.detail}
                </p>
              </div>
              <div className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-bold text-muted-foreground">
                  이 단계의 판정
                </p>
                <p className="mt-2 border-l-2 border-primary pl-3 font-mono text-xs font-black leading-5">
                  {scene.outcome}
                </p>
                <p className="mt-4 break-keep text-xs leading-5 text-muted-foreground">
                  조각을 받았는지, 원본을 복원했는지, 프로그램에서 쓸 수 있는지는
                  따로 확인한다.
                </p>
              </div>
            </div>

            <SymbolStrip sceneIndex={scenes.active} />

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {[
                ["부호 설정", "n=10 · k=6"],
                ["현재 조각", scene.state],
                ["저장·복원량", scene.stored],
                ["결과", scene.outcome],
              ].map(([label, value], index) => (
                <article
                  key={label}
                  className={`min-w-0 border bg-background p-3 ${index === 3 ? "border-primary/60" : "border-border"}`}
                >
                  <p className="text-xs font-bold text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-2 break-keep font-mono text-[10px] font-black leading-5 sm:text-xs">
                    {value}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="파일 분할과 복원 과정 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
