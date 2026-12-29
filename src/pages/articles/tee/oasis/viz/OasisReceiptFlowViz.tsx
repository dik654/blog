import SceneShell from "./OasisSceneShell";

/**
 * 본문 대응: #execution-boundary — ORDER → EXECUTE → COMMIT → RELEASE 네 단계와
 * 실패 주입 표의 "Wrong runtime enclave identity → key release 0".
 * 열 = 네 책임 주체, 줄 = 글이 적은 단계 순서. 앞 단계 상자는 흐리게 남겨
 * 서로 다른 주체가 서로 다른 receipt를 남긴다는 점을 보입니다.
 */
const LANES = [
  { tag: "합의", sub: "순서와 등록" },
  { tag: "ParaTime", sub: "계산 위원회" },
  { tag: "저장", sub: "MKVS 데이터" },
  { tag: "키 관리자", sub: "에포크별 정책" },
] as const;

const SCENES = [
  { label: "순서", summary: "합의 계층이 거래 순서를 결정", note: "합의 계층은 라운드와 실행 환경 ID, 실행 전 상태를 요약한 입력 루트 R_in과 거래 묶음을 확정해 계산 위원회에 보낸다. 기밀 실행에 쓰는 평문을 합의 계층에서 직접 처리하지는 않는다." },
  { label: "실행", summary: "R_in → R_out, 메시지 M", note: "계산 위원회는 같은 입력과 같은 실행 환경 버전에서 정해진 규칙대로 상태를 바꾼다. 그 결과로 출력 루트 R_out과 합의 계층에 보낼 메시지 M을 계산한다." },
  { label: "확정", summary: "실행 결과와 저장 확인서", note: "실행자가 제출한 값과 저장 노드가 서명한 확인서가 합의 계층의 루트 해시 서비스에 모인다. 서비스는 둘을 검증하고 결과가 서로 다른지 살핀다. 저장 확인서가 없으면 데이터를 사용할 수 있는지 확인하기 전까지 결과 확정을 보류한다." },
  { label: "키 지급 조건", summary: "조건을 통과해야 키 지급", note: "키 관리자는 증명한 실행 환경과 에포크, 정책이 맞을 때만 비공개 상태를 여는 키를 준다. 거래 순서나 상태 루트가 맞아도 이 검사는 필요하다. 상태를 읽어 실행하려면 키가 먼저 필요하다. 네 번째 칸은 별도 확인 기록을 표시한 자리다." },
  { label: "키 지급 거부", summary: "식별값 불일치 → 키 지급 0건", note: "03절의 실패 시험 중 인클레이브 식별값이 정책과 다른 경우다. 키 관리자가 내준 키는 0건이다. 그림에서 점선은 키를 보내지 않았다는 뜻이다." },
] as const;

const COL = [45, 135, 225, 315] as const;
const ROW = [56, 104, 152, 200] as const;
const BOX_W = 80;
const BOX_H = 36;
const ACCENT = "#2563eb";
const MUTED = "#94a3b8";
const TEXT = "#475569";
const FAIL = "#dc2626";

function Box({ lane, row, lines, state, tone = ACCENT }: { lane: number; row: number; lines: readonly [string, string]; state: "hidden" | "past" | "active"; tone?: string }) {
  if (state === "hidden") return null;
  const x = COL[lane] - BOX_W / 2;
  const y = ROW[row];
  const active = state === "active";
  return (
    <g opacity={active ? 1 : 0.45}>
      <rect x={x} y={y} width={BOX_W} height={BOX_H} rx={6} fill={active ? tone : "none"} fillOpacity={active ? 0.1 : 0} stroke={active ? tone : MUTED} strokeWidth={active ? 1.25 : 1} />
      <text x={COL[lane]} y={y + 15} textAnchor="middle" fontSize={10} fontWeight={700} fill={active ? tone : TEXT}>{lines[0]}</text>
      <text x={COL[lane]} y={y + 28} textAnchor="middle" fontSize={9} fill={TEXT}>{lines[1]}</text>
    </g>
  );
}

function Arrow({ d, label, lx, ly, state, tone = ACCENT, id, anchor = "middle", dashed = false }: { d: string; label: string; lx: number; ly: number; state: "hidden" | "past" | "active"; tone?: string; id: string; anchor?: "start" | "middle" | "end"; dashed?: boolean }) {
  if (state === "hidden") return null;
  const active = state === "active";
  const color = active ? tone : MUTED;
  return (
    <g opacity={active ? 1 : 0.45}>
      <defs>
        <marker id={id} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0L7 3.5L0 7Z" fill={color} />
        </marker>
      </defs>
      <path d={d} fill="none" stroke={color} strokeWidth={active ? 1.25 : 1} strokeDasharray={dashed ? "4 3" : undefined} markerEnd={`url(#${id})`} />
      <text x={lx} y={ly} textAnchor={anchor} fontSize={9} fontWeight={700} fill={color}>{label}</text>
    </g>
  );
}

export default function OasisReceiptFlowViz() {
  return (
    <SceneShell
      eyebrow="급여 거래 한 건"
      title="네 주체가 서로 다른 처리 기록을 남긴다"
      description="거래 순서와 실행, 결과 확정을 따라간 뒤 키 지급 조건을 별도로 확인한다. 앞에서 살핀 내용은 흐리게 표시한다. 키를 확인하는 장면은 실제 처리 시점을 나타내지 않는다."
      ariaLabel="Oasis에서 합의 계층과 ParaTime, 저장 노드, 키 관리자가 남기는 기록"
      scenes={SCENES}
      render={(active) => {
        const st = (step: number): "hidden" | "past" | "active" => (active < step ? "hidden" : active === step ? "active" : "past");
        const releaseFailed = active === 4;
        const release = active >= 3 ? "active" : "hidden";
        return (
          <>
            <div className="space-y-2 text-[13px] leading-5 sm:hidden">
              <ol className="space-y-2">
                <li className="rounded-md border p-2">
                  <p className="font-semibold">합의 계층 · 거래 순서</p>
                  <p>라운드와 입력 루트 R_in, 거래 묶음을 계산 위원회에 보낸다.</p>
                </li>
                {active >= 1 && (
                  <li className="rounded-md border p-2">
                    <p className="font-semibold">ParaTime · 계산 위원회</p>
                    <p>입력 루트 R_in → 출력 루트 R_out과 메시지 M</p>
                  </li>
                )}
                {active >= 2 && (
                  <li className="rounded-md border p-2">
                    <p className="font-semibold">저장 노드와 루트 해시 서비스</p>
                    <p>저장 노드가 MKVS 자료를 보관한다. 서명한 저장 확인서와 실행자의 결과를 루트 해시 서비스가 검증한다.</p>
                  </li>
                )}
              </ol>
              {active >= 3 && (
                <div className="rounded-md border border-dashed p-2">
                  <p className="font-semibold">별도 확인 · 키 관리자</p>
                  <p>{releaseFailed ? "식별값이 달라 상태 키 지급 0건" : "실행 대상과 에포크, 정책 일치 → 상태 키 지급"}</p>
                </div>
              )}
            </div>
            <svg viewBox="0 0 360 246" className="mx-auto hidden h-auto w-full sm:block max-w-[500px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              {LANES.map((lane, i) => (
                <g key={lane.tag}>
                  <text x={COL[i]} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill={ACCENT}>{lane.tag}</text>
                  <text x={COL[i]} y={30} textAnchor="middle" fontSize={8.5} fill={TEXT}>{lane.sub}</text>
                  <line x1={COL[i]} x2={COL[i]} y1={40} y2={242} stroke={MUTED} strokeWidth={1} strokeDasharray="2 4" opacity={0.6} />
                </g>
              ))}
              <Box lane={0} row={0} lines={["라운드 · R_in", "거래 순서 결정"]} state={st(0)} />
              <Arrow id={`oasis-flow-a-${active}`} d="M70 92 L108 104" label="거래 묶음" lx={100} ly={92} anchor="start" state={st(1)} />
              <Box lane={1} row={1} lines={["R_in → R_out", "메시지 M"]} state={st(1)} />
              <Arrow id={`oasis-flow-b-${active}`} d="M108 140 L72 152" label="결과 요약값" lx={98} ly={152} anchor="start" state={st(2)} />
              <Box lane={0} row={2} lines={["루트 해시", "검증 · 보관"]} state={st(2)} />
              <Box lane={2} row={2} lines={["R_out 자료", "서명한 확인서"]} state={st(2)} />
              <Arrow id={`oasis-flow-c-${active}`} d="M185 178 L87 178" label="저장 확인" lx={136} ly={172} state={st(2)} />
              <Box
                lane={3}
                row={3}
                lines={releaseFailed ? ["식별값 불일치", "정책과 다름"] : ["대상·에포크", "정책 확인"]}
                state={release}
                tone={releaseFailed ? FAIL : ACCENT}
              />
              {active >= 3 && (
                <Arrow
                  id={`oasis-flow-key-${active}`}
                  d="M275 218 L177 218"
                  label={releaseFailed ? "키 지급 0건" : "상태 키"}
                  lx={226}
                  ly={209}
                  state="active"
                  tone={releaseFailed ? FAIL : ACCENT}
                  dashed={releaseFailed}
                />
              )}
              {releaseFailed && (
                <g stroke={FAIL} strokeWidth={1.25}>
                  <line x1={220} y1={213} x2={232} y2={223} />
                  <line x1={232} y1={213} x2={220} y2={223} />
                </g>
              )}
              <Box
                lane={1}
                row={3}
                lines={releaseFailed ? ["비공개 상태", "키 없음"] : ["비공개 상태", "키 받음"]}
                state={release}
                tone={releaseFailed ? FAIL : ACCENT}
              />
            </svg>
          </>
        );
      }}
    />
  );
}
