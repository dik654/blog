import SceneShell from "./SceneShell";

/**
 * 본문 대응: #memory-lifecycle — input copy → bounds/schema 검증 → protected computation → private commit → 최소 output copy.
 * crash 위치가 commit 앞인지 뒤인지, 기록(operation ID·page identity·generation·result digest)이 있는지에 따라
 * 재시작 뒤 중복 commit이나 바뀐 page 적용이 생기는지 본다. op#7과 generation 3·4는 설명용 가정이다.
 */
const STEPS = ["입력 복사", "검증", "계산", "상태 확정", "출력 복사"] as const;

type Cell = "done" | "commit" | "crash" | "idle" | "dup" | "check" | "deny";

const SCENES = [
  {
    label: "정상 순서",
    summary: "상태 확정 1회 · 기록 남김",
    first: ["done", "done", "done", "commit", "done"],
    second: null,
    ledger: ["op#7 · 페이지 세대 3", "확정 완료 · 결과 해시값"],
    counterLabel: "상태 확정",
    counter: 1,
    retryNote: "",
    note: "입력을 안쪽에 복사해 검사한 뒤 계산한다. 내부 상태를 한 번 확정한 뒤 마지막에 꼭 필요한 출력만 밖으로 복사한다.",
  },
  {
    label: "상태 확정 전 중단",
    summary: "상태 확정 0회",
    first: ["done", "done", "crash", "idle", "idle"],
    second: null,
    ledger: ["op#7 · 페이지 세대 3", "계산 중 중단 · 확정 전"],
    counterLabel: "상태 확정",
    counter: 0,
    retryNote: "",
    note: "상태를 확정하기 전에 멈췄다. 이번 실행으로 반영한 내용은 없고 어느 단계에서 멈췄는지만 기록에 남는다.",
  },
  {
    label: "상태 확정 뒤 중단 · 기록 없이 재시도",
    summary: "상태 확정 2회 · 중복",
    first: ["done", "done", "done", "commit", "crash"],
    second: ["done", "done", "done", "dup", "done"],
    ledger: ["기록 없음", "확정 여부를 알 수 없음"],
    counterLabel: "상태 확정",
    counter: 2,
    retryNote: "무조건 재시도",
    note: "출력 복사 중 멈췄다면 내부 상태는 이미 확정된 뒤다. 이를 일시적인 오류로 보고 처음부터 다시 실행하면 같은 작업을 두 번 반영한다.",
  },
  {
    label: "기록이 있으면",
    summary: "상태 확정 1회 유지",
    first: ["done", "done", "done", "commit", "crash"],
    second: ["idle", "idle", "idle", "check", "idle"],
    ledger: ["op#7 · 페이지 세대 3", "확정 완료 · 결과 해시값"],
    counterLabel: "상태 확정",
    counter: 1,
    retryNote: "기록부터 확인",
    note: "작업 ID와 결과 해시값으로 이미 상태를 확정한 사실을 확인했다. 재시작해도 같은 작업을 두 번 반영하지 않는다.",
  },
  {
    label: "페이지가 바뀐 뒤 재시도",
    summary: "세대 3 ≠ 4 → 적용 안 함",
    first: ["done", "done", "crash", "idle", "idle"],
    second: ["idle", "idle", "idle", "deny", "idle"],
    ledger: ["op#7 · 페이지 세대 3", "현재 페이지 세대 4 · 재할당"],
    counterLabel: "새 페이지에 적용",
    counter: 0,
    retryNote: "op#7 재시도",
    note: "작업이 멈춘 사이에 페이지를 다른 용도로 다시 할당했다. 기록에 남은 페이지 세대와 현재 세대를 대조한다. 두 값이 달라 예전 요청을 적용하지 않는다.",
  },
] as const satisfies readonly {
  label: string;
  summary: string;
  first: readonly Cell[];
  second: readonly Cell[] | null;
  ledger: readonly [string, string];
  counterLabel: string;
  counter: number;
  retryNote: string;
  note: string;
}[];

const W = 360;
const H = 236;
const BW = 62;
const BG = 7;
const X0 = 11;
const BH = 34;

const STYLE: Record<Cell, { stroke: string; fill: string; text: string; tag: string; dashed: boolean }> = {
  done: { stroke: "#2563eb", fill: "none", text: "#2563eb", tag: "", dashed: false },
  commit: { stroke: "#16a34a", fill: "#dcfce7", text: "#15803d", tag: "1회째", dashed: false },
  crash: { stroke: "#dc2626", fill: "none", text: "#dc2626", tag: "중단", dashed: false },
  idle: { stroke: "#cbd5e1", fill: "none", text: "#94a3b8", tag: "", dashed: true },
  dup: { stroke: "#dc2626", fill: "#fee2e2", text: "#b91c1c", tag: "2회째", dashed: false },
  check: { stroke: "#16a34a", fill: "none", text: "#15803d", tag: "기록 확인", dashed: false },
  deny: { stroke: "#d97706", fill: "none", text: "#b45309", tag: "세대 불일치", dashed: false },
};

function Row({ y, cells, title }: { y: number; cells: readonly Cell[]; title: string }) {
  return (
    <g>
      <text x={X0} y={y - 6} fontSize={10} fontWeight={700} fill="#64748b">{title}</text>
      {STEPS.map((step, index) => {
        const cell = STYLE[cells[index]];
        const x = X0 + index * (BW + BG);
        return (
          <g key={step}>
            <rect x={x} y={y} width={BW} height={BH} rx={6} fill={cell.fill} stroke={cell.stroke} strokeWidth={1.25} strokeDasharray={cell.dashed ? "3 3" : undefined} />
            <text x={x + BW / 2} y={y + (cell.tag ? 14 : 21)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={cell.text}>
              {step === "상태 확정" ? "commit" : step}
            </text>
            {cell.tag && (
              <text x={x + BW / 2} y={y + 27} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={cell.text}>{cell.tag}</text>
            )}
          </g>
        );
      })}
    </g>
  );
}

export default function CommitOrderViz() {
  return (
    <SceneShell
      eyebrow="상태 확정과 재시작"
      title="상태를 확정하기 전에 멈췄는지 확정한 뒤 멈췄는지 확인한다"
      description="한 칸에 한 단계씩 표시했다. 기록에는 작업 ID와 페이지 식별값, 세대, 결과 해시값을 남긴다. 작업 번호 op#7과 세대 3, 4는 그림용 예시다."
      ariaLabel="입력 복사와 검증, 계산, 내부 상태 확정과 출력 복사 과정에서 멈춘 위치와 기록 유무에 따른 재시작 결과를 비교하는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const counterColor = scene.counter === 1 ? "#15803d" : scene.counter === 0 ? "#64748b" : "#b91c1c";
        return (
          <>
            <div className="space-y-2 text-[13px] leading-5 sm:hidden">
              <div className="rounded-md border p-2">
                <div className="grid grid-cols-3 gap-1 font-semibold"><span>단계</span><span>1차 실행</span><span>재시작</span></div>
                <ol className="divide-y">
                  {STEPS.map((step, i) => {
                    const status = (cell: Cell) => STYLE[cell].tag || (cell === "idle" ? "미실행" : "완료");
                    return (
                      <li key={step} className="grid grid-cols-3 gap-1 py-1">
                        <span>{step}</span>
                        <span>{status(scene.first[i])}</span>
                        <span>{scene.second ? status(scene.second[i]) : "—"}</span>
                      </li>
                    );
                  })}
                </ol>
                <p>{scene.second ? scene.retryNote : "재시작하지 않음"}</p>
              </div>
              <div className="rounded-md border p-2">
                <p>{scene.ledger[0]}</p>
                <p>{scene.ledger[1]}</p>
                <p className="font-bold">{scene.counterLabel} {scene.counter}회</p>
              </div>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto hidden h-auto w-full sm:block max-w-[480px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              <Row y={22} cells={scene.first} title="1차 실행" />
              {scene.second ? (
                <Row y={90} cells={scene.second} title={`재시작 · ${scene.retryNote}`} />
              ) : (
                <g>
                  <text x={X0} y={84} fontSize={10} fontWeight={700} fill="#94a3b8">재시작</text>
                  <rect x={X0} y={90} width={338} height={BH} rx={6} fill="none" stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                  <text x={X0 + 169} y={111} textAnchor="middle" fontSize={10} fill="#94a3b8">이 장면에서는 재시작하지 않음</text>
                </g>
              )}
              <rect x={X0} y={148} width={212} height={72} rx={8} fill="none" stroke="#94a3b8" strokeWidth={1} />
              <text x={X0 + 10} y={166} fontSize={9} fontWeight={700} fill="#64748b">기록</text>
              <text x={X0 + 10} y={186} fontSize={11.5} fontWeight={700} fill={scene.ledger[0] === "기록 없음" ? "#dc2626" : "#2563eb"}>{scene.ledger[0]}</text>
              <text x={X0 + 10} y={205} fontSize={10} fill="#64748b">{scene.ledger[1]}</text>
              <rect x={X0 + 222} y={148} width={116} height={72} rx={8} fill="none" stroke={counterColor} strokeWidth={1.25} />
              <text x={X0 + 280} y={168} textAnchor="middle" fontSize={10} fontWeight={700} fill="#64748b">{scene.counterLabel}</text>
              <text x={X0 + 280} y={202} textAnchor="middle" fontSize={24} fontWeight={700} fill={counterColor}>{scene.counter}회</text>
            </svg>
          </>
        );
      }}
    />
  );
}
