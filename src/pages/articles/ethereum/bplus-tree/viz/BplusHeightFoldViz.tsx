import BplusSceneShell from "./BplusSceneShell";

/**
 * 본문 대응: #page-layout — ExplainedFormula의 설명용 가정(fanout 160, leaf 평균 200)을 그대로 씁니다.
 * 1,000,000 ÷ 200 = 5,000장, 5,000 ÷ 160 = 31.25 → 32장, 32 ≤ 160 → root 1.
 * 경로 = 1 + ⌈log160 5,000⌉ = 1 + 2 = 3 pages. internal 1층은 leaf 160장, 2층은 25,600장까지.
 */
const W = 360;
const H = 214;
const X0 = 20;
const SPAN = 320;
const ROW_H = 14;
const ROOT_Y = 22;
const PARENT_Y = 74;
const LEAF_Y = 126;
const ENTRY_Y = 178;

const PARENTS = 32;
const LEAVES_UNDER_ONE = 156;
const ENTRIES_IN_ONE = 200;
const PARENT_PITCH = SPAN / PARENTS;
const LEAF_PITCH = SPAN / LEAVES_UNDER_ONE;
const ENTRY_PITCH = SPAN / ENTRIES_IN_ONE;
const PICK_PARENT = 11;
const PICK_LEAF = 70;
const PICK_ENTRY = 120;

const ROOT_X = 150;
const ROOT_W = 60;

const NEED_LEAVES = 5000;
const ONE_LEVEL = 160;
const TWO_LEVELS = 160 * 160;
const capX = (count: number) => X0 + (count / TWO_LEVELS) * SPAN;

const BLUE = "#2563eb";
const INK = "#475569";
const MUTED = "#64748b";
const LIGHT = "#cbd5e1";
const LINE = "#94a3b8";

const SCENES = [
  {
    label: "항목을 잎에 담기",
    summary: "1,000,000 ÷ 200 = 5,000장",
    note: "잎마다 평균 200개가 들어간다고 하자. 100만 항목을 담으려면 잎 5,000장이 필요하다. 맨 아래 줄의 눈금 하나가 한 항목이다.",
  },
  {
    label: "잎을 부모에 연결하기",
    summary: "5,000 ÷ 160 = 31.25 → 32장",
    note: "부모 한 장이 잎을 최대 160장까지 가리킨다고 하자. 5,000장을 연결하려면 부모 32장이 필요하다. 가운데 줄은 진하게 칠한 부모 한 장이 가리키는 잎으로 평균 약 156장이다.",
  },
  {
    label: "부모를 뿌리에 연결하기",
    summary: "32 ≤ 160 → 뿌리 1장",
    note: "부모 32장은 모두 한 장의 분기 수 160 안에 들어간다. 뿌리 한 장에서 모든 부모를 가리킬 수 있다. 100만 항목에 필요한 페이지 수는 아래부터 5,000장, 32장, 1장이다.",
  },
  {
    label: "키 하나를 찾는 경로",
    summary: "뿌리 → 부모 → 잎 = 3장",
    note: "키 하나를 찾을 때는 층마다 한 장씩 읽는다. 뿌리와 부모, 잎이 모두 캐시에 없으면 3장을 읽는다. 식으로 쓰면 1 + ⌈log₁₆₀ 5,000⌉ = 1 + 2 = 3이다.",
  },
  {
    label: "층 하나 = 160배",
    summary: "160 → 25,600장",
    note: "분기 수가 160이면 내부가 한 층일 때 잎은 최대 160장, 두 층이면 160 × 160 = 25,600장이다. 5,000장은 두 층으로 충분하다. 높이는 항목 수의 로그를 따라 늘어난다.",
  },
] as const;

function Connector({ x1, x2, yTop, yBottom }: { x1: number; x2: number; yTop: number; yBottom: number }) {
  return (
    <g stroke={LINE} strokeWidth={1} strokeDasharray="3 3">
      <line x1={x1} y1={yTop} x2={X0} y2={yBottom} />
      <line x1={x2} y1={yTop} x2={X0 + SPAN} y2={yBottom} />
    </g>
  );
}

function RowLabel({ y, text, read }: { y: number; text: string; read?: string }) {
  return (
    <>
      <text x={X0} y={y - 5} fontSize={12} fill={MUTED}>{text}</text>
      {read ? <text x={X0 + SPAN} y={y - 5} fontSize={12} fontWeight={700} fill={BLUE} textAnchor="end">{read}</text> : null}
    </>
  );
}

function FoldTree({ active }: { active: number }) {
  const showParents = active >= 1;
  const showRoot = active >= 2;
  const path = active === 3;
  const pickParentX = X0 + PICK_PARENT * PARENT_PITCH;
  const pickLeafX = X0 + PICK_LEAF * LEAF_PITCH;

  return (
    <>
      {showRoot ? (
        <>
          <rect x={ROOT_X} y={ROOT_Y} width={ROOT_W} height={ROW_H + 4} rx={2} fill={path ? BLUE : INK} />
          <text x={ROOT_X + ROOT_W / 2} y={ROOT_Y + 13} fontSize={12} fontWeight={700} fill="#ffffff" textAnchor="middle">뿌리 1장</text>
          {path ? <text x={X0 + SPAN} y={ROOT_Y + 13} fontSize={12} fontWeight={700} fill={BLUE} textAnchor="end">① 읽음</text> : null}
          <Connector x1={ROOT_X} x2={ROOT_X + ROOT_W} yTop={ROOT_Y + ROW_H + 4} yBottom={PARENT_Y} />
        </>
      ) : null}

      {showParents ? (
        <>
          <RowLabel y={PARENT_Y} text="부모 32장" read={path ? "② 읽음" : undefined} />
          {Array.from({ length: PARENTS }, (_, index) => (
            <rect
              key={index}
              x={X0 + index * PARENT_PITCH}
              y={PARENT_Y}
              width={PARENT_PITCH - 1.5}
              height={ROW_H}
              rx={1}
              fill={index === PICK_PARENT ? (path ? BLUE : INK) : LIGHT}
            />
          ))}
          <Connector x1={pickParentX} x2={pickParentX + PARENT_PITCH - 1.5} yTop={PARENT_Y + ROW_H} yBottom={LEAF_Y} />
          <RowLabel y={LEAF_Y} text="부모 한 장당 잎 약 156장" read={path ? "③ 읽음" : undefined} />
          {Array.from({ length: LEAVES_UNDER_ONE }, (_, index) => (
            <rect
              key={index}
              x={X0 + index * LEAF_PITCH}
              y={LEAF_Y}
              width={index === PICK_LEAF ? 2.4 : 1.2}
              height={ROW_H}
              fill={index === PICK_LEAF ? (path ? BLUE : INK) : LIGHT}
            />
          ))}
          <Connector x1={pickLeafX} x2={pickLeafX + 2.4} yTop={LEAF_Y + ROW_H} yBottom={ENTRY_Y} />
        </>
      ) : null}

      <RowLabel y={ENTRY_Y} text={showParents ? "잎 한 장당 평균 200개" : "잎 한 장당 평균 200개"} read={path ? "키 확인" : undefined} />
      {Array.from({ length: ENTRIES_IN_ONE }, (_, index) => (
        <rect
          key={index}
          x={X0 + index * ENTRY_PITCH}
          y={ENTRY_Y}
          width={index === PICK_ENTRY && path ? 2.4 : 0.9}
          height={ROW_H}
          fill={index === PICK_ENTRY && path ? BLUE : LINE}
        />
      ))}
      <text x={X0} y={ENTRY_Y + ROW_H + 16} fontSize={12} fill={MUTED}>
        {active === 0 ? "잎 전체 5,000장" : active === 1 ? "부모 32장 × 최대 160 = 5,120 ≥ 5,000" : "1,000,000 → 5,000 → 32 → 1"}
      </text>
    </>
  );
}

function CapacityBars() {
  const needX = capX(NEED_LEAVES);
  return (
    <>
      <text x={X0} y={20} fontSize={12} fill={MUTED}>분기 수 160으로 가리킬 수 있는 잎</text>
      <text x={X0} y={50} fontSize={12} fill={INK} fontWeight={700}>내부 1층이면 최대 160장</text>
      <text x={X0 + SPAN} y={50} fontSize={12} fill="#b91c1c" textAnchor="end">부족</text>
      <rect x={X0} y={56} width={SPAN} height={ROW_H} rx={1} fill="none" stroke={LIGHT} strokeWidth={1} />
      <rect x={X0} y={56} width={Math.max(capX(ONE_LEVEL) - X0, 2)} height={ROW_H} fill={BLUE} />

      <text x={X0} y={102} fontSize={12} fill={INK} fontWeight={700}>내부 2층이면 160 × 160 = 25,600장</text>
      <text x={X0 + SPAN} y={102} fontSize={12} fill={BLUE} textAnchor="end">충분</text>
      <rect x={X0} y={108} width={SPAN} height={ROW_H} fill={BLUE} />

      <line x1={needX} x2={needX} y1={52} y2={74} stroke="#b91c1c" strokeWidth={1.25} strokeDasharray="3 3" />
      <line x1={needX} x2={needX} y1={104} y2={128} stroke="#b91c1c" strokeWidth={1.25} strokeDasharray="3 3" />
      <text x={needX - 6} y={146} fontSize={12} fill="#b91c1c">↑ 필요한 잎 5,000장</text>
      <text x={X0} y={174} fontSize={12} fill={MUTED}>막대 전체 폭 = 25,600장</text>
      <text x={X0} y={196} fontSize={12} fill={INK} fontWeight={700}>내부 2층 + 잎 1층 = 세 장</text>
    </>
  );
}

export default function BplusHeightFoldViz() {
  return (
    <BplusSceneShell
      eyebrow="높이 접기"
      title="100만 항목에서 하나를 찾으려면 몇 장을 읽을까?"
      description="한 줄이 한 층이다. 아래 두 줄은 바로 위에서 진하게 칠한 한 장을 확대해 보여 준다. 분기 수 160과 잎당 평균 200개는 설명용 가정이다. 키 길이와 페이지를 채우는 비율에 따라 분기 수가 더 작아질 수 있다."
      ariaLabel="100만 항목을 잎 5,000장과 부모 32장, 뿌리 1장에 담아 세 장을 읽고 찾는 과정"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active === 4 ? <CapacityBars /> : <FoldTree active={active} />}
        </svg>
      )}
    />
  );
}
