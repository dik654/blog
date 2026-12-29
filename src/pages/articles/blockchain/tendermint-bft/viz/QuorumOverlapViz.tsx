import SceneShell from "./SceneShell";

/**
 * 본문 대응: #locking "이 조건이 왜 필요할까?" — 전체 투표권 100, 정족수 = 3W > 200 → 67 이상.
 * 결정된 A의 precommit 67과 충돌 블록 B의 prevote 67을 겹침이 가장 작게 놓으면 0~67, 33~100.
 * 겹침 = 67 + 67 − 100 = 34. Byzantine 투표권 < 1/3 → 최대 33. 34 − 33 = 1 이상은 정직한 투표권.
 */
const X0 = 12;
const W = 336;
const xOf = (value: number) => X0 + (value / 100) * W;
const A_END = 67;
const B_START = 33;
const BYZ_START = B_START;
const BYZ_END = 66;
const ROW_A = 30;
const ROW_B = 82;
const ROW_H = 26;
const OVERLAP_Y = 138;

const SCENES = [
  { label: "A의 2차 투표", summary: "precommit(A) ≥ 67", note: "전체 투표권이 100이면 3×67=201>200이므로 67부터 정족수를 채운다. 이미 블록 A를 결정했다면 A에 2차 투표를 보낸 검증자들의 투표권은 적어도 67이다." },
  { label: "B의 1차 투표", summary: "67 + 67 − 100 = 34", note: "같은 높이의 다른 블록 B가 1차 투표에서 정족수를 채우려면 역시 67 이상이 필요하다. 두 묶음을 최대한 떨어뜨려도 전체 100 가운데 적어도 34가 겹친다." },
  { label: "Byzantine 최대치", summary: "34 − 33 = 1 이상 정직", note: "비잔틴 검증자는 규칙을 어기고 양쪽에 서명할 수 있다. 그 투표권이 전체의 3분의 1 미만이면 이 예에서는 최대 33이다. 그 33을 모두 겹치는 곳에 넣어도 정직한 검증자의 투표권이 적어도 1 남는다." },
  { label: "A에 잠긴 몫", summary: "B 정족수가 막힘", note: "겹치는 곳의 정직한 검증자는 A에 2차 투표를 보내 A에 잠긴 상태다. 더 높은 라운드의 정당한 PoLC가 없는 한 B에 1차 투표를 보내지 않는다. 이 검증자의 몫이 빠지면 B는 67을 모을 수 없다." },
] as const;

export default function QuorumOverlapViz() {
  return (
    <SceneShell
      eyebrow="두 정족수의 겹침"
      title="각 묶음이 3분의 2를 넘으면 정직한 검증자의 투표권도 겹친다"
      description="막대 한 줄이 전체 투표권 100이다. 두 묶음을 최대한 적게 겹치도록 놓았다."
      note="100과 67은 본문에서 정수 비교를 설명할 때 쓴 값이다. 실제 정족수는 해당 높이의 검증자 집합을 기준으로 계산한다."
      ariaLabel="결정된 블록의 2차 투표 정족수와 충돌 블록의 1차 투표 정족수가 겹치는 크기"
      scenes={SCENES}
      render={(active) => {
        const showB = active >= 1;
        const showByz = active >= 2;
        const locked = active === 3;
        return (
          <svg viewBox="0 0 360 196" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={X0} y={ROW_A - 8} fontSize={13} fill="#2563eb" fontWeight={700}>precommit(A) 0~67</text>
            <rect x={xOf(0) + 0.5} y={ROW_A} width={xOf(100) - xOf(0) - 1} height={ROW_H} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
            <rect x={xOf(0) + 0.5} y={ROW_A} width={xOf(A_END) - xOf(0) - 1} height={ROW_H} rx={3} fill="#dbeafe" stroke="#2563eb" strokeWidth={1} />

            <g opacity={showB ? 1 : 0.15}>
              <text x={xOf(100)} y={ROW_B - 8} textAnchor="end" fontSize={13} fill="#d97706" fontWeight={700}>
                {locked ? "prevote(B) 정족수 불가" : "prevote(B) 33~100"}
              </text>
              <rect x={xOf(0) + 0.5} y={ROW_B} width={xOf(100) - xOf(0) - 1} height={ROW_H} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
              <rect x={xOf(B_START) + 0.5} y={ROW_B} width={xOf(100) - xOf(B_START) - 1} height={ROW_H} rx={3} fill={locked ? "#ffffff" : "#fef3c7"} stroke="#d97706" strokeWidth={1} strokeDasharray={locked ? "4 3" : undefined} />
            </g>

            <g opacity={showB ? 1 : 0}>
              <line x1={xOf(B_START)} x2={xOf(B_START)} y1={ROW_A} y2={OVERLAP_Y + 18} stroke="#64748b" strokeWidth={1} strokeDasharray="2 3" />
              <line x1={xOf(A_END)} x2={xOf(A_END)} y1={ROW_A} y2={OVERLAP_Y + 18} stroke="#64748b" strokeWidth={1} strokeDasharray="2 3" />
              <rect x={xOf(B_START) + 0.5} y={OVERLAP_Y} width={xOf(A_END) - xOf(B_START) - 1} height={20} rx={2} fill="#e2e8f0" stroke="#64748b" strokeWidth={1} />
              {showByz && (
                <>
                  <rect x={xOf(BYZ_START) + 0.5} y={OVERLAP_Y} width={xOf(BYZ_END) - xOf(BYZ_START) - 1} height={20} rx={2} fill="#fecaca" stroke="#dc2626" strokeWidth={1} />
                  <rect x={xOf(BYZ_END) + 0.5} y={OVERLAP_Y} width={xOf(A_END) - xOf(BYZ_END) - 1} height={20} rx={1} fill="#16a34a" />
                </>
              )}
              <text x={(xOf(B_START) + xOf(A_END)) / 2} y={OVERLAP_Y + 15} textAnchor="middle" fontSize={13} fontWeight={700} fill={showByz ? "#991b1b" : "#334155"}>
                {showByz ? "Byzantine ≤ 33" : "겹침 34"}
              </text>
              <text x={xOf(A_END) + 6} y={OVERLAP_Y + 15} fontSize={12} fontWeight={700} fill="#15803d">
                {showByz ? (locked ? "← 정직 ≥1, A 잠금" : "← 정직 ≥1") : ""}
              </text>
              <text x={xOf(B_START)} y={OVERLAP_Y + 36} textAnchor="middle" fontSize={12} fill="#64748b">33</text>
              <text x={xOf(A_END)} y={OVERLAP_Y + 36} textAnchor="middle" fontSize={12} fill="#64748b">67</text>
            </g>
          </svg>
        );
      }}
    />
  );
}
