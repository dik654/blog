import SceneShell from "./SceneShell";

/**
 * 본문 대응: #proof-withdrawal-boundary 첫째 문단과 R 계산.
 * 고객은 자기 leaf가 liability root에 포함됐는지 확인할 수 있지만, 그것만으로 다른 고객이 모두 포함됐는지,
 * 자산이 담보로 묶이지 않았는지는 알 수 없다.
 * 검증 자산 105 BTC / 포함 채무 100 BTC = 1.05. 숨은 채무 20 BTC가 있으면 105 / 120 = 0.875.
 * 4명짜리 tree와 고객 B·C·D·E는 설명용 가정이다.
 */
const ASSET = 105;
const INCLUDED = 100;
const HIDDEN = 20;
const R_INCLUDED = ASSET / INCLUDED;
const R_ALL = ASSET / (INCLUDED + HIDDEN);

const SCENES = [
  {
    label: "민지의 기록 확인",
    summary: "최종 요약값이 같다",
    note: "민지의 잔액 기록에서 출발해 옆에 있는 기록의 요약값과 합치고 다시 요약한다. 이 과정을 위쪽으로 반복해 최종 요약값과 대조한다. 민지는 자신의 잔액이 이 목록에 들어갔는지 확인할 수 있다.",
  },
  {
    label: "목록에 빠진 고객",
    summary: "민지의 결과는 여전히 일치",
    note: "목록을 만들 때 고객 E를 빠뜨렸다. 민지가 확인한 네 명의 자료에는 처음부터 E가 없었다. 민지가 자기 잔액을 확인해도 E의 누락은 알아챌 수 없다.",
  },
  {
    label: "빠진 채무 20 BTC",
    summary: `${R_INCLUDED.toFixed(2)} → ${R_ALL.toFixed(3)}`,
    note: "네 명에게 돌려줄 100 BTC를 분모로 삼으면 비율은 1.05다. E의 20 BTC를 더하면 105를 120으로 나누게 돼 비율이 0.875로 내려간다. 모든 고객을 포함했는지는 원래 장부에서 확인해야 한다.",
  },
  {
    label: "자산의 사용 조건",
    summary: "잔액만으로 담보 여부를 알 수 없다",
    note: "고객 채무를 대조하는 동안에도 자산을 언제 쓸 수 있는지는 따로 확인한다. 일부가 담보로 묶여 있거나 잠시 빌린 자산이라면 그만큼의 수량을 고객에게 돌려줄 수 있는지 장담하기 어렵다.",
  },
] as const;

const BLUE = "#2563eb";
const GREEN = "#16a34a";
const SLATE = "#64748b";
const RED = "#dc2626";

function Node({ x, y, label, stroke, dashed = false, bold = false }: { x: number; y: number; label: string; stroke: string; dashed?: boolean; bold?: boolean }) {
  return (
    <g>
      <rect x={x - 32} y={y - 13} width={64} height={26} rx={6} fill="none" stroke={stroke} strokeWidth={bold ? 1.25 : 1} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={bold ? 700 : 400} fill={stroke === SLATE ? "#475569" : stroke}>{label}</text>
    </g>
  );
}

function Tree({ showHidden }: { showHidden: boolean }) {
  const leaves = [
    { x: 46, label: "민지 2", stroke: GREEN, bold: true },
    { x: 122, label: "고객 B", stroke: BLUE, bold: false },
    { x: 198, label: "고객 C", stroke: SLATE, bold: false },
    { x: 274, label: "고객 D", stroke: SLATE, bold: false },
  ];
  const leafY = 160;
  const midY = 98;
  const rootY = 36;
  return (
    <svg viewBox="0 0 360 200" className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={showHidden ? "고객 E가 빠져도 민지의 기록은 확인된다" : "민지의 기록에서 최종 요약값까지 다시 계산하는 경로"}>
      <line x1={46} y1={leafY - 13} x2={84} y2={midY + 13} stroke={GREEN} strokeWidth={1.25} />
      <line x1={122} y1={leafY - 13} x2={84} y2={midY + 13} stroke={SLATE} strokeWidth={1} />
      <line x1={198} y1={leafY - 13} x2={236} y2={midY + 13} stroke={SLATE} strokeWidth={1} />
      <line x1={274} y1={leafY - 13} x2={236} y2={midY + 13} stroke={SLATE} strokeWidth={1} />
      <line x1={84} y1={midY - 13} x2={160} y2={rootY + 13} stroke={GREEN} strokeWidth={1.25} />
      <line x1={236} y1={midY - 13} x2={160} y2={rootY + 13} stroke={SLATE} strokeWidth={1} />
      <Node x={160} y={rootY} label="일치 ✓" stroke={GREEN} bold />
      <Node x={84} y={midY} label="민지+B" stroke={GREEN} bold />
      <Node x={236} y={midY} label="C+D" stroke={BLUE} />
      {leaves.map((l) => (
        <Node key={l.label} x={l.x} y={leafY} label={l.label} stroke={l.stroke} bold={l.bold} />
      ))}
      <text x={46} y={leafY + 28} textAnchor="middle" fontSize={10} fill="#475569">BTC</text>
      {showHidden ? (
        <g>
          <Node x={324} y={midY} label="고객 E" stroke={RED} dashed />
          <text x={324} y={midY + 28} textAnchor="middle" fontSize={10} fill={RED}>목록 밖</text>
        </g>
      ) : null}
    </svg>
  );
}

function Bar({ label, value, scale, color, unknown = false }: { label: string; value: number; scale: number; color: string; unknown?: boolean }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)_4rem] items-center gap-2 text-xs">
      <span className="font-semibold">{label}</span>
      <div className="h-5 min-w-0 rounded-sm bg-muted/40">
        <div className="flex h-full items-center justify-end rounded-sm pr-1.5" style={{ width: `${(value / scale) * 100}%`, backgroundColor: color }}>
          {unknown ? <span className="text-[10px] font-bold text-white">담보 미확인</span> : null}
        </div>
      </div>
      <span className="text-right font-mono">{value} BTC</span>
    </div>
  );
}

function Ratio({ unknownAsset }: { unknownAsset: boolean }) {
  const scale = INCLUDED + HIDDEN;
  return (
    <div className="space-y-2">
      <Bar label="검증 자산" value={ASSET} scale={scale} color={BLUE} unknown={unknownAsset} />
      <Bar label="포함 채무" value={INCLUDED} scale={scale} color={GREEN} />
      <div className={unknownAsset ? "opacity-40" : ""}>
        <Bar label="수정 채무" value={INCLUDED + HIDDEN} scale={scale} color={RED} />
      </div>
      <div className="grid gap-2 pt-2 text-xs sm:grid-cols-2">
        <p className="rounded-md border border-border px-2 py-1.5"><span className="font-mono font-bold">105 ÷ 100 = {R_INCLUDED.toFixed(2)}</span> · 포함 채무 기준</p>
        <p className={`rounded-md border px-2 py-1.5 ${unknownAsset ? "border-border opacity-40" : "border-red-600"}`}><span className="font-mono font-bold">105 ÷ 120 = {R_ALL.toFixed(3)}</span> · 빠진 20 BTC 포함</p>
      </div>
    </div>
  );
}

export default function PorInclusionViz() {
  return (
    <SceneShell
      eyebrow="준비금 증명"
      title="내 잔액이 들어 있으면 다른 고객도 빠짐없이 들어 있을까?"
      description="민지부터 고객 D까지 네 명을 넣어 준비금 증명 자료를 만들었다고 가정한다. 명단에서 빠진 고객 E가 비율을 얼마나 바꾸는지 확인한다."
      ariaLabel="민지의 기록을 확인한 뒤 고객 E의 채무 20 BTC를 추가해 비율을 다시 계산하고 자산의 담보 여부를 살핀다"
      scenes={SCENES}
      render={(active) => (active < 2 ? <Tree showHidden={active === 1} /> : <Ratio unknownAsset={active === 3} />)}
    />
  );
}
