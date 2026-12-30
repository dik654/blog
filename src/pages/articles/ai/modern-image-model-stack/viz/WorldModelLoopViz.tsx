import { useId } from "react";
import SceneShell from "./SceneShell";

// #world-model-boundary. 가로 위치는 그림 폭의 비율로, 세로 위치는 글자 크기에 맞춰 정한다.
const ACCENT = "#1d4ed8";
const MUTED = "#64748b";
const TEXT = "#334155";
const WARN = "#92400e";

const SCENES = [
  {
    label: "그림 한 장 만들기",
    summary: "c → x",
    note: "조건 c로 그림 x를 한 장 만들면 끝이다. x를 다시 입력하지 않으므로 다음 장면에도 물체가 남는다는 보장은 없다.",
  },
  {
    label: "행동의 결과 예측하기",
    summary: "(sₜ, aₜ) → sₜ₊₁",
    note: "월드모델은 다음 상태의 분포를 예측한다. 같은 장면에서 행동 aₜ만 바꿔 예측한 분포가 달라지는지 본다.",
  },
  {
    label: "예측을 다음 입력으로 쓰기",
    summary: "1단계와 32단계",
    note: "앞서 예측한 ŝ를 다음 입력으로 쓴다. 한 단계 뒤와 32단계 뒤의 오차를 비교하면 오차가 쌓이는지 알 수 있다.",
  },
  {
    label: "관측값으로 다시 계획하기",
    summary: "1.0 − 0.8 = 0.2",
    note: "위치 0에서 목표 2로 움직일 때 예측은 1.0, 센서로 잰 위치는 0.8이다. 다음 계획은 관측값 0.8에서 시작한다.",
  },
] as const;

// 폭이 좁아도 14px 글자를 유지한다. 넓은 곳에서는 글자와 행 간격을 함께 키운다.
function row(y: number) {
  return `${y / 14}em`;
}

function Box({ x, y, w, title, sub, on = false }: { x: number; y: number; w: number; title: string; sub?: string; on?: boolean }) {
  const middle = `${x + w / 2}%`;
  return (
    <g>
      <rect x={`${x}%`} y={row(y)} width={`${w}%`} height={row(sub ? 52 : 36)} rx={8} fill="none" stroke={on ? ACCENT : MUTED} strokeWidth={on ? 1.25 : 1} />
      <text x={middle} y={row(y + (sub ? 21 : 23))} textAnchor="middle" fontWeight={700} fill={on ? ACCENT : TEXT}>
        {title}
      </text>
      {sub && (
        <text x={middle} y={row(y + 41)} textAnchor="middle" fill={TEXT}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color = MUTED, dashed = false }: { x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean }) {
  const id = useId();
  return (
    <g>
      <defs>
        <marker id={id} markerWidth={7} markerHeight={8} refX={7} refY={4} orient="auto">
          <path d="M0 0 7 4 0 8Z" fill={color} />
        </marker>
      </defs>
      <line x1={`${x1}%`} y1={row(y1)} x2={`${x2}%`} y2={row(y2)} stroke={color} strokeDasharray={dashed ? "4 3" : undefined} markerEnd={`url(#${id})`} />
    </g>
  );
}

function OneShot() {
  return (
    <g>
      <Box x={4} y={64} w={24} title="조건" sub="글 c" />
      <Arrow x1={28} y1={90} x2={37} y2={90} />
      <Box x={37} y={64} w={26} title="생성 모델" sub="한 번" on />
      <Arrow x1={63} y1={90} x2={72} y2={90} />
      <Box x={72} y={64} w={24} title="그림 x" sub="한 장" />
    </g>
  );
}

function OneStep() {
  return (
    <g>
      <Box x={4} y={22} w={24} title="상태 sₜ" />
      <Box x={4} y={122} w={24} title="행동 aₜ" on />
      <Arrow x1={28} y1={40} x2={37} y2={79} />
      <Arrow x1={28} y1={140} x2={37} y2={101} />
      <Box x={37} y={64} w={26} title="월드모델" sub="전이 예측" on />
      <Arrow x1={63} y1={90} x2={70} y2={90} />
      <Box x={70} y={64} w={26} title="다음 상태" sub="sₜ₊₁ 분포" />
    </g>
  );
}

const CHAIN = [
  { x: 4, label: "s₀", action: "a₀" },
  { x: 27, label: "ŝ₁", action: "a₁" },
  { x: 50, label: "ŝ₂", action: "a₂" },
  { x: 81, label: "ŝ₃₂", action: null },
] as const;

function Rollout() {
  return (
    <g textAnchor="middle" fill={TEXT}>
      {CHAIN.map((node, index) => (
        <g key={node.label}>
          <Box x={node.x} y={36} w={15} title={node.label} on={index > 0} />
          {node.action && <text x={`${node.x + 7.5}%`} y={row(24)}>{node.action}</text>}
        </g>
      ))}
      <Arrow x1={19} y1={54} x2={27} y2={54} color={ACCENT} />
      <Arrow x1={42} y1={54} x2={50} y2={54} color={ACCENT} />
      <Arrow x1={65} y1={54} x2={81} y2={54} color={ACCENT} dashed />
      <text x="73%" y={row(42)}>…</text>
      <line x1="11.5%" y1={row(88)} x2="34.5%" y2={row(88)} stroke={WARN} />
      <text x="23%" y={row(109)} fontWeight={700} fill={WARN}>1단계 오차</text>
      <line x1="11.5%" y1={row(128)} x2="88.5%" y2={row(128)} stroke={WARN} />
      <text x="50%" y={row(149)} fontWeight={700} fill={WARN}>32단계 오차</text>
    </g>
  );
}

function ClosedLoop() {
  return (
    <g>
      <Box x={4} y={6} w={24} title="계획" sub="0 → 2" on />
      <Arrow x1={28} y1={32} x2={36} y2={32} />
      <Box x={36} y={6} w={26} title="제어기" sub="행동 실행" />
      <Arrow x1={62} y1={32} x2={70} y2={32} />
      <Box x={70} y={6} w={26} title="실제 세계" sub="위치 변화" />
      <Arrow x1={83} y1={58} x2={83} y2={84} />
      <Box x={70} y={84} w={26} title="센서 관측" sub="0.8" on />
      <Box x={36} y={84} w={26} title="모델 예측" sub="1.0" />
      <Arrow x1={23} y1={58} x2={42} y2={84} />
      <line x1="49%" y1={row(136)} x2="55%" y2={row(145)} stroke={WARN} />
      <line x1="83%" y1={row(136)} x2="77%" y2={row(145)} stroke={WARN} />
      <text x="66%" y={row(160)} textAnchor="middle" fontWeight={700} fill={WARN}>차이 0.2</text>
      <g stroke={ACCENT}>
        <line x1="92%" y1={row(136)} x2="92%" y2={row(174)} />
        <line x1="92%" y1={row(174)} x2="12%" y2={row(174)} />
      </g>
      <Arrow x1={12} y1={174} x2={12} y2={58} color={ACCENT} />
    </g>
  );
}

export default function WorldModelLoopViz() {
  return (
    <SceneShell
      eyebrow="이미지 생성과 상태 변화"
      title="월드모델로 예측하고 관측값으로 계획을 고친다"
      description="s는 상태, a는 행동, ŝ는 모델이 예측한 상태다."
      ariaLabel="그림 한 장 생성, 다음 상태 예측, 연속 예측, 관측 후 다시 계획하기"
      scenes={SCENES}
      render={(active) => (
        <div className="mx-auto max-w-[560px]" style={{ containerType: "inline-size" }}>
          <svg
            width="100%"
            height={row(180)}
            style={{ display: "block", fontSize: "clamp(14px, 3.5cqi, 20px)" }}
            role="img"
            aria-label={`${SCENES[active].label} · ${SCENES[active].summary}`}
          >
            {active === 0 && <OneShot />}
            {active === 1 && <OneStep />}
            {active === 2 && <Rollout />}
            {active === 3 && <ClosedLoop />}
          </svg>
        </div>
      )}
    />
  );
}
