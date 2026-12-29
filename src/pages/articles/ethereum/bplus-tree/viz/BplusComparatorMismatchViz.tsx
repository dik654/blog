import BplusSceneShell from "./BplusSceneShell";

/**
 * 본문 대응: #search-range 마지막 문단 — build와 lookup의 순서 해석이 다르면
 * 존재하는 key가 다른 child에 놓여 도달할 수 없다.
 * Root separator [20, 40]은 본문의 예. key 100과 leaf 값은 설명용 가정.
 * 숫자 비교: 100 > 40 → 오른쪽. 글자 순서 비교: "100" < "20"('1' < '2') → 왼쪽.
 */
const W = 360;
const H = 206;
const ROOT = { x: 110, y: 34, w: 140, h: 32 };
const LEAF_Y = 122;
const LEAF_H = 36;
const LEAF_W = 104;
const LEAF_XS = [8, 128, 248] as const;
const BRANCH_LABELS = ["≤ 20", "> 20, ≤ 40", "> 40"] as const;
const LEAF_VALUES: readonly (readonly number[])[] = [
  [4, 12, 20],
  [21, 35, 39],
  [52, 62, 100],
];

const BLUE = "#2563eb";
const RED = "#b91c1c";
const INK = "#475569";
const MUTED = "#64748b";
const LINE = "#94a3b8";

const SCENES = [
  {
    label: "만들 때는 숫자로 비교",
    summary: "100 > 40 → 오른쪽 자식",
    head: "색인을 만들 때는 숫자 순서",
    verdict: "100 > 40 → 오른쪽 잎에 저장",
    child: 2,
    found: true,
    note: "숫자로 비교하면 100은 40보다 크므로 오른쪽 잎에 들어간다. 여기서 100과 잎의 값들은 설명을 위해 정했다.",
  },
  {
    label: "찾을 때는 글자 순서로 비교",
    summary: "‘100’ < ‘20’ → 왼쪽 자식",
    head: "조회할 때는 글자 순서",
    verdict: "첫 글자 '1' < '2' → \"100\" < \"20\" → 왼쪽",
    child: 0,
    found: false,
    note: "같은 바이트를 글자로 비교하면 첫 글자 1이 2보다 앞선다. 그래서 ‘100’이 ‘20’보다 작다고 보고 왼쪽 자식으로 내려간다. 100을 찾지 못한다.",
  },
  {
    label: "같은 비교 규칙",
    summary: "100 > 40 → 오른쪽에서 찾음",
    head: "찾을 때도 숫자 순서",
    verdict: "100 > 40 → 오른쪽 잎에서 100 확인",
    child: 2,
    found: true,
    note: "만들 때와 찾을 때 똑같은 규칙을 쓰면 같은 자식으로 내려가 100을 찾는다. 키가 사라진 듯 보였던 이유는 비교 규칙이 달랐기 때문이다.",
  },
] as const;

export default function BplusComparatorMismatchViz() {
  return (
    <BplusSceneShell
      eyebrow="비교 규칙이 다를 때"
      title="같은 키도 비교 순서가 다르면 다른 길로 내려간다"
      description="비교 규칙은 두 키 중 무엇이 앞인지 정한다. 뿌리의 경곗값 [20, 40]은 본문에서 쓴 예다. 키 100과 잎의 값은 설명용 가정이다. 굵은 선은 각 장면에서 선택한 길이다."
      ariaLabel="숫자로 비교해 100을 오른쪽 잎에 넣은 다음 글자 순서로 비교해 왼쪽에서 찾다가 실패하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const pathColor = scene.found ? BLUE : RED;
        const rootBottomX = ROOT.x + ROOT.w / 2;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={W / 2} y={18} fontSize={13} fontWeight={700} fill={INK} textAnchor="middle">{scene.head}</text>
            <rect x={ROOT.x} y={ROOT.y} width={ROOT.w} height={ROOT.h} rx={3} fill="none" stroke={INK} strokeWidth={1.25} />
            <text x={ROOT.x + 8} y={ROOT.y + 12} fontSize={10} fill={MUTED}>뿌리 · 경곗값</text>
            <text x={rootBottomX} y={ROOT.y + 26} fontSize={13.5} fontWeight={700} fill={INK} textAnchor="middle" fontFamily="monospace">20 │ 40</text>

            {LEAF_XS.map((x, index) => {
              const onPath = index === scene.child;
              const values = LEAF_VALUES[index];
              const leafCenter = x + LEAF_W / 2;
              return (
                <g key={x}>
                  <line
                    x1={rootBottomX}
                    y1={ROOT.y + ROOT.h}
                    x2={leafCenter}
                    y2={LEAF_Y}
                    stroke={onPath ? pathColor : LINE}
                    strokeWidth={onPath ? 1.25 : 1}
                    strokeDasharray={onPath ? undefined : "3 3"}
                  />
                  <text x={leafCenter} y={100} fontSize={12} fontWeight={onPath ? 700 : 400} fill={onPath ? pathColor : MUTED} textAnchor="middle">{BRANCH_LABELS[index]}</text>
                  <rect x={x} y={LEAF_Y} width={LEAF_W} height={LEAF_H} rx={3} fill="none" stroke={onPath ? pathColor : LINE} strokeWidth={onPath ? 1.25 : 1} />
                  {values.map((value, slot) => {
                    const isKey = value === 100;
                    const strong = isKey && (active !== 1 || !onPath);
                    return (
                      <text
                        key={value}
                        x={x + (slot + 0.5) * (LEAF_W / values.length)}
                        y={LEAF_Y + 23}
                        fontSize={13.5}
                        fontWeight={strong ? 700 : 400}
                        fill={isKey ? BLUE : INK}
                        textAnchor="middle"
                        fontFamily="monospace"
                      >
                        {value}
                      </text>
                    );
                  })}
                  {onPath ? (
                    <text x={leafCenter} y={LEAF_Y + LEAF_H + 16} fontSize={12} fontWeight={700} fill={pathColor} textAnchor="middle">
                      {scene.found ? (active === 0 ? "여기에 저장" : "100 찾음") : "100 없음"}
                    </text>
                  ) : !scene.found && index === 2 ? (
                    <text x={leafCenter} y={LEAF_Y + LEAF_H + 16} fontSize={12} fill={BLUE} textAnchor="middle">100은 여기 있음</text>
                  ) : null}
                </g>
              );
            })}
            <text x={W / 2} y={H - 4} fontSize={12} fontWeight={700} fill={pathColor} textAnchor="middle">{scene.verdict}</text>
          </svg>
        );
      }}
    />
  );
}
