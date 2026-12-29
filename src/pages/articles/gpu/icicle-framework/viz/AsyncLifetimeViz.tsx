import SceneShell from "./SceneShell";

/**
 * 본문 대응: #memory-stream — t_reuse(b) ≥ max_{o∈C(b)} t_done(o).
 * 본문 예: copy 2ms → kernel 5ms → D2H 1ms가 같은 dependency chain이면 output은 8ms 뒤에 재사용한다.
 * 4ms에 output을 읽는 시점은 race를 보이려는 가정이다.
 */
const OPS = [
  { name: "전송", start: 0, end: 2, color: "#64748b" },
  { name: "계산", start: 2, end: 7, color: "#2563eb" },
  { name: "수신", start: 7, end: 8, color: "#7c3aed" },
] as const;

const DONE = OPS[OPS.length - 1].end;
const EARLY_READ = 4;

const X0 = 74;
const XW = 270;
const MAX_MS = 10;
const xOf = (ms: number) => X0 + (ms / MAX_MS) * XW;

const BAD = "#dc2626";
const GOOD = "#16a34a";
const MUTED = "#94a3b8";
const INK = "#64748b";

const SCENES = [
  {
    label: "제출 직후에 호스트로 돌아온다",
    summary: "반환 0ms · 완료 8ms",
    note: "비동기 호출이 스트림에 작업을 넣고 0ms 무렵에 돌아오는 예다. GPU는 입력을 복사하는 데 2ms, 계산하는 데 5ms, 결과를 돌려보내는 데 1ms를 쓴다.",
  },
  {
    label: "작업이 끝나기 전에 결과를 읽으면",
    summary: "4ms에 읽으면 아직 결과가 없다",
    note: "4ms에 읽으려 하면 아직 결과 복사도 시작하지 않았다. 빨간 구간에서는 결과를 읽거나 덮어쓰거나 버퍼를 해제하면 안 된다. 입력도 마지막 작업이 다 읽을 때까지 유지한다.",
  },
  {
    label: "완료를 관측한 뒤에만",
    summary: "8ms에 완료 확인 뒤 재사용",
    note: "마지막 복사가 끝난 8ms에 이벤트나 스트림 동기화로 완료를 확인한다. 그때부터 출력 버퍼를 읽고 덮어쓰거나 해제할 수 있다. 같은 버퍼를 쓰는 작업 중 가장 늦게 끝나는 작업이 기준이다.",
  },
] as const;

export default function AsyncLifetimeViz() {
  return (
    <SceneShell
      eyebrow="반환과 완료 사이"
      title="호출이 끝나도 GPU는 버퍼를 쓸 수 있다"
      description="가로축은 제출 뒤 지난 시간이다. 스트림 안의 작업은 넣은 순서대로 실행된다. 호스트는 이벤트나 동기화로 작업이 끝나는 시점을 확인한다."
      ariaLabel="비동기 함수를 호출한 뒤 호스트에 제어가 돌아오는 시각과 출력 버퍼를 다시 쓸 수 있는 시각"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 162" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`} className="mx-auto h-auto w-full max-w-[560px]">
          <text x={8} y={30} fontSize={13} fontWeight={700} fill={INK}>호스트</text>
          <text x={8} y={67} fontSize={13} fontWeight={700} fill={INK}>스트림</text>
          <text x={8} y={99} fontSize={13} fontWeight={700} fill={INK}>출력</text>
          <text x={8} y={116} fontSize={13} fill={MUTED}>버퍼</text>

          <line x1={X0} y1={26} x2={xOf(MAX_MS)} y2={26} stroke={MUTED} strokeWidth={1} />
          <circle cx={xOf(0)} cy={26} r={3.5} fill={INK} />
          <text x={xOf(0) + 6} y={20} fontSize={13} fill={INK}>제출·반환</text>

          {OPS.map((op) => (
            <g key={op.name}>
              <rect x={xOf(op.start)} y={54} width={xOf(op.end) - xOf(op.start)} height={18} rx={3} fill={op.color} fillOpacity={0.85} />
              <text x={(xOf(op.start) + xOf(op.end)) / 2} y={67} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">
                {op.name}
              </text>
            </g>
          ))}

          {active >= 1 && (
            <rect x={xOf(0)} y={92} width={xOf(DONE) - xOf(0)} height={18} rx={2} fill={BAD} fillOpacity={0.18} stroke={BAD} strokeWidth={1} />
          )}
          {active >= 1 && (
            <text x={xOf(0) + 4} y={105} fontSize={13} fill={BAD}>접근 금지</text>
          )}
          {active === 1 && (
            <g>
              <line x1={xOf(EARLY_READ)} y1={26} x2={xOf(EARLY_READ)} y2={110} stroke={BAD} strokeWidth={1.25} strokeDasharray="3 2" />
              <circle cx={xOf(EARLY_READ)} cy={26} r={3.5} fill={BAD} />
              <text x={xOf(EARLY_READ) + 5} y={20} fontSize={13} fontWeight={700} fill={BAD}>4ms · 아직 계산 중</text>
            </g>
          )}
          {active === 2 && (
            <g>
              <line x1={xOf(DONE)} y1={26} x2={xOf(DONE)} y2={110} stroke={GOOD} strokeWidth={1.25} />
              <circle cx={xOf(DONE)} cy={26} r={3.5} fill={GOOD} />
              <text x={xOf(DONE) - 4} y={20} textAnchor="end" fontSize={13} fontWeight={700} fill={GOOD}>8ms · 완료 확인</text>
              <rect x={xOf(DONE)} y={92} width={xOf(MAX_MS) - xOf(DONE)} height={18} rx={2} fill={GOOD} fillOpacity={0.18} stroke={GOOD} strokeWidth={1} />
              <text x={xOf(DONE) + 3} y={105} fontSize={13} fill={GOOD}>재사용</text>
            </g>
          )}

          <line x1={X0} y1={124} x2={xOf(MAX_MS)} y2={124} stroke={MUTED} strokeWidth={1} />
          {[0, 2, 4, 6, 8, 10].map((ms) => (
            <g key={ms}>
              <line x1={xOf(ms)} y1={124} x2={xOf(ms)} y2={128} stroke={MUTED} strokeWidth={1} />
              <text x={xOf(ms)} y={141} textAnchor="middle" fontSize={13} fill={MUTED}>{ms}</text>
            </g>
          ))}
          <text x={xOf(MAX_MS)} y={157} textAnchor="end" fontSize={13} fill={MUTED}>ms</text>
        </svg>
      )}
    />
  );
}
