import PayloadSceneShell from "../../reth-payload-builder/viz/PayloadSceneShell";

/**
 * 본문 대응: #baseline — Hash만 같다고 충분하지 않다. 실패한 build가 우연히 이전 best를 반환할 수 있으므로
 * attempt outcome, typed error와 fallback 여부도 함께 저장한다.
 * 숫자 없음. 0x… hash 값과 두 구현의 결과는 설명용 가정이다.
 */
type Cell = { base: string; cand: string };

const ROWS: readonly { key: string; title: string }[] = [
  { key: "hash", title: "후보 해시" },
  { key: "outcome", title: "시도 결과" },
  { key: "error", title: "오류 종류" },
  { key: "source", title: "반환된 후보" },
];

const NORMAL: Record<string, Cell> = {
  hash: { base: "0xa1… (가정)", cand: "0xa1… (가정)" },
  outcome: { base: "Better", cand: "Better" },
  error: { base: "없음", cand: "없음" },
  source: { base: "이번 조립", cand: "이번 조립" },
};

const FAILED: Record<string, Cell> = {
  hash: { base: "0xa1… (가정)", cand: "0xa1… (가정)" },
  outcome: { base: "Better", cand: "시도 오류" },
  error: { base: "없음", cand: "기록됨" },
  source: { base: "이번 조립", cand: "이전 후보" },
};

const SCENES = [
  {
    label: "정상 경로",
    summary: "네 칸 모두 같음",
    note: "정상 경로에서는 두 판에서 받은 후보의 해시도, 조립 결과도 같다. 오류도 없다. 이 묶음 전체를 비교 기준으로 남긴다.",
    data: NORMAL,
    visible: 4,
  },
  {
    label: "해시만 비교",
    summary: "같음 → 실패를 놓침",
    note: "변경판에서 조립을 시도하다 오류가 났다. 전에 보관한 후보를 내줬는데 마침 기준판과 해시가 같다고 하자. 해시만 보면 둘을 같다고 판단하게 된다.",
    data: FAILED,
    visible: 1,
  },
  {
    label: "묶음으로 비교",
    summary: "시도 결과에서 처음 차이가 난다",
    note: "시도 결과와 오류 종류, 어느 후보를 내줬는지까지 기록한다. 해시가 같더라도 그 아래 줄에서 이번 조립에 실패했다는 사실을 알 수 있다.",
    data: FAILED,
    visible: 4,
  },
] as const;

export default function SameHashBundleViz() {
  return (
    <PayloadSceneShell
      eyebrow="같은 입력에서 비교 기준을 만들 때"
      title="후보의 해시가 같아도 조립에 실패했을 수 있다"
      description="왼쪽은 기준판, 오른쪽은 변경판이다. 한 줄에 한 항목을 보여 준다. 빨간 칸은 값이 다른 곳이다. 흐린 줄은 저장하지 않아 비교할 수 없는 값이다."
      ariaLabel="해시만 저장할 때와 결과 전체를 저장할 때 조립 실패가 어떻게 보이는지 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const verdict = ROWS.slice(0, scene.visible).some((row) => scene.data[row.key].base !== scene.data[row.key].cand);
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-px bg-border p-px text-[10px] leading-4 sm:text-xs">
              <div className="bg-background px-2 py-2 font-bold text-muted-foreground">저장한 값</div>
              <div className="bg-background px-2 py-2 text-center font-bold">Base</div>
              <div className="bg-background px-2 py-2 text-center font-bold">Candidate</div>
              {ROWS.map((row, index) => {
                const cell = scene.data[row.key];
                const shown = index < scene.visible;
                const differs = shown && cell.base !== cell.cand;
                const tone = !shown ? "text-muted-foreground/40" : differs ? "font-bold text-red-700 dark:text-red-400" : "";
                return (
                  <div key={row.key} className="contents">
                    <div className={`break-keep bg-background px-2 py-2 font-mono ${shown ? "" : "text-muted-foreground/40"}`}>{row.title}</div>
                    <div className={`break-keep bg-background px-2 py-2 text-center ${shown ? "" : "text-muted-foreground/40"}`}>{shown ? cell.base : "저장 안 함"}</div>
                    <div className={`break-keep px-2 py-2 text-center ${differs ? "bg-red-50 dark:bg-red-950/40" : "bg-background"} ${tone}`}>{shown ? cell.cand : "저장 안 함"}</div>
                  </div>
                );
              })}
            </div>
            <div className={`mt-3 rounded-md border px-3 py-2 text-center text-xs font-bold ${verdict ? "border-red-600 text-red-700 dark:text-red-400" : active === 1 ? "border-dashed border-amber-600 text-amber-700 dark:text-amber-400" : "border-primary text-primary"}`}>
              {verdict ? "차이 발견 → 첫 차이 기록" : active === 1 ? "같다고 오판 (변경판 조립 실패)" : "일치"}
            </div>
          </div>
        );
      }}
    />
  );
}
