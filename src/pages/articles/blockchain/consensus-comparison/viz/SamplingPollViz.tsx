import SceneShell from "./SceneShell";

/**
 * 본문 대응: #evidence — sampling 계열은 작은 peer 표본을 여러 번 뽑아 선호와 confidence를 갱신하고,
 * sample size·threshold·연속 성공 횟수와 표본 전제가 결과의 일부다.
 * 표본 5, 문턱 4, 필요 연속 성공 3, 여섯 번의 poll 응답은 설명용 가정이다.
 * 문턱 4: 4,5,3,4,5,4 → 연속 1,2,0,1,2,3 → 여섯 번째에 결정.
 * 문턱 5: 성공은 2·5번째뿐 → 최대 연속 1 → 아직 결정 없음.
 */
const SAMPLE = 5;
const NEED = 3;
const AGREE = [4, 5, 3, 4, 5, 4] as const;

function streaks(threshold: number) {
  return AGREE.reduce<number[]>((acc, agree) => {
    const prev = acc.length ? acc[acc.length - 1] : 0;
    return [...acc, agree >= threshold ? prev + 1 : 0];
  }, []);
}
const STREAK_4 = streaks(4);
const STREAK_5 = streaks(5);

const SCENES = [
  { label: "조사 1", summary: "A 4/5 → 연속 1", note: "이 노드는 지금 A를 선호한다. 다른 노드 5곳을 뽑아 물어보고 4곳 이상이 A라고 답하면 성공으로 센다. 4곳이 A를 택해 처음으로 문턱을 넘었다. 연속 성공 횟수는 1이다." },
  { label: "조사 2", summary: "A 5/5 → 연속 2", note: "새로 뽑은 5곳 모두 A라고 답했다. 연속 성공 횟수가 2로 늘었다." },
  { label: "조사 3", summary: "A 3/5 → 연속 0", note: "A라고 답한 곳은 3곳뿐이다. 문턱인 4에 못 미쳐 연속 성공 횟수가 0으로 돌아간다." },
  { label: "조사 4~5", summary: "A 4/5, 5/5 → 연속 2", note: "다시 두 번 연속 문턱에 닿거나 넘었다. 연속 성공 횟수는 2로, 결정에 필요한 3회에는 아직 모자란다." },
  { label: "조사 6", summary: "A 4/5 → 연속 3 → 결정", note: "세 번 연속 성공해 이 노드는 A를 선택한다. 이 결정은 이 노드의 판단이다. 오류 확률은 설정과 표본에 관한 전제에 따라 달라진다." },
  { label: "문턱만 5로", summary: "같은 응답 → 아직 결정 없음", note: "같은 응답에서 문턱만 5로 높이면 2번째와 5번째 조사만 성공한다. 연속 성공은 1회를 넘지 못한다. 응답이 같아도 설정에 따라 결과가 달라진다." },
] as const;

const SHOWN = [1, 2, 3, 5, 6, 6] as const;
const C_A = "#2563eb";
const C_OTHER = "#cbd5e1";

export default function SamplingPollViz() {
  return (
    <SceneShell
      eyebrow="반복 표본"
      title="문턱을 몇 번 연속으로 채웠는지 센다"
      description="한 열은 조사 한 번, 점 하나는 뽑힌 노드 한 곳이다. 표본 5곳, 문턱 4곳, 필요한 연속 성공 3회와 응답 내용은 설명을 위한 가정이다."
      ariaLabel="표본 조사에서 연속 성공 횟수가 늘거나 0으로 돌아가는 과정과 문턱을 바꾼 결과"
      scenes={SCENES}
      render={(active) => {
        const shown = (SHOWN as readonly number[])[active];
        const strict = active === 5;
        const threshold = strict ? 5 : 4;
        const streak = strict ? STREAK_5 : STREAK_4;
        const current = streak[shown - 1];
        const decided = current >= NEED;
        return (
          <svg viewBox="0 0 360 214" className="mx-auto block h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={10} y={18} fontSize={11} fill="#475569">
              표본 {SAMPLE} · 문턱 {threshold} · 필요 연속 {NEED} (가정)
            </text>
            <circle cx={262} cy={14} r={4} fill={C_A} />
            <text x={270} y={18} fontSize={11} fill="#475569">A</text>
            <circle cx={292} cy={14} r={4} fill={C_OTHER} />
            <text x={300} y={18} fontSize={11} fill="#475569">다른 선호</text>
            {AGREE.map((agree, poll) => {
              const x = 30 + poll * 56;
              const visible = poll < shown;
              const ok = agree >= threshold;
              return (
                <g key={poll} opacity={visible ? 1 : 0.25}>
                  <text x={x} y={42} textAnchor="middle" fontSize={11} fontWeight={poll === shown - 1 ? 700 : 400} fill="#334155">
                    {poll + 1}
                  </text>
                  {Array.from({ length: SAMPLE }, (_, peer) => (
                    <circle key={peer} cx={x} cy={58 + peer * 15} r={5} fill={visible ? (peer < agree ? C_A : C_OTHER) : "#e2e8f0"} />
                  ))}
                  {visible && (
                    <>
                      <text x={x} y={148} textAnchor="middle" fontSize={11} fill="#334155">
                        {agree}/{SAMPLE}
                      </text>
                      <text x={x} y={166} textAnchor="middle" fontSize={12} fontWeight={700} fill={ok ? "#15803d" : "#b91c1c"}>
                        {ok ? "✓" : "✕"}
                      </text>
                      <text x={x} y={184} textAnchor="middle" fontSize={11} fill="#475569">
                        {streak[poll]}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
            <text x={2} y={184} fontSize={9} fill="#64748b">연속</text>
            <line x1={10} x2={350} y1={192} y2={192} stroke="#e2e8f0" strokeWidth={1} />
            <text x={10} y={208} fontSize={12} fontWeight={700} fill={decided ? "#15803d" : "#334155"}>
              {decided ? "연속 3회 성공 → 이 노드가 A 선택" : `연속 성공 ${current} / ${NEED} → 아직 결정 없음`}
            </text>
          </svg>
        );
      }}
    />
  );
}
