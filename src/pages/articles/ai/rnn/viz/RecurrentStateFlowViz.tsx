import SceneShell from "./SceneShell";

const INPUTS = [1, 0, 1];
const STATES = [0];
for (const input of INPUTS) {
  STATES.push(Math.tanh(0.8 * STATES[STATES.length - 1] + 0.5 * input));
}
const LABELS = ["₀", "₁", "₂", "₃"];
const NOTES = [
  "0에서 시작해 1을 읽는다. 직전 상태가 0이라 합은 0.5다. 여기에 tanh를 적용하면 첫 상태는 약 0.462다.",
  "입력이 0이므로 직전 상태에 0.8을 곱한 약 0.370을 tanh에 넣는다. 둘째 상태는 약 0.354다. 직전 상태까지 0으로 초기화했다면 결과도 0이다.",
  "다시 1을 읽는다. 둘째 상태에 0.8을 곱하고 0.5를 더하면 약 0.783이다. tanh를 적용한 셋째 상태는 약 0.654로 첫 상태보다 크다.",
];

const SCENES = INPUTS.map((input, i) => ({
  label: ["첫 입력 1", "둘째 입력 0", "셋째 입력 1"][i],
  summary: `h${LABELS[i + 1]} ≈ ${STATES[i + 1].toFixed(3)}`,
  note: NOTES[i],
  input,
}));

export default function RecurrentStateFlowViz() {
  return (
    <SceneShell
      eyebrow="입력 1 → 0 → 1"
      title="0을 넣어도 앞서 읽은 1의 영향이 남는다"
      description="직전 상태에 0.8을 곱하고 지금 들어온 수에 0.5를 곱한다. 두 값을 더해 tanh에 넣으면 다음에 쓸 상태가 나온다."
      note="입력과 상태가 각각 숫자 하나이고 편향은 0인 예다. 화면에만 반올림한 값을 표시한다."
      ariaLabel="세 번의 상태 갱신에서 직전 상태와 현재 입력이 각각 얼마씩 기여하는지 보여 주는 계산"
      scenes={SCENES}
      render={(i) => (
        <div className="mx-auto max-w-lg text-center text-sm tabular-nums">
          <div className="grid grid-cols-[1fr_1.5rem_1fr] items-center">
            <div className="border-y border-primary/60 py-3">
              <p>직전 상태</p>
              <strong className="block text-base text-primary">
                h{LABELS[i]}{i === 0 ? " = 0" : ` ≈ ${STATES[i].toFixed(3)}`}
              </strong>
              <p className="py-2">↓ × 0.8</p>
              <strong className="text-base">{i === 0 ? "0" : `≈ ${(0.8 * STATES[i]).toFixed(3)}`}</strong>
            </div>
            <span className="self-end pb-3 text-lg">+</span>
            <div className="border-y border-border py-3">
              <p>현재 입력</p>
              <strong className="block text-base">x{LABELS[i + 1]} = {SCENES[i].input}</strong>
              <p className="py-2">↓ × 0.5</p>
              <strong className="text-base">{SCENES[i].input * 0.5}</strong>
            </div>
          </div>
          <p className="py-2">
            합 {i === 0 ? "= 0.5" : `≈ ${(STATES[i] * 0.8 + SCENES[i].input * 0.5).toFixed(3)}`}
            <span className="block">↓ tanh</span>
          </p>
          <p className="bg-primary/10 py-3 text-base font-bold text-primary">
            새 상태 {SCENES[i].summary}
          </p>
          <div className="mt-4 grid grid-cols-3">
            {SCENES.map((step, t) => (
              <span
                key={step.label}
                aria-current={t === i ? "step" : undefined}
                className={t === i ? "border-t-2 border-primary pt-2 font-bold text-primary" : "border-t border-border pt-2"}
              >
                입력 {step.input}
                <span className="block">{t <= i ? `≈ ${STATES[t + 1].toFixed(3)}` : "대기"}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    />
  );
}
