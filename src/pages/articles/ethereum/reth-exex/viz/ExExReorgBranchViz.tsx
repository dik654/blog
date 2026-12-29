import SceneShell from "./SceneShell";

/**
 * 본문 대응: #case — 공통 조상 102 다음에서 old 103~105와 new 103′~105′가 갈라진다.
 * 위 줄 = 이전 canonical(old), 아래 줄 = 새 canonical. A·B 표시는 각 extension이 저장한 처리 위치.
 * 높이 번호가 같아도 branch가 다르므로 위치는 (block number, block hash)로 본다.
 */
const SCENES = [
  {
    label: "두 갈래",
    summary: "공통 조상 102",
    note: "102 다음에 체인이 두 갈래로 나뉜다. 위의 103·104·105와 아래의 103′·104′·105′는 각각 번호는 같아도 서로 다른 블록이다. 이제 아래쪽이 기준 체인이다.",
  },
  {
    label: "시작 위치",
    summary: "A는 이전 105 · B는 102",
    note: "A는 이전 105까지 검색 색인을 만들었고 B는 102에 머물러 있다. 105와 105′를 구분하려면 번호와 해시를 함께 저장해야 한다.",
  },
  {
    label: "A 되돌림",
    summary: "105 → 104 → 103 취소 · 위치 102",
    note: "A는 이전 103~105에서 만든 행을 105→104→103 순서로 지운다. 그러면 A와 B의 위치가 공통 조상 102로 같아진다.",
  },
  {
    label: "새 갈래 반영",
    summary: "A는 103′ → 105′ · B는 103′부터",
    note: "A가 103′→104′→105′ 순서로 새 행을 쓴다. B는 지울 행이 없어서 102 다음인 103′부터 그대로 이어 가면 된다.",
  },
] as const;

const XS = [140, 232, 324] as const;
const OLD_Y = 50;
const NEW_Y = 160;
const ROOT = { x: 44, y: 105 };
const W = 64;
const H = 30;

function Block({ x, y, label, stroke, dashed = false, fill = "none" }: { x: number; y: number; label: string; stroke: string; dashed?: boolean; fill?: string }) {
  return (
    <g>
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx={6} fill={fill} stroke={stroke} strokeWidth={1.25} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={stroke}>
        {label}
      </text>
    </g>
  );
}

function Tag({ x, y, letter, color }: { x: number; y: number; letter: string; color: string }) {
  return (
    <g>
      <rect x={x - 11} y={y - 10} width={22} height={20} rx={4} fill={color} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">
        {letter}
      </text>
    </g>
  );
}

const OLD = "#64748b";
const NEW = "#2563eb";
const REMOVED = "#dc2626";
const A_COLOR = "#b45309";
const B_COLOR = "#0f766e";

export default function ExExReorgBranchViz() {
  return (
    <SceneShell
      eyebrow="갈래 교체"
      title="같은 높이 105에 두 블록이 있다"
      description="위는 이전 갈래고 아래는 새 갈래다. A와 B는 각 확장 기능이 저장한 처리 위치다."
      note="블록 이름은 두 갈래를 구분하려고 붙인 예시다."
      ariaLabel="공통 조상 102에서 나뉜 이전 갈래와 새 갈래 위에서 확장 기능 A와 B의 위치가 바뀌는 네 장면"
      scenes={SCENES}
      render={(active) => {
        const rolledBack = active >= 2;
        const applied = active >= 3;
        const aAtRoot = active === 2;
        return (
          <svg viewBox="0 0 400 220" className="block h-auto w-full text-foreground" role="img" aria-label={SCENES[active].summary}>
            <text x={XS[0] - W / 2} y={18} fontSize={13} fill={OLD}>이전 갈래</text>
            <text x={XS[0] - W / 2} y={212} fontSize={13} fill={NEW}>새 갈래</text>

            {/* 공통 조상에서 두 줄로 갈라지는 선 */}
            <path d={`M ${ROOT.x + W / 2} ${ROOT.y} C 92 ${ROOT.y}, 88 ${OLD_Y}, ${XS[0] - W / 2} ${OLD_Y}`} fill="none" stroke={OLD} strokeWidth={1} />
            <path d={`M ${ROOT.x + W / 2} ${ROOT.y} C 92 ${ROOT.y}, 88 ${NEW_Y}, ${XS[0] - W / 2} ${NEW_Y}`} fill="none" stroke={NEW} strokeWidth={1.25} />
            {[0, 1].map((i) => (
              <g key={i}>
                <line x1={XS[i] + W / 2} y1={OLD_Y} x2={XS[i + 1] - W / 2} y2={OLD_Y} stroke={OLD} strokeWidth={1} />
                <line x1={XS[i] + W / 2} y1={NEW_Y} x2={XS[i + 1] - W / 2} y2={NEW_Y} stroke={NEW} strokeWidth={1.25} />
              </g>
            ))}

            <Block x={ROOT.x} y={ROOT.y} label="102" stroke="currentColor" />
            {["103", "104", "105"].map((label, i) => (
              <Block key={label} x={XS[i]} y={OLD_Y} label={label} stroke={rolledBack ? REMOVED : OLD} dashed={rolledBack} />
            ))}
            {["103′", "104′", "105′"].map((label, i) => (
              <Block key={label} x={XS[i]} y={NEW_Y} label={label} stroke={NEW} fill={applied ? "#2563eb22" : "none"} />
            ))}

            {/* 같은 높이 표시: 세로 점선 */}
            {active === 0
              ? [XS[0], XS[2]].map((x) => <line key={x} x1={x} y1={OLD_Y + H / 2 + 4} x2={x} y2={NEW_Y - H / 2 - 4} stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 3" />)
              : null}
            {active === 0 ? (
              <text x={XS[1]} y={109} textAnchor="middle" fontSize={13} fill="#64748b">같은 높이 · 다른 블록</text>
            ) : null}

            {rolledBack ? (
              <text x={XS[1]} y={OLD_Y + 34} textAnchor="middle" fontSize={13} fill={REMOVED}>A의 행 삭제 · 105→104→103</text>
            ) : null}
            {applied ? (
              <text x={XS[1]} y={NEW_Y - 24} textAnchor="middle" fontSize={13} fill={NEW}>A의 새 행 · 103′→104′→105′</text>
            ) : null}

            {active >= 1 ? (
              <>
                {active === 1 ? <Tag x={XS[2] + W / 2 + 18} y={OLD_Y} letter="A" color={A_COLOR} /> : null}
                {aAtRoot ? <Tag x={ROOT.x - 12} y={ROOT.y - 32} letter="A" color={A_COLOR} /> : null}
                {applied ? <Tag x={XS[2] + W / 2 + 18} y={NEW_Y} letter="A" color={A_COLOR} /> : null}
                <Tag x={ROOT.x + 12} y={ROOT.y - 32} letter="B" color={B_COLOR} />
              </>
            ) : null}
            {applied ? (
              <path d={`M ${ROOT.x} ${ROOT.y + H / 2} L ${ROOT.x} ${NEW_Y} L ${XS[0] - W / 2 - 6} ${NEW_Y}`} fill="none" stroke={B_COLOR} strokeWidth={1.25} strokeDasharray="4 3" markerEnd="url(#exex-branch-arrow)" />
            ) : null}
            {applied ? (
              <text x={ROOT.x - 4} y={NEW_Y + 26} fontSize={12} fill={B_COLOR}>B의 다음 위치</text>
            ) : null}
            <defs>
              <marker id="exex-branch-arrow" viewBox="0 0 8 8" refX={7} refY={4} markerWidth={7} markerHeight={7} orient="auto">
                <path d="M0 0 L8 4 L0 8 z" fill={B_COLOR} />
              </marker>
            </defs>
          </svg>
        );
      }}
    />
  );
}
