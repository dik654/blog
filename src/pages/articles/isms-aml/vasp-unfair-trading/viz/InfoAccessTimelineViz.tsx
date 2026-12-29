import SceneShell from "./SurveillanceSceneShell";

/**
 * 본문 대응: #information-order-boundary 첫 문단 — 정보 ledger(생성·공개 시각, 접근 가능 역할, 정책 version),
 * 실제 access log, 공지 20분 전 매수, account/KYC/device/funding 관계(source·confidence).
 * 글이 정한 시각은 "공지 20분 전" 하나뿐입니다. 생성·열람 시각은 순서만 가정하고 축 간격은 비례하지 않습니다.
 */
const SCENES = [
  {
    label: "공개 시각",
    summary: "상장 계획을 만들고 공지하기까지",
    note: "거래소는 상장 예정인 가상자산 X의 일정을 정하고 나중에 공개했다. 문서를 만들고 공지한 시각, 열람 가능한 직무와 적용한 규정을 기록한다.",
  },
  {
    label: "열람 기록",
    summary: "권한과 실제 열람을 구분한다",
    note: "문서를 읽을 수 있는 직무를 맡았다고 해서 실제로 읽었다고 볼 수는 없다. 예시에서는 직원 계정으로 공지 전에 열람한 기록이 있다.",
  },
  {
    label: "매수 체결",
    summary: "공지 20분 전",
    note: "다른 계정에서 X를 매수한 시각을 찾았다. 매수가 공지보다 앞섰다는 사실과 상장 계획을 미리 알고 거래했는지는 구분해야 한다.",
  },
  {
    label: "계정 대조",
    summary: "본인 확인과 기기, 자금 이동 내역",
    note: "고객을 확인한 자료와 접속 기기, 자금이 오간 내역에서 두 계정의 관계를 조사한다. 공용 기기처럼 다른 설명이 가능한지도 검토하고 근거마다 출처와 신뢰도를 남긴다.",
  },
] as const;

const W = 360;
const H = 220;
const LANE_X = 92;
const COL = [118, 186, 254, 326] as const;
const LANE_Y = [40, 88, 136, 184] as const;
const LANES = ["상장 계획", "열람 기록", "거래", "계정 연결"] as const;
const LINKS = ["계정", "본인 확인", "기기", "자금 이동"] as const;

export default function InfoAccessTimelineViz() {
  return (
    <SceneShell
      eyebrow="Event time"
      title="공지 20분 전 매수에 앞서 누가 문서를 읽었을까?"
      description="X의 상장 공지 시각을 T로 두었다. 공지와 매수의 간격만 20분으로 정했다. 문서를 만들고 직원이 열어 본 시점은 순서를 보여 주기 위해 가정했다."
      ariaLabel="상장 계획이 공개된 때와 열람 기록, 공지 전의 매수를 대조하고 계정의 관계를 확인하는 과정"
      scenes={SCENES}
      render={(active) => {
        const on = (lane: number) => active >= lane;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {LANES.map((name, i) => (
              <g key={name} opacity={on(i) ? 1 : 0.3}>
                <text x={4} y={LANE_Y[i] + 4} fontSize={11} fontWeight={700} fill="#334155">{name}</text>
                <line x1={LANE_X} x2={W - 6} y1={LANE_Y[i]} y2={LANE_Y[i]} stroke="#e2e8f0" strokeWidth={1} />
              </g>
            ))}
            <line x1={COL[3]} x2={COL[3]} y1={20} y2={H - 14} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
            <text x={COL[3]} y={14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569">공지 T</text>
            <text x={COL[2]} y={14} textAnchor="middle" fontSize={11} fill={on(2) ? "#dc2626" : "#94a3b8"}>T − 20분</text>

            <rect x={COL[0]} y={LANE_Y[0] - 7} width={COL[3] - COL[0]} height={14} fill="#f1f5f9" />
            <circle cx={COL[0]} cy={LANE_Y[0]} r={4} fill="#475569" />
            <circle cx={COL[3]} cy={LANE_Y[0]} r={4} fill="#475569" />
            <text x={COL[0]} y={LANE_Y[0] + 20} textAnchor="middle" fontSize={10} fill="#475569">생성</text>
            <text x={(COL[0] + COL[3]) / 2} y={LANE_Y[0] + 3} textAnchor="middle" fontSize={10} fill="#64748b">공개 전 열람 권한과 적용 규정</text>
            <text x={COL[3]} y={LANE_Y[0] + 20} textAnchor="middle" fontSize={10} fill="#475569">공개</text>

            <g opacity={on(1) ? 1 : 0.2}>
              <circle cx={COL[1]} cy={LANE_Y[1]} r={5} fill="#2563eb" />
              <text x={COL[1]} y={LANE_Y[1] - 10} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8">직원 계정 열람</text>
              <text x={COL[1]} y={LANE_Y[1] + 17} textAnchor="middle" fontSize={10} fill="#64748b">(가정) 매수 전</text>
            </g>

            <g opacity={on(2) ? 1 : 0.2}>
              <circle cx={COL[2]} cy={LANE_Y[2]} r={5} fill="#dc2626" />
              <text x={COL[2]} y={LANE_Y[2] - 10} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c">외부 계정 매수</text>
              <line x1={COL[2] + 7} x2={COL[3] - 4} y1={LANE_Y[2] + 12} y2={LANE_Y[2] + 12} stroke="#dc2626" strokeWidth={1} />
              <text x={(COL[2] + COL[3]) / 2} y={LANE_Y[2] + 24} textAnchor="middle" fontSize={10} fill="#b91c1c">20분</text>
            </g>

            <g opacity={on(3) ? 1 : 0}>
              <line x1={COL[1]} x2={COL[1]} y1={LANE_Y[1] + 22} y2={LANE_Y[3] - 16} stroke="#2563eb" strokeWidth={1} />
              <line x1={COL[2]} x2={COL[2]} y1={LANE_Y[2] + 28} y2={LANE_Y[3] - 16} stroke="#dc2626" strokeWidth={1} />
              <line x1={104} x2={330} y1={LANE_Y[3] - 16} y2={LANE_Y[3] - 16} stroke="#64748b" strokeWidth={1} />
              {LINKS.map((name, i) => {
                const x = 104 + i * 58;
                return (
                  <g key={name}>
                    <rect x={x} y={LANE_Y[3] - 9} width={52} height={18} rx={8} fill="#ffffff" stroke="#64748b" strokeWidth={1} />
                    <text x={x + 26} y={LANE_Y[3] + 4} textAnchor="middle" fontSize={10} fill="#334155">{name}</text>
                  </g>
                );
              })}
              <text x={(104 + 104 + 3 * 58 + 52) / 2} y={LANE_Y[3] + 24} textAnchor="middle" fontSize={10} fill="#475569">근거마다 출처와 신뢰도 기록</text>
            </g>
            {active === 2 && (
              <text x={(COL[1] + COL[2]) / 2} y={LANE_Y[3] + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#b91c1c">정보를 이용했는지는 미확인</text>
            )}
          </svg>
        );
      }}
    />
  );
}
