import SceneShell from "./SceneShell";

/**
 * 본문 대응: #tradeoff — d×d state에서 간섭 없이 꺼낼 수 있는 key-value 연관은 대략 d개(서로 직교하는 key 수)다.
 * d²는 state의 값 개수다. 넘치면 key끼리 직교할 수 없어 서로 다른 연관이 겹친다.
 * 그림은 d=4(값 16개, 직교 key 4개)로 줄이고 사실 하나를 key 방향 한 줄에 대응시킨 단순화다(가정). 사실 3개와 6개 두 경우를 비교한다.
 * Full attention은 사실마다 기록을 하나씩 늘려 겹침이 없다.
 */
const D = 4;
const CAPACITY = D;
const SCENES = [
  {
    label: "사실 3개 · 용량보다 적음",
    summary: "3 < 4 · 겹침 없음",
    count: 3,
    note: "이 예에서는 서로 직교하는 키 세 개를 골랐다. 세 사실을 한 줄에 하나씩 담아 겹침이 없다. 오른쪽 어텐션 기록도 3칸이다. 이렇게 키마다 사실 하나를 담으면 d=128에서 약 128개를 구분할 수 있다. 16,384는 상태에 담긴 값의 개수다.",
  },
  {
    label: "사실 6개 · 용량을 넘음",
    summary: "6 > 4 · 2줄에서 겹침",
    count: 6,
    note: "d=4에서 서로 직교하는 키는 최대 4개다. 이 예에서는 다섯째 키에 첫째 키의 방향을, 여섯째 키에 둘째 키의 방향을 다시 썼다. 겹친 줄을 읽으면 값이 섞여 한쪽이나 양쪽 모두 부정확할 수 있다. 오른쪽 어텐션은 사실마다 한 칸씩 6칸을 쓴다. 기록은 문맥이 길어질수록 늘어난다.",
  },
] as const;

const SKY = "#0284c7";
const RED = "#dc2626";
const AMBER = "#d97706";
const SLATE = "#64748b";
const LINE = "#94a3b8";
const CELL = 34;
const GX = 16;
const GY = 30;
const AX = 182;
const AC = 19;

function Panel({ count }: { count: number }) {
  const slots = Array.from({ length: CAPACITY }, (_, slot) => {
    const facts = Array.from({ length: count }, (_, fact) => fact).filter((fact) => fact % CAPACITY === slot);
    return facts.map((fact) => fact + 1);
  });
  const overlapped = slots.filter((facts) => facts.length > 1).length;
  const rows = slots.map((facts, i) => `${i + 1}행 ${facts.length ? "사실 " + facts.map((n) => n + "번").join(", ") : "비어 있음"}`);
  const description = `고정 상태의 값 ${D * D}개, 키 ${D}줄. ${rows.join(", ")}. 겹친 줄은 ${overlapped}개다. 전체 어텐션은 사실 ${count}개를 ${count}칸에 따로 기록한다.`;
  return (
    <>
      <div className="mx-auto grid max-w-[320px] grid-cols-[3fr_2fr] gap-x-3 gap-y-2 text-center text-sm sm:hidden" role="img" aria-label={description}>
        <div className="font-bold text-sky-900">고정 상태 d={D}<span className="block text-xs font-normal">키 {D}줄 · 값 {D * D}개</span></div>
        <div className="font-bold text-amber-900">전체 어텐션<span className="block text-xs font-normal">사실마다 1칸</span></div>
        <svg width="100%" viewBox="0 0 144 92" className="h-auto" aria-hidden="true">
          {slots.map((facts, slot) => {
            const clash = facts.length > 1;
            const ink = clash ? "#991b1b" : "#075985";
            const y = 2 + slot * 22;
            return (
              <g key={slot}>
                <text x={49} y={y + 16} fontSize={14} textAnchor="end" fill={facts.length ? ink : SLATE} fontWeight={clash ? 700 : 500}>
                  {facts.length ? `사실 ${facts.join("·")}` : "비움"}
                </text>
                {Array.from({ length: D }, (_, col) => (
                  <rect key={col} x={55 + col * 22} y={y} width={22} height={22} fill={ink} fillOpacity={facts.length ? 0.1 : 0} stroke={facts.length ? ink : LINE} strokeDasharray={clash ? "3 2" : undefined} />
                ))}
              </g>
            );
          })}
        </svg>
        <div className="grid grid-cols-3 content-start gap-1 font-semibold tabular-nums text-amber-900">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className="grid aspect-square place-items-center border border-amber-700 bg-amber-50">{i + 1}</span>
          ))}
        </div>
        <div className={overlapped ? "font-semibold text-red-800" : "text-slate-700"}>겹친 줄 {overlapped}개{overlapped > 0 && " (점선)"}</div>
        <div className="text-slate-700">기록 {count}칸</div>
      </div>
      <DesktopPanel count={count} slots={slots} overlapped={overlapped} description={description} />
    </>
  );
}

function DesktopPanel({ count, slots, overlapped, description }: { count: number; slots: number[][]; overlapped: number; description: string }) {
  return (
    <svg viewBox="0 0 360 200" className="mx-auto hidden h-auto w-full max-w-[560px] sm:block" role="img" aria-label={description}>
      <text x={GX} y={18} fontSize={11} fontWeight={700} fill={SKY}>고정 state d=4 · key 4줄</text>
      {slots.map((facts, slot) => {
        const y = GY + slot * CELL;
        const clash = facts.length > 1;
        const color = clash ? RED : SKY;
        return (
          <g key={slot}>
            {Array.from({ length: D }, (_, col) => (
              <rect key={col} x={GX + col * CELL} y={y} width={CELL} height={CELL} fill={facts.length ? color : "#ffffff"} fillOpacity={facts.length ? 0.14 : 0} stroke={facts.length ? color : LINE} strokeWidth={1} strokeDasharray={clash ? "3 2" : undefined} />
            ))}
            <text x={GX + (D * CELL) / 2} y={y + CELL / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={facts.length ? 700 : 400} fill={facts.length ? color : LINE}>
              {facts.length ? `사실 ${facts.join("·")}` : ""}
            </text>
          </g>
        );
      })}
      <text x={GX} y={GY + D * CELL + 18} fontSize={10} fill={overlapped ? RED : SLATE}>
        {overlapped ? `겹친 key 줄 ${overlapped}개 (점선)` : "겹친 key 줄 0개"}
      </text>
      <text x={AX} y={18} fontSize={11} fontWeight={700} fill={AMBER}>Full attention · 사실마다 1칸</text>
      {Array.from({ length: count }, (_, fact) => (
        <g key={fact}>
          <rect x={AX + (fact % 8) * AC} y={GY + Math.floor(fact / 8) * AC} width={AC - 2} height={AC - 2} fill={AMBER} fillOpacity={0.14} stroke={AMBER} strokeWidth={1} />
          <text x={AX + (fact % 8) * AC + (AC - 2) / 2} y={GY + Math.floor(fact / 8) * AC + 12} textAnchor="middle" fontSize={8} fill={AMBER}>{fact + 1}</text>
        </g>
      ))}
      <text x={AX} y={GY + D * CELL + 18} fontSize={10} fill={SLATE}>기록 {count}칸 · 겹침 없음</text>
    </svg>
  );
}

export default function CapacityOverlapViz() {
  return (
    <SceneShell
      eyebrow="고정된 상태의 용량"
      title="기록 두 개가 한 줄에 겹치면?"
      description="차원이 4인 공간에서 서로 직교하는 키는 최대 4개다. 상태의 숫자 16개가 독립적인 사실 16개를 뜻하지는 않는다. 여기서는 키 하나를 한 줄에 놓고 겹칠 줄을 예시로 골랐다."
      ariaLabel="사실 3개와 6개를 고정 state와 full attention 기록에 담았을 때 겹침 비교"
      scenes={SCENES}
      render={(active) => <Panel count={SCENES[active].count} />}
    />
  );
}
