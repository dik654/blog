import SceneShell from "./SceneShell";

/**
 * 본문 대응: #fp-montgomery — w=8(radix 256)에서 506=[250,1]과 3=[3,0]을 곱한다.
 * 0번 자리: 250×3=750 → z0=238, carry 2. 1번 자리: 1×3 + 250×0 + 2 = 5 → z1=5, carry 0.
 * 결과 [238,5] = 238 + 5×256 = 1518 = 506×3. carry를 버리면 [238,3] = 1006.
 */
const RADIX = 256;
const A = [250, 1] as const;
const B = [3, 0] as const;
interface Term {
  name: string;
  i: number;
  j: number;
}
const COLS: readonly { k: number; terms: readonly Term[] }[] = [
  { k: 0, terms: [{ name: "a₀b₀", i: 0, j: 0 }] },
  { k: 1, terms: [{ name: "a₁b₀", i: 1, j: 0 }, { name: "a₀b₁", i: 0, j: 1 }] },
  { k: 2, terms: [{ name: "a₁b₁", i: 1, j: 1 }] },
];
const partial = (i: number, j: number) => (A as readonly number[])[i] * (B as readonly number[])[j];
const colSum = COLS.map((col) => col.terms.reduce<number>((sum, t) => sum + partial(t.i, t.j), 0));
const T = colSum.reduce<number[]>((acc, s, k) => [...acc, s + (k === 0 ? 0 : Math.floor(acc[k - 1] / RADIX))], []);
const CARRY_IN = T.map((_, k) => (k === 0 ? 0 : Math.floor(T[k - 1] / RADIX)));
const Z = T.map((t) => t % RADIX);
const Z_NO_CARRY = colSum.map((s) => s % RADIX);
const value = (limbs: readonly number[]) => limbs.reduce<number>((sum, l, k) => sum + l * RADIX ** k, 0);

const CX: readonly number[] = [64, 180, 296];
const COL_W = 100;

const SCENES = [
  {
    label: "같은 자리에 부분곱을 모은다",
    summary: "750 | 3 + 0 | 0",
    note: "두 입력의 i번 자리와 j번 자리를 곱한 값은 i+j번 자리에 모인다. 부분곱 네 개는 함께 계산할 수 있다. 각 자리에 어떤 숫자가 남을지는 올림을 받아야 알 수 있다.",
  },
  {
    label: "0번 자리",
    summary: "750 → 238을 쓰고 2를 올림",
    note: "750은 한 자리가 담을 수 있는 0~255를 넘는다. 256으로 나눈 나머지 238을 남기고 몫 2를 다음 자리로 보낸다.",
  },
  {
    label: "1번 자리",
    summary: "2 + 3 + 0 = 5",
    note: "1번 자리에 있는 3과 0에 앞자리의 올림 2를 더한다. 올림이 도착하면 1번 자리에 5를 쓸 수 있다.",
  },
  {
    label: "결과",
    summary: `[238, 5] = ${value(Z)} = 506×3`,
    note: "2번 자리는 0이고 올림도 없다. [238, 5]를 원래 수로 읽으면 238+5×256=1518이다. 506×3과 같다.",
  },
  {
    label: "올림을 빼먹으면 어떻게 될까",
    summary: `[238, 3] = ${value(Z_NO_CARRY)} ≠ 1518`,
    note: "각 자리에서 낮은 8비트만 남기고 올림을 버리면 1번 자리가 3에 머문다. 238+3×256=1006이므로 506×3보다 512만큼 작다.",
  },
] as const;

export default function CarryChainViz() {
  return (
    <SceneShell
      eyebrow="큰 정수의 곱셈"
      title="앞자리의 올림을 받아야 다음 자리가 정해진다"
      description="한 자리에 8비트씩 써서 0부터 255까지 담는다. k번 자리의 가중치는 256의 k제곱이다. 이 방식으로 506을 [250, 1], 3을 [3, 0]으로 써서 곱한다."
      ariaLabel="506과 3을 256진법으로 곱할 때 올림이 다음 자리에 더해지는 과정"
      scenes={SCENES}
      render={(active) => {
        const noCarry = active === 4;
        const done = noCarry ? 3 : active === 0 ? 0 : active === 3 ? 3 : active;
        return (
          <svg viewBox="0 0 360 232" className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {COLS.map((col, k) => {
              const x = CX[k];
              const settled = k < done;
              const focus = !noCarry && active > 0 && active < 3 && k === active - 1;
              const tShown = noCarry ? colSum[k] : T[k];
              const zShown = noCarry ? Z_NO_CARRY[k] : Z[k];
              const carryIn = noCarry ? 0 : CARRY_IN[k];
              return (
                <g key={col.k}>
                  <rect x={x - COL_W / 2 + 4} y={8} width={COL_W - 8} height={176} rx={8} fill="none" stroke={focus ? "#2563eb" : "#cbd5e1"} strokeWidth={1} />
                  <text x={x} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">{col.k}번 자리</text>
                  <text x={x} y={40} textAnchor="middle" fontSize={13} fill="#64748b">자리값 {k === 0 ? "1" : k === 1 ? "256" : "256²"}</text>
                  {col.terms.map((t, ti) => (
                    <text key={t.name} x={x} y={62 + ti * 16} textAnchor="middle" fontSize={13} fill="#334155">
                      {t.name} {(A as readonly number[])[t.i]}×{(B as readonly number[])[t.j]}={partial(t.i, t.j)}
                    </text>
                  ))}
                  <text x={x} y={110} textAnchor="middle" fontSize={13} fill={k > 0 && settled && carryIn > 0 ? "#d97706" : "#64748b"}>
                    받은 올림 {k === 0 ? "—" : settled ? `+${carryIn}` : "?"}
                  </text>
                  <text x={x} y={132} textAnchor="middle" fontSize={13} fontWeight={700} fill={settled ? "#334155" : "#94a3b8"}>
                    t{k === 0 ? "₀" : k === 1 ? "₁" : "₂"} = {settled ? tShown : "?"}
                  </text>
                  <rect x={x - 30} y={144} width={60} height={28} rx={6} fill={settled ? (noCarry && k === 1 ? "#fee2e2" : "#dbeafe") : "none"} stroke={settled ? (noCarry && k === 1 ? "#dc2626" : "#2563eb") : "#cbd5e1"} strokeWidth={1} strokeDasharray={settled ? undefined : "3 3"} />
                  <text x={x} y={163} textAnchor="middle" fontSize={13} fontWeight={700} fill={settled ? (noCarry && k === 1 ? "#b91c1c" : "#1d4ed8") : "#94a3b8"}>
                    {settled ? zShown : "?"}
                  </text>
                  {k < 2 && settled && CARRY_IN[k + 1] > 0 && (
                    <g>
                      <line x1={x + 32} x2={CX[k + 1] - 42} y1={128} y2={113} stroke={noCarry ? "#dc2626" : "#d97706"} strokeWidth={1} strokeDasharray={noCarry ? "3 3" : undefined} />
                      {noCarry && (
                        <text x={(x + CX[k + 1]) / 2} y={121} textAnchor="middle" fontSize={13} fontWeight={700} fill="#dc2626">✕</text>
                      )}
                    </g>
                  )}
                </g>
              );
            })}
            <text x={14} y={205} fontSize={13} fill="#64748b">계산 결과</text>
            <text x={14} y={224} fontSize={13} fontWeight={700} fill={noCarry ? "#b91c1c" : "#334155"}>
              {done === 3 ? (noCarry ? "238 + 3×256 = 1006 (틀림)" : "238 + 5×256 + 0 = 1518") : "아직 확정 안 됨"}
            </text>
          </svg>
        );
      }}
    />
  );
}
