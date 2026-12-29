import SceneShell from "./SceneShell";

/**
 * 본문 대응: #hardfork "Fork ID는 빠른 호환성 검사입니다".
 * 제네시스 해시에서 시작해 이미 지난 블록 번호 → 시각 경계를 차례로 체크섬에 넣고(같은 값은 한 번),
 * 아직 오지 않은 다음 경계를 따로 보낸다. 일정·헤드·피어 값은 모두 설명용 가정이다.
 */
const W = 360;
const H = 150;
const X0 = 70;
const X1 = 340;
const BLOCK_Y = 46;
const TIME_Y = 112;
const BLOCK_MAX = 350;
const TIME_MAX = 2300;
const bx = (value: number) => X0 + (value / BLOCK_MAX) * (X1 - X0);
const tx = (value: number) => X0 + (value / TIME_MAX) * (X1 - X0);

const ACCENT = "#2563eb";
const NEXT = "#d97706";
const PEER = "#dc2626";
const MUTED = "#94a3b8";
const TEXT = "#64748b";

/** 체크섬에 들어가는 차례: 장면 번호 = 그 값이 들어가는 장면 */
const BLOCK_POINTS = [
  { value: 100, names: "A·B", addedAt: 2 },
  { value: 200, names: "C", addedAt: 3 },
] as const;

const SCENES = [
  { label: "지난 경계와 남은 경계", summary: "블록 300 · 시각 1,500", note: "업그레이드 A와 B는 블록 100에서, C는 블록 200에서 시작한다고 가정한다. D와 E는 각각 시각 1,000과 2,000에 시작한다. 노드가 따르는 체인의 끝은 블록 300이고 머리글의 시각은 1,500이다." },
  { label: "제네시스 해시에서 시작", summary: "h₀ = CRC32(G)", note: "제네시스 해시 G로 시작한다. CRC32는 주어진 바이트에서 32비트 체크섬을 구한다. 여기에 이미 적용한 변경의 번호나 시각을 순서대로 이어 넣는다. 출발점인 제네시스가 다르면 처음부터 비교할 입력이 다르다." },
  { label: "블록 100은 한 번만", summary: "A·B 두 개지만 100은 한 번", note: "블록 100에서 A와 B를 함께 적용한다. 변경이 두 개라도 같은 번호 100은 한 번만 넣어 h₁을 얻는다." },
  { label: "블록 200", summary: "h₁ 뒤에 200 → h₂", note: "다음 번호 200을 이어 넣어 h₂를 구한다. 이미 지난 블록 번호는 여기까지다." },
  { label: "그다음 시각 경계", summary: "h₂ 뒤에 1,000 → h₃", note: "EIP-6122에 따라 블록 번호 다음에 시각을 넣는다. 시각 1,000은 현재 블록에 적힌 시각 1,500보다 앞선다. 1,000을 이어 넣어 h₃을 얻는다." },
  { label: "다음 변경 시점", summary: "Fork ID = (h₃, 다음 2,000)", note: "시각 2,000은 아직 오지 않았다. 체크섬에 넣지 않고 다음 변경 시각으로 남긴다. 이웃에게는 h₃과 2,000을 함께 보낸다." },
  { label: "일정이 다른 피어", summary: "h₃′ ≠ h₃ → 끊을 수 있음", note: "같은 블록까지 온 이웃이 D의 시각을 1,200으로 정했다고 가정한다. 네 번째 입력이 달라서 이 예에서는 h₃′가 나온다. 일정이 맞지 않는다고 판단하면 블록 본문을 받기 전에 연결을 끊을 수 있다." },
  { label: "같아도 검증은 남음", summary: "같은 Fork ID ≠ 유효한 블록", note: "같은 체인의 같은 지점에서 일정이 같으면 포크 식별자도 같다. 이웃의 정직성이나 블록의 유효성까지 알 수는 없다. 받은 블록은 전체 검증을 거친다." },
] as const;

const OURS = [
  { input: "G", result: "h₀", addedAt: 1 },
  { input: "100", result: "h₁", addedAt: 2 },
  { input: "200", result: "h₂", addedAt: 3 },
  { input: "1,000", result: "h₃", addedAt: 4 },
] as const;

function ChecksumRow({ who, active, peerDiffers, visible }: { who: string; active: number; peerDiffers: boolean; visible: boolean }) {
  return (
    <div className={`grid grid-cols-[3.25rem_repeat(4,minmax(0,1fr))_minmax(0,1.15fr)] gap-1 ${visible ? "" : "invisible"}`} aria-hidden={!visible}>
      <span className="self-center text-[10px] font-bold text-muted-foreground sm:text-xs">{who}</span>
      {OURS.map((slot, index) => {
        const on = active >= slot.addedAt;
        const differs = peerDiffers && index === 3;
        const input = differs ? "1,200" : slot.input;
        const result = differs ? "h₃′" : slot.result;
        return (
          <div
            key={slot.result}
            className={`min-w-0 rounded border px-1 py-1.5 text-center ${on ? (differs ? "border-red-600" : "border-blue-600") : "border-dashed border-border"}`}
          >
            <span className={`block font-mono text-[10px] font-bold leading-4 sm:text-xs ${on ? "" : "text-muted-foreground/50"}`}>{input}</span>
            <span className={`block font-mono text-[10px] leading-4 sm:text-xs ${on ? (differs ? "text-red-700 dark:text-red-400" : "text-blue-700 dark:text-blue-400") : "text-muted-foreground/40"}`}>→ {result}</span>
          </div>
        );
      })}
      <div className={`min-w-0 rounded border px-1 py-1.5 text-center ${active >= 5 ? "border-amber-600" : "border-dashed border-border"}`}>
        <span className={`block text-[9px] leading-4 sm:text-[10px] ${active >= 5 ? "text-muted-foreground" : "text-muted-foreground/40"}`}>다음</span>
        <span className={`block font-mono text-[10px] font-bold leading-4 sm:text-xs ${active >= 5 ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground/40"}`}>2,000</span>
      </div>
    </div>
  );
}

export default function ForkIdChecksumViz() {
  return (
    <SceneShell
      eyebrow="Fork ID · 지난 경계의 체크섬"
      title="지난 변경은 체크섬에 넣고 다음 변경은 따로 보낸다"
      description="위 두 줄은 블록 번호와 머리글 시각으로 정한 일정이다. 아래 칸에서 체크섬에 반영한 순서를 확인한다."
      note="일정과 현재 블록, 이웃의 설정은 가정이다. h₀부터 h₃까지는 계산 순서를 나타내는 기호다."
      ariaLabel="제네시스 해시에서 시작해 지난 블록 번호와 시각 경계를 체크섬에 넣고 다음 경계를 붙이는 Fork ID 계산"
      scenes={SCENES}
      render={(active) => {
        const timeOn = active >= 4;
        const nextOn = active >= 5;
        const peerScene = active === 6;
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              {[
                { y: BLOCK_Y, label: "블록 번호" },
                { y: TIME_Y, label: "헤더 시각" },
              ].map((lane) => (
                <g key={lane.label}>
                  <text x={6} y={lane.y + 4} fontSize={11} fontWeight={700} fill={TEXT}>{lane.label}</text>
                  <line x1={X0} x2={X1} y1={lane.y} y2={lane.y} stroke={MUTED} strokeWidth={1} />
                </g>
              ))}

              {/* 헤드: 블록 300 · 시각 1,500 */}
              <line x1={bx(300)} x2={bx(300)} y1={BLOCK_Y - 22} y2={BLOCK_Y + 8} stroke="#64748b" strokeWidth={1.25} />
              <text x={bx(300)} y={BLOCK_Y - 26} textAnchor="middle" fontSize={10} fontWeight={700} fill="#64748b">헤드 300</text>
              <line x1={tx(1500)} x2={tx(1500)} y1={TIME_Y - 22} y2={TIME_Y + 8} stroke="#64748b" strokeWidth={1.25} />
              <text x={tx(1500)} y={TIME_Y - 26} textAnchor="middle" fontSize={10} fontWeight={700} fill="#64748b">헤드 1,500</text>

              {BLOCK_POINTS.map((point) => {
                const on = active >= point.addedAt;
                return (
                  <g key={point.value}>
                    <circle cx={bx(point.value)} cy={BLOCK_Y} r={6} fill={on ? ACCENT : "none"} stroke={on ? ACCENT : MUTED} strokeWidth={1.25} />
                    <text x={bx(point.value)} y={BLOCK_Y - 11} textAnchor="middle" fontSize={10} fontWeight={700} fill={on ? ACCENT : TEXT}>{point.names}</text>
                    <text x={bx(point.value)} y={BLOCK_Y + 20} textAnchor="middle" fontSize={10} fill={TEXT}>{point.value}</text>
                  </g>
                );
              })}

              <circle cx={tx(1000)} cy={TIME_Y} r={6} fill={timeOn ? ACCENT : "none"} stroke={timeOn ? ACCENT : MUTED} strokeWidth={1.25} />
              <text x={tx(1000)} y={TIME_Y - 11} textAnchor="middle" fontSize={10} fontWeight={700} fill={timeOn ? ACCENT : TEXT}>D</text>
              <text x={tx(1000)} y={TIME_Y + 20} textAnchor="middle" fontSize={10} fill={TEXT}>1,000</text>

              <circle cx={tx(2000)} cy={TIME_Y} r={6} fill="none" stroke={nextOn ? NEXT : MUTED} strokeWidth={1.25} strokeDasharray={nextOn ? undefined : "2 2"} />
              <text x={tx(2000)} y={TIME_Y - 11} textAnchor="middle" fontSize={10} fontWeight={700} fill={nextOn ? NEXT : TEXT}>E</text>
              <text x={tx(2000)} y={TIME_Y + 20} textAnchor="middle" fontSize={10} fill={nextOn ? NEXT : TEXT}>2,000{nextOn ? " 다음" : ""}</text>

              {peerScene && (
                <g>
                  <rect x={tx(1200) - 5} y={TIME_Y - 5} width={10} height={10} fill="none" stroke={PEER} strokeWidth={1.25} />
                  <text x={tx(1200)} y={TIME_Y + 34} textAnchor="middle" fontSize={10} fontWeight={700} fill={PEER}>피어의 D 1,200</text>
                </g>
              )}
            </svg>

            <div className="mt-3 space-y-1.5">
              <ChecksumRow who="우리 노드" active={active} peerDiffers={false} visible />
              <ChecksumRow who="피어" active={active} peerDiffers={peerScene} visible={active >= 6} />
            </div>
          </div>
        );
      }}
    />
  );
}
