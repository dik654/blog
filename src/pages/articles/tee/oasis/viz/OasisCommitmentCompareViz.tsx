import SceneShell from "./OasisSceneShell";

/**
 * 본문 대응: #identity-key의 C=H(r‖R_in‖R_out‖H(M)) 식과 해석
 * "R_out만 같아도 M이 다르면 다른 C → discrepancy/backup 경로".
 * 칸에 적은 짧은 hex 값은 비교를 보이기 위한 가정값입니다.
 */
const FIELDS = [
  { key: "r", gloss: "라운드" },
  { key: "R_in", gloss: "실행 전 루트" },
  { key: "R_out", gloss: "실행 후 루트" },
  { key: "H(M)", gloss: "메시지 해시" },
] as const;

const A_VALUES = ["41", "a3…", "9f…", "5d…"] as const;
const B_SAME = ["41", "a3…", "9f…", "5d…"] as const;
const B_DIFF_M = ["41", "a3…", "9f…", "b2…"] as const;

const SCENES = [
  { label: "네 값을 붙여 해시 계산", summary: "C = H(r‖R_in‖R_out‖H(M))", note: "라운드 r과 실행 전후의 상태 루트 R_in, R_out, 합의 계층으로 보낼 메시지 M의 해시값 H(M)을 이어 붙인다. 전체의 해시를 다시 계산하면 결과 요약값 C가 된다." },
  { label: "두 실행자의 네 값이 모두 같은 경우", summary: "C 일치 → 같은 결과로 비교", note: "같은 라운드와 입력 루트에서 출력 루트 R_out과 메시지 M까지 모두 같으면 C도 같다. 이 값은 두 결과를 비교하고 루트 해시 서비스가 결과를 받을지 판단할 때 쓴다." },
  { label: "R_out은 같고 M만 다른 경우", summary: "C 불일치 → 예비 실행자 호출", note: "이 예에서는 상태 루트가 같아도 M이 달라 H(M)과 C가 달라진다. 같은 결과로 승인하지 않고 예비 실행자가 참여하는 불일치 처리 절차로 보낸다." },
] as const;

const ACCENT = "#2563eb";
const MUTED = "#94a3b8";
const TEXT = "#475569";
const FAIL = "#dc2626";
const CELL_X = [8, 70, 132, 194] as const;
const CELL_W = 56;
const C_X = 282;
const C_W = 70;

function Row({ label, y, values, diffIndex, cValue, tone }: { label: string; y: number; values: readonly string[]; diffIndex: number | null; cValue: string; tone: string }) {
  return (
    <g>
      <text x={8} y={y - 8} fontSize={10} fontWeight={700} fill={TEXT}>{label}</text>
      {values.map((value, i) => {
        const diff = diffIndex === i;
        return (
          <g key={FIELDS[i].key}>
            <rect x={CELL_X[i]} y={y} width={CELL_W} height={34} rx={5} fill={diff ? FAIL : "none"} fillOpacity={diff ? 0.08 : 0} stroke={diff ? FAIL : MUTED} strokeWidth={diff ? 1.25 : 1} />
            <text x={CELL_X[i] + CELL_W / 2} y={y + 14} textAnchor="middle" fontSize={9} fill={TEXT}>{FIELDS[i].key}</text>
            <text x={CELL_X[i] + CELL_W / 2} y={y + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill={diff ? FAIL : TEXT} fontFamily="ui-monospace, monospace">{value}</text>
          </g>
        );
      })}
      {[67, 129, 191].map((gx) => (
        <text key={gx} x={gx} y={y + 21} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEXT}>‖</text>
      ))}
      <line x1={252} y1={y + 17} x2={C_X - 4} y2={y + 17} stroke={tone} strokeWidth={1.25} />
      <path d={`M${C_X - 10} ${y + 13} L${C_X - 3} ${y + 17} L${C_X - 10} ${y + 21} Z`} fill={tone} />
      <text x={266} y={y + 11} textAnchor="middle" fontSize={8.5} fill={TEXT}>H</text>
      <rect x={C_X} y={y} width={C_W} height={34} rx={5} fill={tone} fillOpacity={0.1} stroke={tone} strokeWidth={1.25} />
      <text x={C_X + C_W / 2} y={y + 14} textAnchor="middle" fontSize={9} fill={TEXT}>C</text>
      <text x={C_X + C_W / 2} y={y + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill={tone} fontFamily="ui-monospace, monospace">{cValue}</text>
    </g>
  );
}

export default function OasisCommitmentCompareViz() {
  return (
    <SceneShell
      eyebrow="실행자의 결과 요약값 비교"
      title="출력 루트가 같아도 보내는 메시지가 다르면 C가 달라진다"
      description="실행자 A와 B가 제출한 값을 비교한다. 이 그림의 C는 설명용 모형이다. 실제 값의 표현 방식과 서명, 위원회 승인 정족수는 프로토콜을 따른다. 짧은 16진수 값은 비교를 위해 가정했다."
      ariaLabel="두 실행자가 보고한 r, R_in, R_out, H(M)과 결과 요약값 C 비교"
      scenes={SCENES}
      render={(active) => {
        const showB = active >= 1;
        const diff = active === 2;
        const bValues = diff ? B_DIFF_M : B_SAME;
        return (
          <>
            <div className="space-y-2 text-[13px] leading-5 sm:hidden">
              <div className="grid grid-cols-[minmax(0,1.6fr)_1fr_1fr] gap-1 font-semibold">
                <span>비교 항목</span><span>실행자 A</span><span>{showB ? "실행자 B" : "—"}</span>
              </div>
              {FIELDS.map((field, i) => (
                <div key={field.key} className="grid grid-cols-[minmax(0,1.6fr)_1fr_1fr] items-center gap-1 border-t pt-1">
                  <div><p>{field.gloss}</p><p className="font-mono text-xs">{field.key}</p></div>
                  <span>{A_VALUES[i]}</span>
                  <span className={diff && i === 3 ? "font-bold text-red-700 dark:text-red-400" : ""}>{showB ? bValues[i] : "—"}</span>
                </div>
              ))}
              <div className="grid grid-cols-[minmax(0,1.6fr)_1fr_1fr] gap-1 border-t pt-1 font-bold">
                <span>요약값 C</span><span>7c…</span><span>{showB ? (diff ? "e4…" : "7c…") : "—"}</span>
              </div>
              <p>{showB ? (diff ? "H(M)이 달라 두 결과가 다르다." : "모든 값이 일치한다.") : "메시지 M의 해시값 H(M)을 넣어 C를 구한다."}</p>
            </div>
            <svg viewBox="0 0 360 200" className="mx-auto hidden h-auto w-full sm:block max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <Row label="실행자 A" y={26} values={A_VALUES} diffIndex={null} cValue="7c…" tone={ACCENT} />
              {FIELDS.map((field, i) => (
                <text key={field.key} x={CELL_X[i] + CELL_W / 2} y={74} textAnchor="middle" fontSize={8.5} fill={TEXT}>{field.gloss}</text>
              ))}
              {active === 0 && (
                <g>
                  <rect x={194} y={92} width={56} height={30} rx={5} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
                  <text x={222} y={111} textAnchor="middle" fontSize={10} fill={TEXT}>M</text>
                  <line x1={222} y1={92} x2={222} y2={82} stroke={MUTED} strokeWidth={1} />
                  <text x={186} y={111} textAnchor="end" fontSize={9} fill={TEXT}>메시지 해시 · M → H(M)</text>
                </g>
              )}
              {showB && (
                <Row label="실행자 B" y={110} values={bValues} diffIndex={diff ? 3 : null} cValue={diff ? "e4…" : "7c…"} tone={diff ? FAIL : ACCENT} />
              )}
              {showB && (
                <text x={C_X + C_W / 2} y={170} textAnchor="middle" fontSize={12} fontWeight={700} fill={diff ? FAIL : ACCENT}>{diff ? "C_A ≠ C_B" : "C_A = C_B"}</text>
              )}
              {showB && (
                <text x={C_X + C_W / 2} y={190} textAnchor="middle" fontSize={10} fontWeight={700} fill={diff ? FAIL : ACCENT}>{diff ? "불일치" : "같은 결과"}</text>
              )}
              {diff && (
                <text x={8} y={170} fontSize={10} fill={TEXT}>r · R_in · R_out은 A와 같음</text>
              )}
            </svg>
          </>
        );
      }}
    />
  );
}
