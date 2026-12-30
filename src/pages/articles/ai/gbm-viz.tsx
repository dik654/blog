import { NodeBox, StoryShell } from "./kimi-k3-shared";
import { useStory } from "./useKimiStory";

const Arrow = () => (
  <span
    aria-hidden
    className="rotate-90 text-center text-xl text-muted-foreground md:rotate-0"
  >
    →
  </span>
);

export function BoostingFunctionViz() {
  const story = useStory(4);
  const labels = [
    "잎 선택",
    "7−4=3",
    "추정 2.4",
    "합계 4.48",
  ] as const;
  const notes = [
    "55㎡는 잎 하나에만 들어가므로 다른 잎의 값은 더하지 않는다.",
    "제곱 손실에서는 목표 7과 현재 점수 4의 차이 3이 이번 단계가 고칠 방향이다.",
    "새 약한 트리는 잔차 3을 다 맞히지 못하고 55㎡ 잎에서 2.4를 낸다.",
    "2.4에 학습률 0.2를 곱한 0.48만 더해 새 점수 4.48을 만든다.",
  ] as const;
  return (
    <StoryShell
      title="예측값에 0.48억 원을 더한다"
      subtitle="목표 7·현재 4·트리 2.4·학습률 0.2를 같은 집에서 따라간다."
      labels={labels}
      sceneId="gradient-boosting-update"
      staticNotes={notes}
      {...story}
    >
      <div className="grid min-w-0 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className="grid grid-cols-2 gap-1 border border-border bg-muted/15 p-4">
          <div className="grid min-h-16 place-items-center border border-border bg-background p-1 text-center text-xs">다른 잎</div>
          <div className="grid min-h-16 place-items-center border border-primary/45 bg-primary/10 p-1 text-center text-xs font-bold">55㎡ 집<br />이 잎을 선택</div>
          <p className="col-span-2 mt-2 text-center text-xs font-black">
            선택한 잎의 값만 쓴다
          </p>
        </div>
        <Arrow />
        <NodeBox
          active={story.step >= 1}
          title="잔차 목표"
          detail="y−F = 7−4 = 3"
        />
        <Arrow />
        <div className="space-y-2">
          {["F₀ = 4", "+ 0.2×2.4", "F₁ = 4.48"].map((x, i) => (
            <div
              key={x}
              className={`border px-4 py-3 text-center text-sm font-black transition-opacity ${story.step >= Math.min(3, i + 1) ? "border-primary bg-primary/10 opacity-100" : "border-border opacity-25"}`}
            >
              {x}
            </div>
          ))}
        </div>
      </div>
      <p
        data-scene-note
        className="mt-5 text-sm leading-7 text-muted-foreground"
      >
        {notes[story.step]}
      </p>
    </StoryShell>
  );
}

export function XGBoostGainViz() {
  const story = useStory(4);
  const labels = [
    "G·H 합치기",
    "구간 만들기",
    "분할 비교",
    "비용 판정",
  ] as const;
  const notes = [
    "행마다 현재 예측의 1차 기울기 g와 2차 곡률 h를 계산한다.",
    "특성값이 가까운 것끼리 같은 구간에 넣고 구간마다 G·H를 합친다.",
    "후보 경계마다 왼쪽·오른쪽 자식의 점수 합을 부모 점수와 견준다.",
    "분할 이득에서 구조 비용 γ를 빼도 양수인 후보만 남긴다.",
  ] as const;
  return (
    <StoryShell
      title="행별 기울기를 G·H 히스토그램으로 접어 분할 이득을 잰다"
      subtitle="임계값 후보를 시험하는 통계 장부와 규제를 넣은 이득을 한 흐름에서 본다."
      labels={labels}
      sceneId="xgboost-objective-path"
      staticNotes={notes}
      {...story}
    >
      <div className="grid min-w-0 gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="grid grid-cols-4 gap-2">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={i}
              className={`border p-3 text-center text-xs transition-all ${story.step >= 1 ? "border-primary/45 bg-primary/10" : "border-border"}`}
            >
              행 {i + 1}
              <br />
              <span className="font-mono">gᵢ,hᵢ</span>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <div
            className={`grid grid-cols-4 gap-1 transition-opacity ${story.step >= 1 ? "opacity-100" : "opacity-25"}`}
          >
            {["구간 0", "구간 1", "구간 2", "구간 3"].map((x) => (
              <div
                key={x}
                className="border border-primary/45 bg-primary/10 p-3 text-center text-xs font-black"
              >
                {x}
              </div>
            ))}
          </div>
          <div
            className={`grid grid-cols-[1fr_auto_1fr] items-center gap-2 transition-opacity ${story.step >= 2 ? "opacity-100" : "opacity-25"}`}
          >
            <NodeBox active title="왼쪽 자식" detail="Gᴸ,Hᴸ" />
            <Arrow />
            <NodeBox active title="오른쪽 자식" detail="Gᴿ,Hᴿ" />
          </div>
          <div
            className={`border p-4 text-center text-sm font-black transition-colors ${story.step >= 3 ? "border-primary bg-primary/10" : "border-border text-muted-foreground"}`}
          >
            자식 점수 − 부모 점수 − γ &gt; 0 ?
          </div>
        </div>
      </div>
      <p
        data-scene-note
        className="mt-5 text-sm leading-7 text-muted-foreground"
      >
        {notes[story.step]}
      </p>
    </StoryShell>
  );
}

export function LightGBMEfficiencyViz() {
  const story = useStory(4);
  const labels = [
    "행 10,000개",
    "GOSS 3,000개",
    "EFB 6→2개",
    "이득 7인 잎",
  ] as const;
  const notes = [
    "원본 행 10,000개(100칸으로 줄여 그렸다)와 희소 열 여섯 개에서 분할 탐색 비용이 생긴다.",
    "GOSS는 기울기가 큰 행 2,000개와 작은 행의 표본 1,000개를 쓰고, 작은 표본에는 통계 가중치 8을 준다.",
    "EFB는 동시에 켜지지 않는 희소 열 여섯 개를 오프셋 구간으로 구분해 유효 열 두 개로 묶는다.",
    "말단 잎의 이득이 [3, 7, 5]라면 잎 중심 성장은 이득 7인 잎 B에만 다음 분할 예산을 쓴다.",
  ] as const;
  return (
    <StoryShell
      title="행과 열을 줄이고 잎 하나를 고른다"
      subtitle="한 사례에서 GOSS·EFB·잎 중심 성장이 각각 무엇의 탐색을 줄이는지 따라간다."
      labels={labels}
      sceneId="lightgbm-efficiency-path"
      staticNotes={notes}
      {...story}
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="min-w-0 space-y-4">
          <p className="text-sm font-bold">
            {story.step === 0 ? "100칸 × 100행 = 10,000행" : "선택한 30칸 × 100행 = 3,000행"}
          </p>
          <div
            className="grid grid-cols-10 gap-0.5"
            aria-label="한 칸에 100행씩 표시한 표본 지도"
          >
            {Array.from({ length: 100 }, (_, i) => {
              const isLargeGradient = i < 20;
              const isSampledSmallGradient = i >= 20 && i < 30;
              return (
                <div
                  key={i}
                  className={`aspect-square min-w-0 border transition-all ${
                    story.step >= 1
                      ? isLargeGradient
                        ? "border-primary/60 bg-primary/25 opacity-100"
                        : isSampledSmallGradient
                          ? "border-primary/40 bg-primary/10 opacity-100"
                          : "border-border bg-muted/10 opacity-15"
                      : "border-border bg-muted/20 opacity-100"
                  }`}
                />
              );
            })}
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            100칸이 행 10,000개다. 진한 20칸은 기울기가 큰 2,000개, 옅은 10칸은 나머지에서 뽑은 1,000개이고, 옅은 행의 통계 가중치는 8이다.
          </p>
          <div
            className={`space-y-2 transition-opacity ${story.step >= 2 ? "opacity-100" : "opacity-25"}`}
            aria-label="희소 특성 여섯 개를 두 묶음에 담는 과정"
          >
            <div className="grid grid-cols-6 gap-1">
              {["A", "B", "C", "D", "E", "F"].map((feature) => (
                <div
                  key={feature}
                  className="border border-border bg-background py-2 text-center text-xs font-black"
                >
                  {feature}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="border border-primary/45 bg-primary/10 py-2 text-center text-xs font-black">
                묶음 1 · A/B/C
              </div>
              <div className="border border-primary/45 bg-primary/10 py-2 text-center text-xs font-black">
                묶음 2 · D/E/F
              </div>
            </div>
          </div>
        </div>
        <div className="flex min-w-0 items-start justify-center pt-2">
          <div className="w-full max-w-sm space-y-2">
            <div className="border border-dashed border-primary bg-primary/10 px-5 py-3 text-center text-sm font-black">
              루트 · 위쪽 분할 생략
            </div>
            <p className="text-center text-xs text-muted-foreground">
              이진 트리의 현재 말단 잎 세 개만 표시
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="border border-border p-3 text-center text-xs">
                잎 A<br />
                이득 3
              </div>
              <div
                className={`border p-3 text-center text-xs ${story.step >= 3 ? "border-primary bg-primary/10 font-black" : "border-border"}`}
              >
                잎 B<br />
                이득 7
              </div>
              <div className="border border-border p-3 text-center text-xs">
                잎 C<br />
                이득 5
              </div>
            </div>
            <p
              className={`text-center text-xs font-semibold transition-opacity ${story.step >= 3 ? "opacity-100" : "opacity-25"}`}
            >
              다음 분할은 잎 B 하나에만 사용
            </p>
          </div>
        </div>
      </div>
      <p
        data-scene-note
        className="mt-4 text-sm leading-7 text-muted-foreground"
      >
        {notes[story.step]}
      </p>
    </StoryShell>
  );
}

export function CatBoostOrderingViz() {
  const story = useStory(4);
  const labels = [
    "순서 고정",
    "A와 C로 학습",
    "기울기 계산",
    "대칭 트리",
  ] as const;
  const notes = [
    "학습 자료의 네 행을 A, C, B, D 순서로 놓는다. B의 정답은 1이다.",
    "B보다 앞선 A와 C로만 모델을 학습한다. B와 D는 학습에서 뺀다.",
    "B를 예측한 뒤 정답 1로 손실의 기울기를 구한다. 그림의 식은 이 기울기의 부호를 바꿔 의사 잔차를 구한다.",
    "대칭 트리에서는 같은 깊이의 노드가 모두 같은 질문을 한다. 트리 모양은 행 순서와 따로 정한다.",
  ] as const;
  return (
    <StoryShell
      title="B를 예측한 뒤 정답 1을 쓴다"
      subtitle="범주 통계는 뒤에서 살핀다. 먼저 B의 예측값으로 손실 기울기를 구하는 순서를 본다."
      labels={labels}
      sceneId="catboost-ordering-path"
      staticNotes={notes}
      {...story}
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="grid grid-cols-4 gap-2">
            {["A", "C", "B", "D"].map((x, i) => (
              <div
                key={x}
                className={`border p-4 text-center font-black ${i < 2 && story.step >= 1 ? "border-primary/45 bg-primary/10" : i === 2 ? "border-primary bg-primary/10" : "border-border"}`}
              >
                {x}
              </div>
            ))}
          </div>
          <div
            className={`mt-4 border-l border-primary pl-4 text-sm leading-7 transition-opacity ${story.step >= 1 ? "opacity-100" : "opacity-25"}`}
          >
            A와 C로 학습한 모델에 B의 입력값을 넣는다.
          </div>
          <div
            className={`mt-3 border p-4 text-center text-sm font-black transition-opacity ${story.step >= 2 ? "border-primary opacity-100" : "border-border opacity-25"}`}
          >
            gradient(B) = −∂ℓ(yᴮ,Fᴬᶜ(xᴮ))/∂F
          </div>
        </div>
        <div
          className={`transition-opacity ${story.step >= 3 ? "opacity-100" : "opacity-25"}`}
        >
          <div className="mx-auto w-32 border border-primary/45 bg-primary/10 p-3 text-center text-xs font-black">
            깊이 0의 공통 분할
          </div>
          <div className="mx-auto h-6 w-px bg-border" />
          <div className="grid grid-cols-2 gap-2">
            <div className="border border-primary/35 p-3 text-center text-xs">
              깊이 1의 공통 규칙
            </div>
            <div className="border border-primary/35 p-3 text-center text-xs">
              깊이 1의 공통 규칙
            </div>
          </div>
        </div>
      </div>
      <p
        data-scene-note
        className="mt-5 text-sm leading-7 text-muted-foreground"
      >
        {notes[story.step]}
      </p>
    </StoryShell>
  );
}
