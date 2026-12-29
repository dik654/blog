import SceneShell from "./SceneShell";

/**
 * 본문 대응: #purpose-retention-ledger 두 번째 문단 — legal hold는 자동 연장이 아니라 별도 state.
 * 글의 계산 예: 채용 종료 8월 14일 + 정책 30일 → 9월 13일 (14 + 30 = 44 → 8월 31일을 넘겨 9월 13일).
 * Hold의 시작·해제 시점은 글에 없으므로 축척 없이 순서만 그립니다(가정).
 */
const SCENES = [
  {
    label: "채용 종료",
    summary: "8월 14일 + 30일 = 9월 13일",
    note: "이 예에서는 8월 14일에 채용을 마친 뒤 다음 날부터 30일을 센다. 마지막 날은 9월 13일이다. 모든 개인정보에 공통으로 적용되는 기간은 아니다.",
  },
  {
    label: "별도 보존 의무가 없는 경우",
    summary: "9월 13일 → 삭제·검증",
    note: "보관할 필요가 끝나면 파기할 자료의 목록을 펴고 처리 결과를 확인한다. 이 예에서는 9월 13일에 해당 근거가 끝난다고 가정한다.",
  },
  {
    label: "일부 항목을 보존하는 경우",
    summary: "원래 기한과 별도 근거를 구분",
    note: "다른 법령상 보존 의무가 있다면 필요한 항목만 골라 따로 보관한다. 담당자와 권한, 보존 기간과 끝나는 조건을 기록한다.",
  },
  {
    label: "보존 의무 종료",
    summary: "다른 근거가 남지 않으면 파기",
    note: "별도 보존 의무가 끝났다. 다른 근거가 없으면 지체 없이 파기한다. 예시에 쓴 30일을 새로 세지 않는다.",
  },
  {
    label: "끝을 정하지 않은 경우",
    summary: "계속 보관할 근거를 다시 검토",
    note: "보존이라는 표시만으로는 누가 언제까지 어떤 근거로 남겼는지 알 수 없다. 책임자가 근거와 최소 범위, 끝나는 조건을 다시 확인한다.",
  },
] as const;

const W = 340;
const H = 156;
const Y = 70;
const X_EVENT = 34;
const X_DEADLINE = 160;
const X_BREAK = 192;
const X_RELEASE = 272;

export default function HoldDeadlineTimelineViz() {
  return (
    <SceneShell
      eyebrow="보유 기한과 별도 보존"
      title="원래 정한 기한이 지나면 무엇을 지울까?"
      description="8월 14일에서 9월 13일까지 30일을 센다. 물결 뒤는 별도로 보존해야 하는 항목의 예시다. 이 구간의 길이는 실제 일수와 무관하다."
      ariaLabel="보유 기한을 세고 별도 보존 근거가 있는 항목을 가려낸 뒤 근거가 끝나면 파기하는 흐름"
      scenes={SCENES}
      render={(active) => {
        const hold = active >= 2;
        const released = active === 3;
        const endless = active === 4;
        const deleted = active === 1 || released;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <line x1={X_EVENT} x2={X_DEADLINE} y1={Y} y2={Y} stroke="#94a3b8" strokeWidth={1.25} />
            <text x={(X_EVENT + X_DEADLINE) / 2} y={Y - 8} textAnchor="middle" fontSize={12} fill="#475569">예시 30일</text>
            <circle cx={X_EVENT} cy={Y} r={4} fill="#475569" />
            <text x={X_EVENT} y={Y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155">8월 14일</text>
            <text x={X_EVENT} y={Y + 32} textAnchor="middle" fontSize={11} fill="#64748b">채용 종료</text>
            <line x1={X_DEADLINE} x2={X_DEADLINE} y1={Y - 22} y2={Y + 8} stroke="#2563eb" strokeWidth={1.25} />
            <text x={X_DEADLINE} y={Y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill="#2563eb">9월 13일</text>
            <text x={X_DEADLINE} y={Y + 32} textAnchor="middle" fontSize={11} fill="#64748b">보유 기한</text>

            {active === 1 && (
              <g>
                <rect x={X_DEADLINE + 8} y={Y - 36} width={104} height={22} rx={4} fill="none" stroke="#16a34a" strokeWidth={1} />
                <text x={X_DEADLINE + 60} y={Y - 20} textAnchor="middle" fontSize={12} fontWeight={700} fill="#16a34a">삭제·검증 실행</text>
              </g>
            )}

            {hold && (
              <g>
                <path d={`M${X_DEADLINE + 6} ${Y} L${X_BREAK} ${Y}`} stroke="#d97706" strokeWidth={1.25} />
                <path d={`M${X_BREAK} ${Y} l5 -5 l5 10 l5 -10 l5 5`} fill="none" stroke="#d97706" strokeWidth={1} />
                <path d={`M${X_BREAK + 20} ${Y} L${endless ? W - 12 : X_RELEASE} ${Y}`} stroke="#d97706" strokeWidth={1.25} strokeDasharray={endless ? "4 3" : undefined} />
                <rect x={X_DEADLINE - 6} y={Y - 56} width={174} height={22} rx={4} fill="none" stroke="#d97706" strokeWidth={1} />
                <text x={X_DEADLINE + 81} y={Y - 40} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">
                  {endless ? "종료 조건 없음" : "일부 항목만 별도 보존"}
                </text>
                <text x={X_DEADLINE - 2} y={Y + 52} fontSize={11} fill="#b45309">일부 항목 보존</text>
              </g>
            )}

            {released && (
              <g>
                <line x1={X_RELEASE} x2={X_RELEASE} y1={Y - 22} y2={Y + 8} stroke="#16a34a" strokeWidth={1.25} />
                <text x={X_RELEASE} y={Y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill="#16a34a">의무 종료</text>
                <text x={X_RELEASE} y={Y + 32} textAnchor="middle" fontSize={11} fill="#16a34a">파기 절차 진행</text>
              </g>
            )}

            {endless && (
              <text x={W - 8} y={Y + 18} textAnchor="end" fontSize={12} fontWeight={700} fill="#dc2626">근거 재검토</text>
            )}

            <text x={12} y={H - 8} fontSize={11} fill="#64748b">
              {deleted ? "● 삭제 실행" : hold ? "○ 해당 항목은 따로 보존" : "○ 아직 보유 중"}
            </text>
          </svg>
        );
      }}
    />
  );
}
