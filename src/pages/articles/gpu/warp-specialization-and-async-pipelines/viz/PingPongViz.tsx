import SceneShell from "./SceneShell";

/**
 * 본문 대응: #software-pipelining — consumer warpgroup 둘이 차례를 엇갈려 서로 다른 자원을 동시에 쓰는 ping-pong.
 * CUTLASS: 한쪽 mainloop(wgmma) 동안 다른 쪽 epilogue. FlashAttention-3: 한쪽 GEMM 동안 다른 쪽 softmax exp.
 * 칸 길이를 모두 같게 둔 것은 설명용 가정이다(본문은 길이를 정하지 않음).
 */
type Kind = "tc" | "other" | "wait";

interface Cell {
  text: string;
  kind: Kind;
}

interface Plan {
  wg1: readonly Cell[];
  wg2: readonly Cell[];
  otherName: string;
}

const PLANS: readonly Plan[] = [
  {
    wg1: [
      { text: "주 반복문", kind: "tc" },
      { text: "마무리", kind: "other" },
      { text: "주 반복문", kind: "tc" },
      { text: "마무리", kind: "other" },
    ],
    wg2: [
      { text: "대기", kind: "wait" },
      { text: "주 반복문", kind: "tc" },
      { text: "마무리", kind: "other" },
      { text: "주 반복문", kind: "tc" },
    ],
    otherName: "결과 쓰기",
  },
  {
    wg1: [
      { text: "행렬곱", kind: "tc" },
      { text: "지수 함수", kind: "other" },
      { text: "행렬곱", kind: "tc" },
      { text: "지수 함수", kind: "other" },
    ],
    wg2: [
      { text: "지수 함수", kind: "other" },
      { text: "행렬곱", kind: "tc" },
      { text: "지수 함수", kind: "other" },
      { text: "행렬곱", kind: "tc" },
    ],
    otherName: "다기능 장치",
  },
];

const SCENES = [
  { label: "CUTLASS의 핑퐁 방식", summary: "주 반복문과 에필로그", note: "두 그룹은 서로 다른 출력 타일을 맡는다. 순서를 정하는 배리어를 써서 한쪽의 주 반복문이 wgmma를 실행하는 동안 다른 쪽은 에필로그를 실행한다. 텐서 코어에서 계산하는 동안 메모리에 결과를 쓸 수 있다." },
  { label: "플래시어텐션 3", summary: "행렬곱과 지수 함수", note: "번호가 붙은 배리어로 첫 그룹의 행렬곱을 먼저 시작한다. 그동안 두 번째 그룹은 소프트맥스에 필요한 지수 함수를 계산한다. 텐서 코어와 다기능 연산 장치가 동시에 일할 수 있다." },
] as const;

const C = { tc: "#d97706", other: "#0284c7", wait: "#94a3b8", base: "#64748b" } as const;
const X0 = 84;
const SLOT = 66;
const ROWS = [
  { key: "wg1", label: "1번 그룹", y: 28 },
  { key: "wg2", label: "2번 그룹", y: 58 },
] as const;

export default function PingPongViz() {
  return (
    <SceneShell
      eyebrow="두 그룹의 핑퐁 방식"
      title="두 그룹이 차례를 바꾸며 서로 다른 장치를 함께 쓴다"
      description="시간은 오른쪽으로 흐른다. 설명을 위해 한 칸의 길이를 같게 잡았다. 실제로 걸리는 시간은 커널마다 다르다. 아래 두 줄에서는 위의 일을 장치별로 다시 모았다."
      ariaLabel="두 소비자 워프 그룹이 번갈아 텐서 코어와 다른 연산 장치를 사용하는 시간표"
      scenes={SCENES}
      render={(active) => {
        const plan = PLANS[active];
        const lanes = [plan.wg1, plan.wg2] as const;
        const tcOwner = (slot: number) => (plan.wg1[slot].kind === "tc" ? 1 : plan.wg2[slot].kind === "tc" ? 2 : 0);
        const otherOwner = (slot: number) => (plan.wg1[slot].kind === "other" ? 1 : plan.wg2[slot].kind === "other" ? 2 : 0);
        return (
          <svg viewBox="0 0 360 170" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={X0} y={14} fontSize={12} fill="currentColor" opacity={0.7}>시간 →</text>
            {ROWS.map((row, laneIndex) => (
              <g key={row.key}>
                <text x={X0 - 6} y={row.y + 15} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">{row.label}</text>
                {lanes[laneIndex].map((cell, slot) => (
                  <g key={slot}>
                    <rect
                      x={X0 + slot * SLOT + 1}
                      y={row.y}
                      width={SLOT - 2}
                      height={22}
                      rx={4}
                      fill={cell.kind === "wait" ? "none" : `${C[cell.kind]}33`}
                      stroke={C[cell.kind]}
                      strokeWidth={1}
                      strokeDasharray={cell.kind === "wait" ? "3 3" : undefined}
                    />
                    <text x={X0 + slot * SLOT + SLOT / 2} y={row.y + 15} textAnchor="middle" fontSize={12} fill="currentColor">{cell.text}</text>
                  </g>
                ))}
              </g>
            ))}

            <line x1={8} y1={96} x2={352} y2={96} stroke={C.base} strokeWidth={1} opacity={0.4} />
            {[
              { label: "텐서 코어", y: 108, owner: tcOwner, color: C.tc },
              { label: plan.otherName, y: 138, owner: otherOwner, color: C.other },
            ].map((res) => (
              <g key={res.label}>
                <text x={X0 - 6} y={res.y + 13} textAnchor="end" fontSize={12} fill="currentColor">{res.label}</text>
                {[0, 1, 2, 3].map((slot) => {
                  const owner = res.owner(slot);
                  return (
                    <g key={slot}>
                      <rect
                        x={X0 + slot * SLOT + 1}
                        y={res.y}
                        width={SLOT - 2}
                        height={18}
                        rx={4}
                        fill={owner ? res.color : "none"}
                        fillOpacity={owner ? 0.75 : 0}
                        stroke={owner ? res.color : C.wait}
                        strokeWidth={1}
                        strokeDasharray={owner ? undefined : "3 3"}
                      />
                      <text x={X0 + slot * SLOT + SLOT / 2} y={res.y + 13} textAnchor="middle" fontSize={12} fill={owner ? "#ffffff" : "currentColor"} opacity={owner ? 1 : 0.6}>
                        {owner ? `WG${owner}` : "빔"}
                      </text>
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
        );
      }}
    />
  );
}
