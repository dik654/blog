import SceneShell from "./SceneShell";

/**
 * 본문 대응: #memory-lifecycle — (복사 전 length·pointer 범위 검사) input copy → bounds/schema 검증 → protected computation → private commit → 최소 output copy.
 * SGX 설정의 ENTER(ECALL)·LEAVE(OCALL)와 failure 표의 "Oversized ECALL length"(복사 전 거부, commit 0회),
 * "Host가 OCALL response 변조"(schema·operation ID 검증 실패로 rollback)를 같은 다섯 칸 위에 놓는다.
 * 마지막 두 장면은 operation ID·result digest 기록 유무에 따른 재시작. op#7은 설명용 가정이다.
 */
const STEPS = ["입력 복사", "검증", "계산", "상태 확정", "출력 복사"] as const;

type Cell = "done" | "commit" | "idle" | "deny" | "rollback" | "crash";

type Scene = {
  label: string;
  summary: string;
  cells: readonly Cell[];
  host: string;
  inArrow: "ok" | "blocked" | "none";
  outArrow: boolean;
  ocall: "none" | "tampered";
  ledger: readonly [string, string];
  counter: number;
  /** counter가 확정값이 아니라 가능한 최댓값일 때(기록 없이 재시작) 붙이는 hedge */
  possible?: boolean;
  note: string;
};

const SCENES: readonly Scene[] = [
  {
    label: "정상 ECALL",
    summary: "상태 확정 1회",
    cells: ["done", "done", "done", "commit", "done"],
    host: "EDL 진입점으로 ECALL · 포인터와 길이 전달",
    inArrow: "ok",
    outArrow: true,
    ocall: "none",
    ledger: ["op#7", "확정 완료 · 결과 해시값"],
    counter: 1,
    note: "복사 전에 외부에서 받은 포인터와 길이를 기준으로 크기와 범위, 가리키는 영역이 겹치는지, 정수 범위를 넘는지 확인한다. 안쪽에 복사한 값도 다시 검사한다. 내부 상태를 확정한 뒤 필요한 출력만 내보낸다.",
  },
  {
    label: "ECALL 길이 초과",
    summary: "복사 전 거부 · 상태 확정 0회",
    cells: ["deny", "idle", "idle", "idle", "idle"],
    host: "ECALL에 허용 범위를 넘는 길이 전달",
    inArrow: "blocked",
    outArrow: false,
    ocall: "none",
    ledger: ["op#7", "길이 검사 실패 · 복사 안 함"],
    counter: 0,
    note: "포인터와 길이는 밖에서 받았으므로 그대로 믿지 않는다. 길이가 허용 범위를 넘어 복사 전에 거부했다. 내부 상태를 확정한 횟수는 0회다.",
  },
  {
    label: "호스트가 OCALL 응답을 바꾼 경우",
    summary: "검증 실패 → 이전 상태로 복귀 · 확정 0회",
    cells: ["done", "done", "rollback", "idle", "idle"],
    host: "OCALL로 입출력 요청 · 달라진 응답",
    inArrow: "ok",
    outArrow: false,
    ocall: "tampered",
    ledger: ["op#7", "응답 형식과 작업 ID 불일치"],
    counter: 0,
    note: "OCALL로 보낼 메시지는 최소로 줄인다. 돌아온 응답도 외부 입력으로 보고 형식과 작업 ID를 확인한다. 맞지 않으면 이전 상태로 되돌린다.",
  },
  {
    label: "확정 뒤 중단 · 기록 없이 재시작",
    summary: "같은 작업을 2회 반영할 수 있음",
    cells: ["done", "done", "done", "commit", "crash"],
    host: "출력 복사 중 중단 → 처음부터 다시 ECALL",
    inArrow: "ok",
    outArrow: false,
    ocall: "none",
    ledger: ["기록 없음", "재시작 뒤 중복 반영 가능"],
    counter: 2,
    possible: true,
    note: "내부 상태를 이미 확정했다. 기록을 남기지 않고 일시적인 오류로 보고 다시 실행하면 같은 작업을 두 번 반영할 수 있다.",
  },
  {
    label: "기록을 남긴 경우",
    summary: "상태 확정 1회 유지",
    cells: ["done", "done", "done", "commit", "crash"],
    host: "출력 복사 중 중단 → 같은 op#7로 재시작",
    inArrow: "ok",
    outArrow: false,
    ocall: "none",
    ledger: ["op#7", "확정 완료 확인 · 재반영 안 함"],
    counter: 1,
    note: "작업 ID와 결과 해시값으로 이미 상태를 확정했다는 사실을 확인한다. 다시 시작해도 같은 작업을 두 번 반영하지 않는다.",
  },
];

const W = 360;
const H = 240;
const BW = 62;
const BG = 7;
const X0 = 11;
const CY = 100;
const BH = 36;
const ACCENT = "#2563eb";
const MUTED = "#64748b";
const LINE = "#94a3b8";
const FAINT = "#cbd5e1";
const ALERT = "#dc2626";

const STYLE: Record<Cell, { stroke: string; fill: string; text: string; tag: string; dashed: boolean }> = {
  done: { stroke: ACCENT, fill: "none", text: ACCENT, tag: "", dashed: false },
  commit: { stroke: "#16a34a", fill: "#dcfce7", text: "#15803d", tag: "완료", dashed: false },
  idle: { stroke: FAINT, fill: "none", text: LINE, tag: "", dashed: true },
  deny: { stroke: ALERT, fill: "none", text: ALERT, tag: "복사 전 거부", dashed: false },
  rollback: { stroke: ALERT, fill: "none", text: ALERT, tag: "복귀", dashed: false },
  crash: { stroke: ALERT, fill: "none", text: ALERT, tag: "중단", dashed: false },
};

function cx(index: number) {
  return X0 + index * (BW + BG) + BW / 2;
}

function VArrow({ x, from, to, color, dashed = false }: { x: number; from: number; to: number; color: string; dashed?: boolean }) {
  const dir = to > from ? 1 : -1;
  return (
    <g>
      <line x1={x} x2={x} y1={from} y2={to - dir * 3} stroke={color} strokeWidth={1.25} strokeDasharray={dashed ? "3 3" : undefined} />
      <path d={`M${x - 3} ${to - dir * 5} L${x} ${to} L${x + 3} ${to - dir * 5}`} fill="none" stroke={color} strokeWidth={1.25} />
    </g>
  );
}

export default function EnclaveCallOrderViz() {
  return (
    <SceneShell
      eyebrow="인클레이브의 경계와 처리 순서"
      title="외부 입력을 안으로 복사해 검사한 뒤 상태를 확정한다"
      description="호스트 프로세스는 신뢰 범위 밖에 있다. 인클레이브 안에서는 다섯 단계에 걸쳐 요청을 처리한다. 네 번째 칸에서 내부 상태를 확정한다. 작업 번호 op#7은 설명을 위해 정했다."
      ariaLabel="ECALL 입력 복사, 검증, 계산, 상태 확정, 출력 복사 과정에서 길이 초과와 OCALL 응답 변경, 확정 뒤 중단과 재시작을 비교하는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const counterColor = scene.counter === 1 ? "#15803d" : scene.counter === 0 ? MUTED : "#b91c1c";
        return (
          <>
            <div className="space-y-2 text-[13px] leading-5 sm:hidden">
              <div className="rounded-md border p-2">
                <p className="font-semibold">호스트 프로세스 · 신뢰 범위 밖</p>
                <p>{scene.host}</p>
              </div>
              <div className="rounded-md border border-dashed p-2">
                <p className="font-semibold">인클레이브 안쪽</p>
                <ol className="mt-1 divide-y">
                  {STEPS.map((step, index) => {
                    const status = scene.cells[index];
                    const label = STYLE[status].tag || (status === "idle" ? "실행 전" : "완료");
                    return (
                      <li key={step} className="py-1">
                        <div className="flex flex-wrap justify-between gap-1">
                          <span>{index + 1} · {step}</span>
                          <span className={status === "idle" ? "text-muted-foreground" : "font-semibold"}>{label}</span>
                        </div>
                        {index === 2 && scene.ocall === "tampered" && <p>최소 메시지 전달 → 달라진 응답</p>}
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="rounded-md border p-2">
                <p>기록 · {scene.ledger[0]}</p>
                <p>{scene.ledger[1]}</p>
                <p className="font-bold">상태 확정 {scene.counter}회{scene.possible ? "가 될 수 있음" : ""}</p>
              </div>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto hidden h-auto w-full max-w-[440px] sm:block" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              <rect x={X0} y={6} width={338} height={42} rx={8} fill="none" stroke={LINE} strokeWidth={1} />
              <text x={X0 + 10} y={22} fontSize={10.5} fontWeight={700} fill={MUTED}>호스트 프로세스 · 신뢰 범위 밖</text>
              <text x={X0 + 10} y={39} fontSize={10.5} fontWeight={700} fill={MUTED}>{scene.host}</text>

              <line x1={X0} x2={X0 + 338} y1={70} y2={70} stroke={MUTED} strokeWidth={1} strokeDasharray="5 4" />
              <text x={X0 + 294} y={84} textAnchor="end" fontSize={10.5} fontWeight={700} fill={MUTED}>인클레이브 안쪽</text>

              {scene.inArrow !== "none" && (
                <VArrow x={cx(0)} from={48} to={CY} color={scene.inArrow === "blocked" ? ALERT : ACCENT} dashed={scene.inArrow === "blocked"} />
              )}
              {scene.inArrow === "blocked" && (
                <g>
                  <line x1={cx(0) - 6} x2={cx(0) + 6} y1={64} y2={76} stroke={ALERT} strokeWidth={1.25} />
                  <line x1={cx(0) + 6} x2={cx(0) - 6} y1={64} y2={76} stroke={ALERT} strokeWidth={1.25} />
                </g>
              )}
              {scene.outArrow && <VArrow x={cx(4)} from={CY} to={48} color={ACCENT} />}
              {scene.ocall === "tampered" && (
                <g>
                  <VArrow x={cx(2) - 9} from={CY} to={48} color={ACCENT} />
                  <VArrow x={cx(2) + 9} from={48} to={CY} color={ALERT} />
                  <text x={cx(2) - 14} y={63} textAnchor="end" fontSize={10.5} fill={ACCENT}>최소 메시지</text>
                  <text x={cx(2) + 14} y={63} fontSize={10.5} fill={ALERT}>변조된 응답</text>
                </g>
              )}

              {STEPS.map((step, index) => {
                const cell = STYLE[scene.cells[index]];
                const x = X0 + index * (BW + BG);
                return (
                  <g key={step}>
                    <rect x={x} y={CY} width={BW} height={BH} rx={6} fill={cell.fill} stroke={cell.stroke} strokeWidth={1.25} strokeDasharray={cell.dashed ? "3 3" : undefined} />
                    <text x={x + BW / 2} y={CY + (cell.tag ? 15 : 22)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={cell.text}>{step}</text>
                    {cell.tag && <text x={x + BW / 2} y={CY + 29} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={cell.text}>{cell.tag}</text>}
                  </g>
                );
              })}

              <rect x={X0} y={154} width={212} height={72} rx={8} fill="none" stroke={LINE} strokeWidth={1} />
              <text x={X0 + 10} y={172} fontSize={9.5} fontWeight={700} fill={MUTED}>기록</text>
              <text x={X0 + 10} y={192} fontSize={11.5} fontWeight={700} fill={scene.ledger[0] === "기록 없음" ? ALERT : ACCENT}>{scene.ledger[0]}</text>
              <text x={X0 + 10} y={211} fontSize={10} fill={MUTED}>{scene.ledger[1]}</text>
              <rect x={X0 + 222} y={154} width={116} height={72} rx={8} fill="none" stroke={counterColor} strokeWidth={1.25} />
              <text x={X0 + 280} y={174} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>상태 확정</text>
              <text x={X0 + 280} y={scene.possible ? 202 : 208} textAnchor="middle" fontSize={24} fontWeight={700} fill={counterColor}>{scene.counter}회</text>
              {scene.possible && <text x={X0 + 280} y={218} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={counterColor}>될 수 있음</text>}
            </svg>
          </>
        );
      }}
    />
  );
}
