import SceneShell from "./SceneShell";

// #constraint-overhead에서 세는 단위는 후보 토큰 하나를 검사하는 횟수다.
// 컴파일 시간과 표를 조회하는 시간은 가정하지 않는다.
const VOCAB = 32_000;
const STEPS = [1, 2, 3, 4] as const;

const SCENES = [
  {
    label: "첫 토큰을 고를 때",
    summary: "최대 32,000번 검사",
    note: "토큰을 하나 고르려면 지금 허용할 후보를 알아야 한다. 표가 없다면 후보 32,000개를 하나씩 읽어 문법에 따라 다음 상태로 넘어갈 수 있는지 검사한다. 그 결과로 마스크를 만든다.",
  },
  {
    label: "토큰 4개를 고를 때",
    summary: "최대 128,000번 검사",
    note: "토큰을 하나 고를 때마다 진행 위치가 바뀔 수 있어 후보들을 다시 검사한다. 토큰 4개를 고를 때까지 검사한 횟수는 최대 32,000 × 4 = 128,000번이다(가정). 더 길게 쓰면 매번 검사도 늘어난다.",
  },
  {
    label: "전이표를 미리 만들면?",
    summary: "컴파일 1회, 조회 4회",
    note: "후보를 미리 검사해 상태별로 허용할 토큰을 전이표에 적어 둔다. 생성할 때는 토큰마다 표를 한 번씩 조회한다. 컴파일 1회와 표 조회에도 시간이 들지만 측정값이 없어 이 그림에서는 횟수만 비교한다.",
  },
] as const;

const fmt = (n: number) => n.toLocaleString("en-US");

export default function ConstraintCostViz() {
  return (
    <SceneShell
      eyebrow="제약 처리 비용"
      title="후보를 매번 검사할 때와 미리 검사할 때"
      description="어휘 32,000개 중에서 토큰을 하나씩 4번 고른다(가정). 가운데 열에는 후보 전체를 매번 검사할 때의 누적 최댓값을 표시했다."
      ariaLabel="후보 검사 횟수가 토큰 4개에 최대 128,000번으로 늘어나는 과정과 미리 만든 표를 조회하는 방식의 비교"
      scenes={SCENES}
      render={(active) => {
        const shown = active === 0 ? 1 : STEPS.length;
        const compiled = active === 2;
        return (
          <div className="min-w-0 text-center text-xs leading-5 sm:text-sm">
            <div className="grid grid-cols-[3rem_repeat(2,minmax(0,1fr))] items-center gap-1 sm:grid-cols-[5rem_repeat(2,minmax(0,1fr))] sm:gap-2">
              <span>시점</span>
              <span className="font-semibold">매번 검사</span>
              <span className="font-semibold">미리 검사</span>
              <span>생성 전</span>
              <span className="rounded-md border px-0.5 py-2">0번</span>
              <span className={`rounded-md border px-0.5 py-2 ${compiled ? "border-primary bg-primary/10 font-semibold" : "border-dashed"}`}>
                {compiled ? "컴파일 1회" : "·"}
              </span>
              {STEPS.map((step) => (
                <div key={step} className="contents">
                  <span>{step}번째</span>
                  <span className={`rounded-md border px-0.5 py-2 tabular-nums ${step <= shown ? "border-amber-600 bg-amber-500/10 font-semibold" : "border-dashed"}`}>
                    {step <= shown ? `${fmt(VOCAB * step)}번` : "·"}
                  </span>
                  <span className={`rounded-md border px-0.5 py-2 ${compiled ? "border-primary/60" : "border-dashed"}`}>
                    {compiled ? "표 조회" : "·"}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 rounded-md border px-1 py-2 text-sm font-bold tabular-nums">
              최대 {fmt(VOCAB)} × {shown} = {fmt(VOCAB * shown)}번
            </p>
          </div>
        );
      }}
    />
  );
}
