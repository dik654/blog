import SceneShell from "./SceneShell";

/**
 * 본문 대응: #evidence — 같은 row B의 label이 (1) B의 category 값 통계와
 * (2) B의 gradient를 만드는 prediction이라는 두 경로로 자기 계산에 새어들 수 있다.
 * Ordered target statistic은 (1)을, ordered boosting은 (2)를 막는다. 순서 A,C,B,D와 B의 label 1은 1절 예시.
 */
const PATHS = [
  {
    name: "범주 통계",
    from: "B의 범주를 나타낼 숫자를 구한다.",
    guard: "순서에 따른 범주 통계",
    open: "통계에 B의 정답도 넣었다.",
    closed: "앞선 A와 C 중 B와 범주가 같은 행의 정답만 쓴다.",
  },
  {
    name: "예측값",
    from: "B의 손실 기울기를 구할 때 쓸 예측값을 얻는다.",
    guard: "순서 부스팅",
    open: "B를 포함한 네 행을 모두 학습한 모델로 B를 예측했다.",
    closed: "A와 C만 학습한 모델로 B를 예측한다.",
  },
] as const;

const SCENES = [
  {
    label: "두 계산에 정답이 섞인다",
    summary: "2개 모두 열림",
    note: "B의 정답 1이 범주를 나타내는 숫자에 들어갈 수 있다. B를 이미 학습한 모델이라면 예측값에도 정답이 반영될 수 있다.",
    closed: [false, false],
  },
  {
    label: "범주 통계만 바꾼다",
    summary: "1개 닫힘 · 1개 열림",
    note: "범주 통계에서 B의 정답을 뺐다. 그래도 B를 이미 학습한 모델로 예측하면 정답이 예측값에 섞일 수 있다.",
    closed: [true, false],
  },
  {
    label: "두 계산을 따로 확인한다",
    summary: "2개 모두 닫힘",
    note: "범주 통계와 예측값 모두 B의 정답을 빼고 구한다. 정답 1은 예측 뒤에 손실 기울기를 구할 때 쓴다. 외부 검증과 시간에 따른 자료 분할은 따로 한다.",
    closed: [true, true],
  },
] as const;

export default function LeakagePathsViz() {
  return (
    <SceneShell
      eyebrow="정답이 섞이는 두 경로"
      title="B의 정답이 어디에 쓰였는지 살핀다"
      description="순서는 A, C, B, D이고 B의 정답은 1이다. 각 상자에서 정답이 미리 들어갔는지, 어떻게 뺐는지 확인한다."
      ariaLabel="B의 정답 1이 범주 통계와 예측값에 섞이는 두 경로와 각각을 막는 방법"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="grid min-w-0 gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="rounded-lg border border-[#d97706] bg-[#fef3c7] px-3 py-1.5 font-mono font-bold text-[#92400e]">
                B행 · 정답 y = 1
              </span>
              <span className="text-muted-foreground">순서 A, C, B, D</span>
            </div>
            {PATHS.map((path, i) => {
              const closed = scene.closed[i];
              return (
                <div
                  key={path.name}
                  className={`grid min-w-0 gap-2 rounded-lg border p-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center ${
                    closed ? "border-[#16a34a]" : "border-dashed border-[#dc2626]"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-muted-foreground">경로 {i + 1} · {path.name}</p>
                    <p className="mt-1 break-keep text-xs leading-5 sm:text-sm">{path.from}</p>
                  </div>
                  <span aria-hidden className="hidden text-center text-muted-foreground sm:block">
                    →
                  </span>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold ${closed ? "text-[#15803d] dark:text-[#4ade80]" : "text-[#b91c1c] dark:text-[#f87171]"}`}>
                      {closed ? `닫힘 · ${path.guard}` : "열림 · 정답이 섞임"}
                    </p>
                    <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground sm:text-sm">
                      {closed ? path.closed : path.open}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        );
      }}
    />
  );
}
