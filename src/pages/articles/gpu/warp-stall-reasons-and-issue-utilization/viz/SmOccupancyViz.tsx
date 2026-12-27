import SceneShell from "./SceneShell";

/**
 * 본문 대응: #sm-utilization — SM 132개, block 66개면 66개가 빈다. 배수가 아니면 tail.
 * SM 하나에 block 하나(가정). tail 의 block 198개와 wave 길이가 같다는 조건은 가정: (132 + 66) / (132 × 2) = 75%.
 */
const TOTAL = 132;
const COLS = 12;
const CELL = 12;
const FILLED = "#2563eb";

const SCENES = [
  { label: "블록 66개", summary: "66 / 132 = 50%", note: "SM 하나에 블록 하나씩 배치하면 SM의 절반이 처음부터 끝까지 빈다. SM 이용률이 50%를 넘을 수 없는 이유는 블록 수에 있다." },
  { label: "마지막 차례", summary: "블록 198개 가정", note: "처음에 블록 132개를 한꺼번에 실행하면 마지막 차례에는 66개만 남는다. 두 차례의 길이가 같다면 SM 이용률은 평균 75%다." },
  { label: "높은 발행률", summary: "빈 SM은 제외", note: "발행률은 워프가 있던 클록을 기준으로 계산한다. 일하는 66개의 발행률이 아무리 높아도 나머지 66개는 빈 채로 남는다." },
] as const;

function SmGrid({ x, y, filled, tint = FILLED }: { x: number; y: number; filled: number; tint?: string }) {
  return (
    <g>
      {Array.from({ length: TOTAL }, (_, index) => {
        const on = index < filled;
        return (
          <rect
            key={index}
            x={x + (index % COLS) * CELL}
            y={y + Math.floor(index / COLS) * CELL}
            width={CELL - 2}
            height={CELL - 2}
            fill={on ? tint : "none"}
            fillOpacity={on ? 0.55 : 1}
            stroke={on ? tint : "#94a3b8"}
            strokeOpacity={on ? 1 : 0.55}
            strokeWidth={1}
            strokeDasharray={on ? undefined : "2 2"}
          />
        );
      })}
    </g>
  );
}

export default function SmOccupancyViz() {
  return (
    <SceneShell
      eyebrow="SM 지도"
      title="SM 132개에 블록 66개를 배치하면 처음부터 절반이 빈다"
      description="네모 한 칸은 SM 하나다. 워프가 있으면 칸을 채우고 비면 점선으로 표시했다. SM 132개와 블록 66개는 가정값이다."
      ariaLabel="SM 132개에 블록을 배치했을 때 마지막 차례의 빈자리와 발행률의 관계"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 172" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active === 1 ? (
            <g>
              <text x={0} y={14} fontSize={12} fontWeight={700} fill="currentColor">첫 차례 132개</text>
              <SmGrid x={0} y={24} filled={132} />
              <text x={200} y={14} fontSize={12} fontWeight={700} fill="currentColor">마지막 66개</text>
              <SmGrid x={200} y={24} filled={66} />
              <text x={162} y={90} textAnchor="middle" fontSize={15} fill="currentColor">→</text>
            </g>
          ) : (
            <g>
              <SmGrid x={0} y={24} filled={66} />
              <text x={0} y={14} fontSize={12} fontWeight={700} fill="currentColor">SM 132개</text>
              {active === 0 ? (
                <g fontSize={13} fill="currentColor">
                  <text x={170} y={52}>일하는 SM 66개</text>
                  <text x={170} y={76}>빈 SM 66개</text>
                  <text x={170} y={110} fontWeight={700}>SM 이용률</text>
                  <text x={170} y={130} fontWeight={700}>상한 50%</text>
                </g>
              ) : (
                <g fontSize={13} fill="currentColor">
                  <text x={170} y={52} fontWeight={700}>발행률의 분모</text>
                  <text x={170} y={72}>일한 66개의 클록</text>
                  <text x={170} y={110} fontWeight={700}>점선 66개</text>
                  <text x={170} y={130}>SM 이용률 하락</text>
                </g>
              )}
            </g>
          )}
        </svg>
      )}
    />
  );
}
