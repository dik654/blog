import LstmSceneShell from "./LstmSceneShell";

const SCENES = [
  {
    label: "두 상태",
    summary: "셀 C와 은닉 상태 h",
    note: "셀 C는 이전 값의 일부를 남기고 새 내용을 더해 다음 시점으로 넘긴다. 은닉 상태 h는 셀을 읽어 다른 층과 다음 게이트에 보내는 값이다.",
  },
  {
    label: "남기고 더하기",
    summary: "1 + 0.375 = 1.375",
    note: "이전 셀 값 2에 망각 게이트 0.5를 곱하면 1이 남는다. 후보 값 0.5에 입력 게이트 0.75를 곱하면 새로 쓸 몫은 0.375다. 두 몫을 합치면 셀 값이 1.375가 된다.",
  },
  {
    label: "밖으로 읽기",
    summary: "h ≈ 0.44",
    note: "셀 값 1.375를 tanh로 읽으면 약 0.88이다. 출력 게이트가 0.5이므로 이 값의 절반인 약 0.44를 내보낸다. 셀에는 1.375가 그대로 남는다.",
  },
  {
    label: "직접 경로",
    summary: "0.99¹⁰⁰ ≈ 0.366",
    note: "셀 값의 작은 변화가 다음 셀에 직접 전해지는 비율은 망각 게이트 값이다. 이번에는 f를 매번 0.99로 둔다. 100번 뒤에는 처음 변화의 약 0.366이 남는다.",
  },
] as const;

function State({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="min-w-0 rounded-md border border-border bg-background px-2 py-3 text-center text-sm">
      <p className="text-muted-foreground">{label}</p>
      <p className="my-1 font-mono text-base font-bold">{value}</p>
      <p>{note}</p>
    </div>
  );
}

export default function LSTMFlowViz() {
  return (
    <LstmSceneShell
      eyebrow="셀 한 자리의 계산"
      title="셀에 1.375를 남기고 약 0.44를 내보낸다"
      description="한 자리에서 이전 셀 값이 2였다고 하자(가정). 망각, 입력, 출력 게이트가 각각 어느 값에 곱해지는지 따라가 보자."
      note="셀 상태를 게이트에 직접 연결하지 않는 현대 LSTM의 예다. 라이브러리마다 게이트의 순서와 편향을 저장하는 방식은 다를 수 있다."
      ariaLabel="이전 셀 값 2에서 새 셀 값과 은닉 상태를 구하고 여러 시점 뒤에 남는 비율을 계산하는 과정"
      scenes={SCENES}
      render={(active) => {
        if (active === 0) {
          return (
            <div className="mx-auto grid max-w-xl gap-3">
              <State label="셀 상태" value="Cₜ₋₁ → Cₜ" note="이전 값 2의 일부에 새 값을 더한다." />
              <State label="은닉 상태" value="Cₜ → hₜ" note="셀을 읽어 밖으로 내보낼 값을 만든다." />
            </div>
          );
        }
        if (active === 1) {
          return (
            <div className="mx-auto grid max-w-xl gap-2 text-center">
              <State label="남는 몫" value="0.5 × 2 = 1" note="망각 게이트 × 이전 셀" />
              <State label="더하는 몫" value="0.75 × 0.5 = 0.375" note="입력 게이트 × 후보" />
              <p className="font-mono font-bold text-primary">Cₜ = 1 + 0.375 = 1.375</p>
            </div>
          );
        }
        if (active === 2) {
          return (
            <div className="mx-auto grid max-w-xl gap-2 text-center">
              <State label="셀 읽기" value="tanh(1.375) ≈ 0.88" note="셀 값 Cₜ는 1.375" />
              <p className="text-sm font-semibold text-primary">↓ 출력 게이트 0.5를 곱한다</p>
              <State label="은닉 상태" value="0.5 × 0.88 ≈ 0.44" note="다음 계산에 hₜ를 넘긴다." />
            </div>
          );
        }
        return (
          <div className="mx-auto grid max-w-xl gap-2 text-center">
            <State label="시점마다 망각 게이트를 곱한다" value="f₁ × f₂ × … × f₁₀₀" note="이번에는 모두 0.99다." />
            <p className="font-mono text-base font-bold text-primary">0.99¹⁰⁰ ≈ 0.366</p>
          </div>
        );
      }}
    />
  );
}
