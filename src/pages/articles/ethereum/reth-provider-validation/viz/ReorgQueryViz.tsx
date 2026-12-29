import SceneShell from "./SceneShell";

/**
 * 본문 대응: #experiment 03 · Reorg — H1000을 비정본으로 만들고 number query와 hash query를 분리한다.
 * #baseline: number selector는 먼저 canonical hash로 해석한 뒤 같은 hash query와 비교한다.
 * 새 정본 블록 이름 H1000′은 설명용 가정.
 */
const SCENES = [
  {
    label: "기준 체인 변경 전",
    summary: "번호 1,000 = H1000",
    note: "기준 체인의 1,000번 블록은 H1000이다. 지금은 번호와 해시가 같은 블록을 가리킨다.",
  },
  {
    label: "기준 체인 변경 뒤",
    summary: "H1000은 이전 갈래에 남음",
    note: "기준 체인이 다른 갈래로 바뀌는 일을 체인 재구성이라고 한다. 999 다음에 H1000′이 새 기준 블록으로 선택됐다고 하자. H1000은 예전 갈래에 남는다.",
  },
  {
    label: "번호로 조회",
    summary: "1,000 → H1000′ → 비교",
    note: "번호 1,000으로 찾은 새 해시는 H1000′이다. 번호로 조회한 답이 H1000′을 직접 지정한 답과 같은지 확인한다.",
  },
  {
    label: "해시로 조회",
    summary: "따로 정한 계약",
    note: "예전 해시 H1000을 직접 지정한 결과는 따로 기록한다. 값을 줄지 오류를 낼지는 보관한 범위와 지원 조건에 달려 있다. 여기서는 어느 쪽이 나올지 미리 정하지 않는다.",
  },
] as const;

const BLUE = "#2563eb";
const AMBER = "#b45309";
const MUTED = "#94a3b8";
const TEXT = "#64748b";
const INK = "#0f172a";

function Block({ x, y, label, tone, dashed = false }: { x: number; y: number; label: string; tone: "plain" | "canon" | "off"; dashed?: boolean }) {
  const stroke = tone === "canon" ? BLUE : tone === "off" ? AMBER : MUTED;
  const fill = tone === "canon" ? "#dbeafe" : "#ffffff";
  return (
    <g>
      <rect x={x} y={y} width={58} height={26} rx={4} fill={fill} stroke={stroke} strokeWidth={tone === "plain" ? 1 : 1.25} strokeDasharray={dashed ? "3 3" : undefined} />
      <text x={x + 29} y={y + 17} textAnchor="middle" fontSize={11.5} fontWeight={tone === "plain" ? 400 : 700} fill={tone === "canon" ? BLUE : tone === "off" ? AMBER : TEXT}>{label}</text>
    </g>
  );
}

export default function ReorgQueryViz() {
  return (
    <SceneShell
      eyebrow="03 · Reorg"
      title="기준 체인이 바뀌면 번호와 해시가 다른 블록을 가리킬 수 있다"
      description="파란 칸은 현재 기준 체인이다. 주황 점선은 예전 갈래에 남은 블록이다. 오른쪽은 번호와 해시가 가리키는 블록이다."
      note="H1000′은 새 기준 블록에 붙인 예시 이름이다. H1000의 응답은 정하지 않았다."
      ariaLabel="기준 체인을 바꾼 뒤 번호 1,000은 새 블록을 가리키고 해시 H1000은 이전 갈래의 블록을 가리키는 과정"
      scenes={SCENES}
      render={(active) => {
        const after = active >= 1;
        const numberFrom = after ? 109 : 43;
        const numberTop = after ? 98 : 8;
        const hashTop = after ? 32 : 46;
        return (
          <svg viewBox="0 0 360 140" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <Block x={6} y={63} label="998" tone="canon" />
            <line x1={64} x2={82} y1={76} y2={76} stroke={BLUE} strokeWidth={1} />
            <Block x={82} y={63} label="999" tone="canon" />
            <path d="M 140 76 L 158 43" fill="none" stroke={after ? AMBER : BLUE} strokeWidth={1} strokeDasharray={after ? "3 3" : undefined} />
            <Block x={158} y={30} label="H1000" tone={after ? "off" : "canon"} dashed={after} />
            {after && (
              <g>
                <path d="M 140 76 L 158 109" fill="none" stroke={BLUE} strokeWidth={1} />
                <Block x={158} y={96} label="H1000′" tone="canon" />
              </g>
            )}
            {active === 0 && <text x={187} y={122} textAnchor="middle" fontSize={10.5} fill={TEXT}>(아직 다른 갈래 없음)</text>}
            {/* number 1,000 꼬리표: 정본 1,000번 블록을 가리킵니다 */}
            <g opacity={active === 3 ? 0.35 : 1}>
              <line x1={216} x2={252} y1={numberFrom} y2={numberTop + 11} stroke={BLUE} strokeWidth={1} />
              <rect x={252} y={numberTop} width={102} height={22} rx={4} fill="#ffffff" stroke={BLUE} strokeWidth={active === 2 ? 1.25 : 1} />
              <text x={303} y={numberTop + 15} textAnchor="middle" fontSize={11} fontWeight={700} fill={BLUE}>번호 1,000</text>
            </g>
            {/* hash H1000 꼬리표: reorg 뒤에는 결과를 정하지 않은 계약으로 표시 */}
            <g opacity={active === 2 ? 0.35 : 1}>
              <line x1={216} x2={252} y1={43} y2={hashTop + 11} stroke={after ? AMBER : INK} strokeWidth={1} />
              <rect x={252} y={hashTop} width={102} height={22} rx={4} fill="#ffffff" stroke={after ? AMBER : INK} strokeWidth={active === 3 ? 1.25 : 1} />
              <text x={303} y={hashTop + 15} textAnchor="middle" fontSize={11} fontWeight={700} fill={after ? AMBER : INK}>{after ? "해시 H1000 → ?" : "해시 H1000"}</text>
            </g>
            {active === 2 && (
              <text x={303} y={134} textAnchor="middle" fontSize={10.5} fill={BLUE}>H1000′과 대조</text>
            )}
          </svg>
        );
      }}
    />
  );
}
