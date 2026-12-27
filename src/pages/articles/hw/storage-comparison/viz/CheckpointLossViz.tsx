import SceneShell from "./SceneShell";

/**
 * 본문 대응: 도입 사례의 숫자 절 — (가정) 8,000GB ÷ 120초 ≈ 66.7GB/s는 payload 기준선이고,
 * local이 이 속도를 내도 node loss 뒤 restore가 안 되면 checkpoint 계층으로는 실패.
 */
const CHECKPOINT_GB = 8000;
const WINDOW_S = 120;
const RATE = (CHECKPOINT_GB / WINDOW_S).toFixed(1);

const SCENES = [
  {
    label: "필요한 쓰기 속도",
    summary: `8,000GB ÷ ${WINDOW_S}초 ≈ ${RATE}GB/s`,
    note: "8,000 GB를 120초 안에 저장하려면 초당 약 66.7 GB가 필요하다. 프로그램이 보내는 양만 계산했다. 보호용 복사본, 메타데이터와 다른 작업이 읽는 양은 뺐다.",
  },
  {
    label: "같은 서버에 함께 둔다",
    summary: "같은 자료를 다시 읽는 시간이 줄었다",
    note: "계산 서버의 빠른 저장 장치에 학습 자료와 체크포인트를 함께 뒀다고 가정한다. 같은 자료를 반복해서 읽는 속도는 올랐다. 오른쪽은 이 서버가 고장 나도 함께 잃지 않을 수 있는 별도 공간이다. 이 예에서는 사용하지 않았다.",
  },
  {
    label: "계산 서버가 고장 나면",
    summary: "가장 최근의 체크포인트도 사라졌다",
    note: "가까운 복사본은 그 서버와 함께 잃을 수 있다. 서버가 고장 나자 가장 최근의 체크포인트까지 사라져 전날 상태로 돌아갔다. 속도 목표를 달성해도 복구 목표를 놓쳤다.",
  },
  {
    label: "체크포인트를 다른 곳에 둔다",
    summary: "다시 만들 수 있는 것만 가까이에 둔다",
    note: "로컬에는 원본에서 다시 만들 수 있는 읽기용 복사본을 둔다. 마지막 체크포인트는 계산 서버와 함께 고장 나지 않을 곳에 둔다. 저장을 마친 마지막 버전을 실제로 복원해 읽을 수 있는지 확인한다.",
  },
] as const;

const BLUE = "#2563eb";
const RED = "#dc2626";
const GREEN = "#16a34a";
const AMBER = "#d97706";
const SLATE = "#64748b";
const LINE = "#94a3b8";

const W = 360;
const H = 200;

function Item({ x, y, w, label, sub, color, lost }: { x: number; y: number; w: number; label: string; sub: string; color: string; lost?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={34} rx={5} fill="none" stroke={lost ? RED : color} strokeWidth={1} strokeDasharray={lost ? "4 3" : undefined} />
      <text x={x + w / 2} y={y + 14} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={lost ? SLATE : "currentColor"}>{label}</text>
      <text x={x + w / 2} y={y + 27} textAnchor="middle" fontSize={9.5} fill={lost ? RED : color}>{sub}</text>
    </g>
  );
}

function RateScene() {
  return (
    <g>
      <rect x={14} y={30} width={110} height={56} rx={6} fill="none" stroke={BLUE} strokeWidth={1} />
      <text x={69} y={54} textAnchor="middle" fontSize={11} fontWeight={600} fill="currentColor">checkpoint</text>
      <text x={69} y={72} textAnchor="middle" fontSize={11} fill={BLUE}>8,000GB</text>
      <line x1={124} y1={58} x2={226} y2={58} stroke={BLUE} strokeWidth={1.25} />
      <path d="M226 58 l-7 -4 v8 z" fill={BLUE} />
      <text x={175} y={50} textAnchor="middle" fontSize={10.5} fill="currentColor">120초 안에</text>
      <text x={175} y={74} textAnchor="middle" fontSize={11} fontWeight={700} fill={BLUE}>≈ {RATE}GB/s</text>
      <rect x={230} y={30} width={116} height={56} rx={6} fill="none" stroke={LINE} strokeWidth={1} />
      <text x={288} y={62} textAnchor="middle" fontSize={11} fontWeight={600} fill="currentColor">저장 공간</text>
      <text x={14} y={118} fontSize={10.5} fontWeight={600} fill="currentColor">위 속도는 프로그램이 쓴 데이터만 계산</text>
      {["보호 복사", "메타데이터", "다른 작업의 읽기"].map((t, i) => (
        <g key={t}>
          <rect x={14 + i * 112} y={128} width={104} height={34} rx={5} fill="none" stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
          <text x={66 + i * 112} y={142} textAnchor="middle" fontSize={10.5} fill="currentColor">+ {t}</text>
          <text x={66 + i * 112} y={155} textAnchor="middle" fontSize={9.5} fill={AMBER}>아직 미포함</text>
        </g>
      ))}
      <text x={14} y={184} fontSize={10} fill={SLATE}>세 항목의 크기를 정하지 않아 칸 길이는 같게 그렸다</text>
    </g>
  );
}

function NodeScene({ phase }: { phase: 1 | 2 | 3 }) {
  const failed = phase >= 2;
  const split = phase === 3;
  return (
    <g>
      <rect x={10} y={14} width={200} height={150} rx={8} fill="none" stroke={failed ? RED : LINE} strokeWidth={1} strokeDasharray={failed ? "5 3" : undefined} />
      <text x={18} y={30} fontSize={10.5} fontWeight={600} fill={failed ? RED : "currentColor"}>계산 서버{failed ? " · 고장" : ""}</text>
      <rect x={22} y={40} width={176} height={26} rx={5} fill="none" stroke={LINE} strokeWidth={1} />
      <text x={110} y={57} textAnchor="middle" fontSize={10.5} fill={failed ? SLATE : "currentColor"}>계산</text>
      {!failed && (
        <g>
          <line x1={110} y1={66} x2={110} y2={80} stroke={BLUE} strokeWidth={1.25} />
          <text x={116} y={77} fontSize={9.5} fill={BLUE}>빠른 읽기</text>
        </g>
      )}
      <rect x={22} y={82} width={176} height={74} rx={5} fill="none" stroke={LINE} strokeWidth={1} />
      <text x={30} y={95} fontSize={9.5} fill={SLATE}>서버 안의 빠른 저장 공간</text>
      <Item x={30} y={102} w={split ? 160 : 76} label={split ? "학습 자료 복사본" : "학습 자료"} sub={failed ? (split ? "잃음 → 원본에서 다시 만듦" : "사라짐") : "서버 내부"} color={BLUE} lost={failed} />
      {!split && <Item x={114} y={102} w={76} label="체크포인트" sub={failed ? "사라짐" : "마지막 세대"} color={BLUE} lost={failed} />}

      <rect x={232} y={14} width={118} height={150} rx={8} fill="none" stroke={split ? GREEN : LINE} strokeWidth={1} strokeDasharray={split ? undefined : "4 3"} />
      <text x={291} y={32} textAnchor="middle" fontSize={10} fill={split ? "currentColor" : SLATE}>서버와 다른</text>
      <text x={291} y={46} textAnchor="middle" fontSize={10} fill={split ? "currentColor" : SLATE}>장애 범위</text>
      {split ? (
        <g>
          <Item x={242} y={70} w={98} label="체크포인트" sub="남아 있어야 함" color={GREEN} />
          <text x={291} y={126} textAnchor="middle" fontSize={9.5} fill={GREEN}>복원해 마지막</text>
          <text x={291} y={140} textAnchor="middle" fontSize={9.5} fill={GREEN}>저장 완료분 확인</text>
        </g>
      ) : (
        <text x={291} y={96} textAnchor="middle" fontSize={10} fill={SLATE}>쓰지 않음</text>
      )}
      {phase === 2 && (
        <text x={W / 2} y={188} textAnchor="middle" fontSize={11} fontWeight={600} fill={RED}>→ 전날 상태로 돌아감</text>
      )}
      {phase === 3 && (
        <text x={W / 2} y={188} textAnchor="middle" fontSize={10.5} fill={SLATE}>같은 서버가 고장 나도 외부의 체크포인트는 남는다</text>
      )}
    </g>
  );
}

export default function CheckpointLossViz() {
  return (
    <SceneShell
      eyebrow="속도와 남는 것"
      title="초당 66.7 GB로 써도 고장 뒤에 남아야 복구할 수 있다"
      description="먼저 저장에 필요한 속도를 계산한다. 이어서 체크포인트를 어디에 두느냐에 따라 계산 서버가 고장 났을 때 무엇이 남는지 비교한다."
      ariaLabel="8,000 GB를 120초에 저장하는 속도와 체크포인트를 계산 서버 안에 두는 경우와 밖에 두는 경우의 차이"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active === 0 ? <RateScene /> : <NodeScene phase={active as 1 | 2 | 3} />}
        </svg>
      )}
    />
  );
}
