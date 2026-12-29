import LsmSceneShell from "./LsmSceneShell";

/**
 * 본문 대응: #read-path — 조회는 memtable, immutable memtable, SSTable 후보를 합쳐
 * snapshot sequence 이하에서 가장 큰 항목을 고릅니다. Bloom filter negative는 그 파일의 data block을 건너뛰고,
 * positive는 index·data를 계속 확인합니다. Tombstone을 지나쳐 오래된 항목을 반환하면 삭제한 값이 되살아납니다.
 * (이 배치에서는 tombstone 바로 아래가 A@52=9라 잘못된 결과가 A=9가 됩니다. A@41=7만 남았다면 본문 예처럼 A=7.)
 * 항목이 어느 위치에 있는지는 설명용 가정입니다.
 */
type Place = {
  name: string;
  sst: boolean;
  entry: { seq: number; text: string } | null;
};

const PLACES: readonly Place[] = [
  { name: "현재 메모리 표", sst: false, entry: { seq: 60, text: "A@60 삭제" } },
  { name: "동결된 메모리 표", sst: false, entry: { seq: 52, text: "A@52 = 9" } },
  { name: "SST-1", sst: true, entry: { seq: 41, text: "A@41 = 7" } },
  { name: "SST-2", sst: true, entry: null },
];

type RowState = "plain" | "skip" | "check" | "pick" | "hidden" | "passed" | "wrong";

const SCENES = [
  {
    label: "흩어진 후보",
    summary: "같은 키 A가 세 곳에",
    states: ["plain", "plain", "plain", "plain"] as readonly RowState[],
    bloom: false,
    result: "아직 고르지 않음",
    tone: "neutral",
    note: "키 A의 기록이 현재 메모리 표와 더는 바뀌지 않는 표, 정렬 파일에 나뉘어 있다고 하자. SST-2에는 다른 키만 있다. 각 위치의 후보를 모아서 비교해야 한다.",
  },
  {
    label: "블룸 필터로 파일 거르기",
    summary: "없으면 데이터 블록 생략",
    states: ["check", "check", "check", "skip"] as readonly RowState[],
    bloom: true,
    result: "후보 A@60 · A@52 · A@41",
    tone: "neutral",
    note: "정렬 파일마다 블룸 필터가 달려 있다. SST-2의 필터는 A가 없다고 알려 주므로 데이터 블록을 건너뛴다. SST-1은 있을 수 있다고 나오므로 색인과 실제 데이터를 읽어 A@41을 찾는다.",
  },
  {
    label: "61번 시점에서 선택하기",
    summary: "61 이하 최댓값 = A@60",
    states: ["pick", "hidden", "hidden", "skip"] as readonly RowState[],
    bloom: true,
    result: "A@60 삭제 표시 → 없음",
    tone: "good",
    note: "세 후보의 순번이 모두 61 이하다. 가장 최근인 A@60은 삭제를 나타내므로 A@52와 A@41은 보이지 않는다. 필터가 어느 값을 보여 줄지 결정하지는 않는다.",
  },
  {
    label: "삭제 표시를 지나치면",
    summary: "삭제한 값이 되살아남",
    states: ["passed", "wrong", "hidden", "skip"] as readonly RowState[],
    bloom: true,
    result: "잘못된 결과 A = 9",
    tone: "bad",
    note: "삭제 표시 다음의 옛값을 돌려주면 지운 값이 되살아난다. 여기서는 바로 아래의 A@52=9가 먼저 나온다. A=7만 남아 있어도 마찬가지다. 삭제 표시는 그 시점부터 이전 값을 가린다.",
  },
] as const;

const ROW = {
  plain: "border-border bg-background",
  check: "border-border bg-background",
  skip: "border-dashed border-border/70 text-muted-foreground",
  pick: "border-primary bg-background",
  hidden: "border-border bg-background text-muted-foreground",
  passed: "border-border bg-background text-muted-foreground",
  wrong: "border-rose-600 bg-background",
} as const;

const TAG: Record<RowState, string> = {
  plain: "",
  check: "확인",
  skip: "건너뜀",
  pick: "선택",
  hidden: "가려짐",
  passed: "지나침",
  wrong: "잘못 반환",
};

const TONE = {
  neutral: "border-border text-muted-foreground",
  good: "border-primary text-primary",
  bad: "border-rose-600 text-rose-700 dark:text-rose-300",
} as const;

export default function ReadCandidatesViz() {
  return (
    <LsmSceneShell
      eyebrow="읽기 경로 · 후보 모으기"
      title="흩어진 기록에서 조회 시점에 맞는 하나를 고른다"
      description="한 줄은 항목이 있는 곳을 가리킨다. 항목의 위치는 설명용으로 정했다. 순번 41·52·60은 본문에서도 같다."
      ariaLabel="메모리 표 두 개와 정렬 파일 두 개에서 키 A를 찾을 때 블룸 필터로 파일을 거르고 61번 시점에서 삭제 표시를 고르는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <div className="space-y-2">
              {PLACES.map((place, index) => {
                const state = scene.states[index];
                const bloomText = !place.sst || !scene.bloom ? "—" : place.entry ? "후보" : "없음";
                return (
                  <div key={place.name} className={`grid grid-cols-[minmax(0,1fr)_4.5rem] items-center gap-2 rounded-lg border px-3 py-2 sm:grid-cols-[9.5rem_5.5rem_minmax(0,1fr)_4.5rem] ${ROW[state]}`}>
                    <strong className="min-w-0 break-keep text-xs">{place.name}</strong>
                    <span className="hidden font-mono text-[10px] text-muted-foreground sm:block">필터 {bloomText}</span>
                    <span
                      className={`col-start-1 row-start-2 min-w-0 font-mono text-xs sm:col-start-auto sm:row-start-auto ${state === "wrong" ? "font-bold text-rose-700 dark:text-rose-300" : ""} ${state === "pick" ? "font-bold text-primary" : ""}`}
                    >
                      <span className={state === "hidden" ? "line-through" : ""}>{place.entry ? place.entry.text : "A 없음 (다른 키만)"}</span>
                      <span className="ml-2 font-mono text-[10px] font-normal text-muted-foreground sm:hidden">{place.sst && scene.bloom ? `필터 ${bloomText}` : ""}</span>
                    </span>
                    <span className={`row-span-2 text-right text-[10px] font-bold sm:row-span-1 ${state === "wrong" ? "text-rose-700 dark:text-rose-300" : state === "pick" ? "text-primary" : "text-muted-foreground"}`}>
                      {TAG[state]}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className={`mt-3 rounded-lg border px-3 py-2 text-center font-mono text-sm font-bold ${TONE[scene.tone]}`}>{scene.result}</p>
          </div>
        );
      }}
    />
  );
}
