import SceneShell from "./SceneShell";

/**
 * 본문 대응: #backup-restore 첫 문단 "DB base snapshot 뒤 ordered log를 적용합니다 … 최신 timestamp만 고르면
 * 서로 다른 세대가 섞입니다." 글 첫머리 사례(12:00 손상, 11:50 검증 log, 급여 명세서 object, KMS key)를 잇습니다.
 * 오른쪽 열의 "11:50 이후 기록"이 각 component에 있다는 것은 설명용 가정입니다.
 */
type Pick = "none" | "point" | "later";

type Row = { name: string; point: string; later: string; method: string };

const ROWS: readonly Row[] = [
  { name: "급여 DB", point: "사본과 변경 기록", later: "12:00 손상 · 검증 안 됨", method: "변경 순서대로 복원" },
  { name: "급여 명세서", point: "명세서 7판", later: "명세서 8판", method: "원장의 7판 선택" },
  { name: "대기열", point: "당시 처리 위치", later: "더 진행된 위치", method: "처리 위치 대조" },
  { name: "관리 키", point: "사본에 맞는 키", later: "교체된 새 키", method: "필요한 키 확인" },
];

type Scene = {
  label: string;
  summary: string;
  note: string;
  picks: readonly [Pick, Pick, Pick, Pick];
  verdict: string;
  bad: boolean;
};

const SCENES: readonly Scene[] = [
  {
    label: "마지막 검증 시점이 다르다",
    summary: "원장은 11시 50분까지 복원할 수 있다",
    note: "정오에 급여 데이터베이스가 손상됐다. 오전 11시 50분까지의 기록만 복원해 확인했다. 명세서와 대기열에는 그 뒤의 상태도 남아 있다.",
    picks: ["none", "none", "none", "none"],
    verdict: "선택 전",
    bad: false,
  },
  {
    label: "항목마다 최신 자료를 고르면",
    summary: "원장과 명세서가 맞지 않는다",
    note: "원장의 급여 한 건은 명세서 7판을 가리킨다. 최신 파일인 8판과 현재의 대기열 위치를 선택하면 같은 건을 가리키는지 보장할 수 없다. 이 상태에서 업무 재개를 보류한다.",
    picks: ["point", "later", "later", "later"],
    verdict: "세대 불일치 → 전환 중단",
    bad: true,
  },
  {
    label: "같은 급여 건의 자료를 맞춘다",
    summary: "11시 50분의 원장을 기준으로 대조",
    note: "기준 사본에 변경 기록을 순서대로 반영한다. 원장이 가리키는 명세서 7판을 열고 그때의 대기열 처리 위치와 필요한 키를 확인한다. 이제 금액과 지급 횟수, 권한을 시험할 수 있다.",
    picks: ["point", "point", "point", "point"],
    verdict: "자료 일치 → 업무 시험",
    bad: false,
  },
];

function Cell({ text, state }: { text: string; state: "idle" | "picked" | "wrong" | "off" }) {
  const cls =
    state === "picked"
      ? "border-[#2563eb] font-semibold text-foreground"
      : state === "wrong"
        ? "border-[#dc2626] font-semibold text-[#b91c1c] dark:text-[#f87171]"
        : state === "off"
          ? "border-dashed border-border/60 text-muted-foreground/60"
          : "border-border text-muted-foreground";
  return <div className={`flex min-h-[3.25rem] min-w-0 items-center rounded border bg-background px-2 py-1.5 text-[11px] leading-4 ${cls}`}>{text}</div>;
}

export default function GenerationMixViz() {
  return (
    <SceneShell
      eyebrow="복원할 자료 고르기"
      title="최신 명세서가 원장의 금액과 다르면 어떻게 할까?"
      description="왼쪽에는 오전 11시 50분의 원장과 맞는 자료가 있다. 오른쪽에는 그 뒤 바뀐 자료가 있다. 각 줄에서 무엇을 선택하는지 살펴보자."
      ariaLabel="항목마다 최신 자료를 선택할 때와 같은 시점의 원장에 맞춰 선택할 때의 차이"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-2">
            <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)] gap-2 text-[10px] font-bold text-muted-foreground sm:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]">
              <span>복원할 항목</span>
              <span>11:50 지점</span>
              <span>11:50 이후 (가정)</span>
            </div>
            {ROWS.map((row, index) => {
              const pick = scene.picks[index];
              const dbLater = index === 0;
              return (
                <div key={row.name} className="grid grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)] items-stretch gap-2 sm:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]">
                  <span className="self-center break-keep text-[11px] font-bold leading-4">{row.name}</span>
                  <Cell text={pick === "point" && active === 2 ? row.method : row.point} state={pick === "point" ? "picked" : "idle"} />
                  <Cell text={row.later} state={pick === "later" ? "wrong" : dbLater ? "off" : "idle"} />
                </div>
              );
            })}
            <div
              className={`mt-2 rounded-lg border px-3 py-2 text-sm font-bold ${scene.bad ? "border-[#dc2626] text-[#b91c1c] dark:text-[#f87171]" : "border-border"}`}
            >
              {scene.verdict}
            </div>
          </div>
        );
      }}
    />
  );
}
