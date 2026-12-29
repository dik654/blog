import SceneShell from "./SceneShell";

/**
 * 본문 대응: #batch-aggregation — AggCircuit은 EXE와 VM 식별값, 인접 청크의 연결, 공개한 32바이트와 요약값의 일치를 차례로 본다.
 * chunk 3개, chain X/Y, S₀…S₃, Q₀…Q₃ 기호는 설명용 가정이다.
 */
type Chunk = {
  name: string;
  commit: string;
  pi: string;
  chain: string;
  state: [string, string];
  queue: [string, string];
};

type Status = "ok" | "fail" | "skip";

const C1: Chunk = { name: "P₁ · I₁", commit: "청크 프로그램", pi: "H(I₁) = 공개값", chain: "X", state: ["S₀", "S₁"], queue: ["Q₀", "Q₁"] };
const C2: Chunk = { name: "P₂ · I₂", commit: "청크 프로그램", pi: "H(I₂) = 공개값", chain: "X", state: ["S₁", "S₂"], queue: ["Q₁", "Q₂"] };
const C3: Chunk = { name: "P₃ · I₃", commit: "청크 프로그램", pi: "H(I₃) = 공개값", chain: "X", state: ["S₂", "S₃"], queue: ["Q₂", "Q₃"] };

const CHECKS = ["① 하위 EXE와 VM 확인", "② 체인·상태·대기열 연결", "③ 공개한 32바이트 = H(ChunkInfo)"] as const;

const SCENES = [
  {
    label: "정상 배치",
    summary: "세 검사 통과 후 블롭과 헤더 확인",
    chunks: [C1, C2, C3],
    bad: "" as string,
    status: ["ok", "ok", "ok"] as Status[],
    note: "DA 블롭과 배치 헤더의 관계까지 검사해야 직전 배치에서 이번 배치까지 무엇을 확인했는지 알 수 있다.",
  },
  {
    label: "다른 프로그램의 증명",
    summary: "①에서 거절",
    chunks: [C1, { ...C2, commit: "다른 프로그램" }, C3],
    bad: "commit",
    status: ["fail", "skip", "skip"] as Status[],
    note: "P₂가 유효한 STARK 증명이어도 지정한 청크 EXE나 VM 식별값이 다르면 공개값이 같아도 거절한다.",
  },
  {
    label: "공개값 불일치",
    summary: "③에서 거절",
    chunks: [C1, { ...C2, pi: "H(I₂) ≠ 공개값" }, C3],
    bad: "pi",
    status: ["ok", "ok", "fail"] as Status[],
    note: "실행 자료의 ChunkInfo I₂를 요약한 값이 P₂가 공개한 32바이트와 다르면 I₂에 적힌 실행을 확인할 수 없다.",
  },
  {
    label: "다른 체인의 청크",
    summary: "② 체인 X ≠ Y",
    chunks: [C1, { ...C2, chain: "Y" }, C3],
    bad: "chain",
    status: ["ok", "fail", "skip"] as Status[],
    note: "P₂가 체인 Y에서 유효한 청크 증명이어도 체인 X의 다른 청크들 사이에 넣을 수 없다.",
  },
  {
    label: "상태 루트 불일치",
    summary: "② S₁ ≠ S₁′",
    chunks: [C1, { ...C2, state: ["S₁′", "S₂"] as [string, string] }, C3],
    bad: "state",
    status: ["ok", "fail", "skip"] as Status[],
    note: "I₁은 S₁에서 끝나고 I₂는 S₁′에서 시작한다. 두 증명이 각각 유효해도 두 기록이 이어지지 않는다.",
  },
  {
    label: "대기열 불일치",
    summary: "② Q₁ ≠ Q₁′",
    chunks: [C1, { ...C2, queue: ["Q₁′", "Q₂"] as [string, string] }, C3],
    bad: "queue",
    status: ["ok", "fail", "skip"] as Status[],
    note: "상태가 맞아도 L1 메시지 대기열이 이어지지 않으면 L1 메시지를 빠뜨리거나 두 번 처리했는지 알 수 없어 거절한다.",
  },
] as const;

const RED = "font-bold text-red-700 dark:text-red-400";

function ChunkCard({ chunk, bad }: { chunk: Chunk; bad: string }) {
  const changed = bad !== "" && chunk.name.startsWith("P₂");
  const mark = (key: string) => (changed && bad === key ? RED : "");
  return (
    <div className={`grid min-w-0 grid-cols-2 gap-x-2 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] leading-5 sm:grid-cols-1 sm:py-2 sm:text-xs ${changed ? "border-red-600 bg-red-500/10" : "border-border bg-background"}`}>
      <p className="col-span-2 font-sans font-bold sm:col-span-1">{chunk.name}</p>
      <p className={`col-span-2 sm:col-span-1 ${mark("commit")}`} >식별값 {chunk.commit}</p>
      <p className={`col-span-2 sm:col-span-1 ${mark("pi")}`}>{chunk.pi}</p>
      <p className={mark("chain")} >체인 {chunk.chain}</p>
      <p className={mark("state")}>S {chunk.state[0]}→{chunk.state[1]}</p>
      <p className={mark("queue")}>Q {chunk.queue[0]}→{chunk.queue[1]}</p>
    </div>
  );
}

const STATUS_TEXT: Record<Status, string> = { ok: "통과", fail: "거절", skip: "앞에서 멈춤" };
const STATUS_CLASS: Record<Status, string> = {
  ok: "border-emerald-600 text-emerald-700 dark:text-emerald-400",
  fail: "border-red-600 text-red-700 dark:text-red-400",
  skip: "border-dashed border-border text-muted-foreground",
};

export default function BatchChecksViz() {
  return (
    <SceneShell
      eyebrow="배치로 모을 때 하는 세 검사"
      title="청크 증명 셋을 한 배치로 모을 수 있을까?"
      description="카드 하나에 청크 증명 Pᵢ와 해당 청크 정보 Iᵢ를 담았다. 식별값은 프로그램과 VM을, S와 Q는 실행 전후 상태 루트와 L1 메시지 대기열의 해시를 가리킨다. 아래 세 줄은 AggCircuit의 검사 순서다."
      note="청크 3개, 체인 X와 Y, S₀…S₃과 Q₀…Q₃은 설명을 위한 가정이다. 사례마다 P₂ 하나만 바꿨다. 앞에서 거절하면 남은 검사는 건너뛴다."
      ariaLabel="정상 배치와 프로그램, 공개값, 체인, 상태, 메시지 대기열이 각각 다른 여섯 경우의 검사 결과"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {scene.chunks.map((chunk) => (
                <ChunkCard key={chunk.name} chunk={chunk} bad={scene.bad} />
              ))}
            </div>
            <div className="space-y-1.5">
              {CHECKS.map((check, index) => {
                const status = scene.status[index];
                return (
                  <div key={check} className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-2 text-xs sm:text-sm">
                    <span className="min-w-0 break-keep">{check}</span>
                    <span className={`rounded-md border px-2 py-1 text-center text-xs font-bold ${STATUS_CLASS[status]}`}>{STATUS_TEXT[status]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
