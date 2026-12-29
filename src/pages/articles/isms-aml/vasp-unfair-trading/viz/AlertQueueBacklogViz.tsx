import SceneShell from "./SurveillanceSceneShell";

/**
 * 본문 대응: #manipulation-surveillance-case 계산 예 — alert 480건 × 10분 = 4,800분, analyst 4명 × 360분 = 1,440분, Q ≈ 3.33.
 * 하루에 남는 일: 4,800 − 1,440 = 3,360분 = 336건. 같은 유입이 매일 반복된다고 가정하면 1~5일 누적 336·672·1,008·1,344·1,680건.
 * Q = 1 경계(다른 둘은 그대로): alert 1,440/10 = 144건, 건당 1,440/480 = 3분, 인원 4,800/360 ≈ 13.3 → 14명.
 */
const ALERTS = 480;
const MIN_PER = 10;
const ANALYSTS = 4;
const MIN_EACH = 360;
const NEED = ALERTS * MIN_PER;
const HAVE = ANALYSTS * MIN_EACH;
const Q = NEED / HAVE;
const LEFT_PER_DAY = (NEED - HAVE) / MIN_PER;
const DAYS = [1, 2, 3, 4, 5] as const;
const fmt = (v: number) => v.toLocaleString("en-US");

const LEVERS = [
  { name: "하루 경보", from: `${ALERTS}건`, to: `${HAVE / MIN_PER}건` },
  { name: "건당 검토", from: `${MIN_PER}분`, to: `${HAVE / ALERTS}분` },
  { name: "담당자", from: `${ANALYSTS}명`, to: `${Math.ceil(NEED / MIN_EACH)}명 (${(NEED / MIN_EACH).toFixed(1)})` },
] as const;

const SCENES = [
  {
    label: "검토 시간",
    summary: `Q = ${fmt(NEED)} / ${fmt(HAVE)} ≈ ${Q.toFixed(2)}`,
    note: "경보 480건을 건당 10분씩 검토하면 4,800분이 필요하다. 네 명이 한 사람당 360분을 쓰면 1,440분이 된다. 필요한 시간이 쓸 수 있는 시간의 약 3.33배다.",
  },
  {
    label: "쌓이는 경보",
    summary: `하루 ${fmt(LEFT_PER_DAY)}건씩 누적`,
    note: "하루에 144건을 검토하고 나면 336건을 못 본 채 다음 날로 넘긴다. 매일 480건이 들어오고 처리 속도도 같다면 닷새 뒤에는 1,680건이 쌓인다.",
  },
  {
    label: "산술 비교",
    summary: "한 조건씩 바꿨을 때",
    note: "건당 시간과 담당자 수를 고정하면 하루 144건까지 처리할 수 있다. 480건을 모두 보려면 같은 네 명이 한 건을 평균 3분에 보거나, 한 건에 10분씩 쓸 경우 최소 14명이 필요하다. 검토 품질과 긴급한 사안의 처리 시간은 별도로 확인한다.",
  },
] as const;

const W = 360;
const H = 204;
const BX = 70;
const BW = 270;
const bar = (min: number) => (min / NEED) * BW;

export default function AlertQueueBacklogViz() {
  return (
    <SceneShell
      eyebrow="Review capacity"
      title="네 명이 하루 경보 480건을 다 볼 수 있을까?"
      description="한 건에 평균 10분, 한 사람의 검토 시간은 하루 360분으로 가정했다. 위쪽 막대는 시간, 둘째 장면 아래쪽 막대는 처리하지 못한 경보 건수를 나타낸다."
      ariaLabel="경보를 검토할 시간과 쓸 수 있는 시간을 비교하고 닷새 동안 쌓이는 경보와 한 조건만 바꿀 때의 결과를 확인한다"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <text x={4} y={30} fontSize={11} fontWeight={700} fill="#334155">필요</text>
          <rect x={BX} y={20} width={bar(NEED)} height={14} fill="#d97706" opacity={0.85} />
          <text x={BX + bar(NEED) - 4} y={31} textAnchor="end" fontSize={11} fontWeight={700} fill="#ffffff">{fmt(NEED)}분</text>
          <text x={4} y={56} fontSize={11} fontWeight={700} fill="#334155">가용</text>
          <rect x={BX} y={46} width={bar(HAVE)} height={14} fill="#2563eb" opacity={0.85} />
          <text x={BX + bar(HAVE) + 4} y={57} fontSize={11} fontWeight={700} fill="#1d4ed8">{fmt(HAVE)}분</text>
          <rect x={BX + bar(HAVE)} y={46} width={bar(NEED) - bar(HAVE)} height={14} fill="none" stroke="#d97706" strokeWidth={1} strokeDasharray="3 3" opacity={active >= 1 ? 1 : 0} />
          {active >= 1 && <text x={BX + bar(NEED) - 4} y={74} textAnchor="end" fontSize={10} fill="#b45309">부족한 시간 {fmt(NEED - HAVE)}분 = {fmt(LEFT_PER_DAY)}건</text>}

          {active === 0 && (
            <g>
              <text x={W / 2} y={128} textAnchor="middle" fontSize={20} fontWeight={700} fill="#0f172a">Q ≈ {Q.toFixed(2)}</text>
              <text x={W / 2} y={150} textAnchor="middle" fontSize={11} fill="#64748b">1을 넘으면 하루에 다 검토하지 못한다</text>
            </g>
          )}

          {active === 1 && (
            <g>
              <text x={4} y={98} fontSize={11} fontWeight={700} fill="#334155">쌓인 경보 수 (매일 480건 접수)</text>
              {DAYS.map((d, i) => {
                const v = LEFT_PER_DAY * d;
                const h = (v / (LEFT_PER_DAY * 5)) * 70;
                const x = 70 + i * 56;
                return (
                  <g key={d}>
                    <rect x={x} y={180 - h} width={34} height={h} fill="#d97706" opacity={0.75} />
                    <text x={x + 17} y={176 - h} textAnchor="middle" fontSize={10} fontWeight={700} fill="#92400e">{fmt(v)}</text>
                    <text x={x + 17} y={194} textAnchor="middle" fontSize={10} fill="#64748b">{d}일</text>
                  </g>
                );
              })}
              <line x1={64} x2={W - 8} y1={180} y2={180} stroke="#94a3b8" strokeWidth={1} />
            </g>
          )}

          {active === 2 && (
            <g>
              <text x={4} y={98} fontSize={11} fontWeight={700} fill="#334155">한 조건만 바꿔 하루 안에 검토하려면</text>
              {LEVERS.map((lv, i) => {
                const y = 122 + i * 26;
                return (
                  <g key={lv.name}>
                    <text x={4} y={y + 4} fontSize={11} fill="#334155">{lv.name}</text>
                    <text x={120} y={y + 4} fontSize={11} fontWeight={700} fill="#b45309">{lv.from}</text>
                    <text x={170} y={y + 4} fontSize={11} fill="#64748b">→</text>
                    <text x={190} y={y + 4} fontSize={11} fontWeight={700} fill="#1d4ed8">{lv.to}</text>
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      )}
    />
  );
}
