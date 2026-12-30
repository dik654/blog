import SceneShell from "./SceneShell";

/**
 * 본문 대응: 첫 ExplainedFormula — δₜ = ∂ℓₜ/∂hₜ + J_{t+1}ᵀ δ_{t+1}.
 * 네 시점(T=4, 가정)으로 펼친 graph에서 sequence 끝부터 거꾸로 δ를 채운다.
 * 각 δₜ는 직접 경로(ℓₜ → hₜ)와 미래 경로(h_{t+1} → hₜ) 두 개를 더한다.
 */
const XS = [48, 136, 224, 312] as const;
const H_Y = 128;
const L_Y = 40;
const SUB = ["₁", "₂", "₃", "₄"] as const;

const RED = "#dc2626";
const BLUE = "#2563eb";
const GREY = "#64748b";
const FAINT = "#cbd5e1";

const SCENES = [
  {
    label: "끝 시점에서 시작",
    summary: "δ₄ = ∂ℓ₄/∂h₄",
    note: "네 시점만 있다고 가정하자(T=4). 마지막 상태 h₄ 뒤에는 다음 상태가 없다. δ₄에는 ℓ₄에서 직접 온 기울기만 들어간다.",
  },
  {
    label: "한 칸 앞으로",
    summary: "δ₃ = ∂ℓ₃/∂h₃ + J₄ᵀδ₄",
    note: "h₃는 ℓ₃에 직접 쓰이고 h₄를 거쳐 ℓ₄에도 영향을 준다. J₄=∂h₄/∂h₃를 전치해 δ₄에 곱한 뒤 직접 온 기울기에 더한다.",
  },
  {
    label: "앞 결과를 재사용",
    summary: "δ₂ = ∂ℓ₂/∂h₂ + J₃ᵀδ₃",
    note: "δ₃에 이미 ℓ₃과 ℓ₄의 영향이 담겨 있다. 이 값을 h₂로 전달해 직접 온 기울기에 더하면 세 손실 ℓ₂, ℓ₃, ℓ₄의 영향이 모두 반영된다.",
  },
  {
    label: "첫 상태까지",
    summary: "δ₁ = ∂ℓ₁/∂h₁ + J₂ᵀδ₂",
    note: "끝에서 한 번 거슬러 오면 δ₁에 ℓ₁부터 ℓ₄까지 네 손실의 영향이 모두 반영된다. ℓ₄의 영향은 J₄ᵀ, J₃ᵀ, J₂ᵀ를 차례로 거쳐 h₁에 닿는다.",
  },
] as const;

function Arrowheads() {
  return (
    <defs>
      {[
        ["sgr-red", RED],
        ["sgr-blue", BLUE],
        ["sgr-grey", GREY],
        ["sgr-faint", FAINT],
      ].map(([id, color]) => (
        <marker key={id} id={id} viewBox="0 0 8 8" refX={7} refY={4} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
          <path d="M0 0 L8 4 L0 8 z" fill={color} />
        </marker>
      ))}
    </defs>
  );
}

export default function StateGradientRecursionViz() {
  return (
    <SceneShell
      eyebrow="끝에서부터 구하는 δ"
      title="지금 들어온 기울기에 다음 상태에서 돌아온 기울기를 더한다"
      description="네 시점으로 펼친 그림이다(T=4는 가정). 회색은 순방향 계산, 빨간색은 지금 더하는 두 경로, 파란색은 이미 계산한 경로다. δₜ는 hₜ가 전체 손실에 미치는 영향을 나타낸다."
      ariaLabel="네 시점으로 펼친 RNN에서 상태의 기울기 δ를 끝 시점부터 거꾸로 계산하는 순서"
      scenes={SCENES}
      render={(active) => {
        const current = 3 - active;
        const stateOf = (index: number) => (index === current ? "now" : index > current ? "done" : "todo");
        const colorOf = (index: number) => {
          const state = stateOf(index);
          return state === "now" ? RED : state === "done" ? BLUE : FAINT;
        };
        const markerOf = (index: number) => {
          const state = stateOf(index);
          return state === "now" ? "url(#sgr-red)" : state === "done" ? "url(#sgr-blue)" : "url(#sgr-faint)";
        };
        const losses = SUB.slice(current).map((sub) => `ℓ${sub}`).join(" · ");
        return (
          <svg viewBox="0 -6 360 206" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].summary}. δ${SUB[current]}에 반영된 손실: ${losses}`}>
            <Arrowheads />
            <text x={180} y={14} textAnchor="middle" fontSize={16} fill="#475569">
              {`δ${SUB[current]}에 반영된 손실: ${losses}`}
            </text>
            {XS.slice(0, 3).map((x, index) => (
              <line key={`f-${x}`} x1={x + 23} y1={H_Y} x2={XS[index + 1] - 25} y2={H_Y} stroke={GREY} strokeWidth={1} markerEnd="url(#sgr-grey)" />
            ))}
            {XS.map((x, index) => {
              const color = colorOf(index);
              const lossIncluded = index >= current;
              return (
                <g key={`n-${x}`}>
                  <rect x={x - 18} y={L_Y - 12} width={36} height={24} rx={4} fill="#ffffff" stroke={lossIncluded ? BLUE : FAINT} strokeWidth={lossIncluded ? 1.25 : 1} />
                  <text x={x} y={L_Y + 4} textAnchor="middle" fontSize={16} fill={lossIncluded ? "#1e3a8a" : "#64748b"}>{`ℓ${SUB[index]}`}</text>
                  <line key={color} x1={x} y1={L_Y + 13} x2={x} y2={H_Y - 21} stroke={color} strokeWidth={stateOf(index) === "now" ? 1.25 : 1} markerEnd={markerOf(index)} />
                  <rect x={x - 22} y={H_Y - 18} width={44} height={36} rx={4} fill="#ffffff" stroke={stateOf(index) === "todo" ? GREY : color} strokeWidth={stateOf(index) === "now" ? 1.25 : 1} />
                  <text x={x} y={H_Y - 3} textAnchor="middle" fontSize={16} fill="#0f172a">{`h${SUB[index]}`}</text>
                  <text x={x} y={H_Y + 12} textAnchor="middle" fontSize={14} fontWeight={700} fill={stateOf(index) === "todo" ? "#64748b" : color}>
                    {stateOf(index) === "todo" ? "δ 대기" : `δ${SUB[index]}`}
                  </text>
                </g>
              );
            })}
            {XS.slice(0, 3).map((x, index) => {
              const next = XS[index + 1];
              const color = colorOf(index);
              const mid = (x + next) / 2;
              return (
                <g key={`b-${x}`}>
                  <path key={color} d={`M ${next - 8} ${H_Y + 19} Q ${mid} ${H_Y + 50} ${x + 8} ${H_Y + 21}`} fill="none" stroke={color} strokeWidth={stateOf(index) === "now" ? 1.25 : 1} markerEnd={markerOf(index)} />
                  <text x={mid} y={H_Y + 60} textAnchor="middle" fontSize={14} fill={stateOf(index) === "todo" ? "#64748b" : color}>{`J${SUB[index + 1]}ᵀ`}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
