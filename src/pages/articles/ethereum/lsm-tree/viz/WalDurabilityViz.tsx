import LsmSceneShell from "./LsmSceneShell";

/**
 * 본문 대응: #write-path — "WAL에 썼다"와 "전원 손실 뒤에도 남는다"의 차이.
 * 칸 셋 = 프로세스 메모리 · 운영체제 버퍼 · persistent storage. 장애가 지우는 칸을 표시합니다.
 * non-sync: 프로세스 종료는 복구 가능, 전원 손실은 최근 변경 손실 가능.
 * sync=true: 반환 전 persistent storage까지 밀어내도록 요청. WAL 끔: flush 전 프로세스 종료에도 손실 가능.
 */
type Layer = 0 | 1 | 2;

const LAYERS = [
  { name: "프로세스 메모리", hint: "프로그램이 종료되면 사라짐" },
  { name: "운영체제 버퍼", hint: "장비 전원이 꺼지면 사라짐" },
  { name: "저장 장치", hint: "전원 손실 뒤에도 남는 저장 장치" },
] as const;

const SCENES = [
  {
    label: "동기화 전 성공 응답",
    summary: "WAL은 운영체제 버퍼에 있음",
    memtable: true,
    wal: 1 as Layer | null,
    wiped: [] as readonly Layer[],
    verdict: "아직 장애 없음",
    tone: "neutral",
    note: "동기화를 기다리지 않으면 WAL을 운영체제 버퍼에 넘긴 뒤 성공을 알릴 수 있다. Put(A, 7)@41은 메모리 표에 있고 복구 기록은 운영체제 버퍼에 있다. 아직 저장 장치에 기록됐다고 볼 근거는 없다.",
  },
  {
    label: "프로세스만 종료",
    summary: "운영체제 버퍼에서 WAL 복구",
    memtable: true,
    wal: 1 as Layer | null,
    wiped: [0] as readonly Layer[],
    verdict: "복구할 수 있음",
    tone: "good",
    note: "프로그램만 종료되면 메모리 표는 사라져도 운영체제 버퍼에 WAL이 남는다. 재시작할 때 WAL을 읽어 A@41을 되살릴 수 있다.",
  },
  {
    label: "장비 전원 손실",
    summary: "최근 변경 손실 가능",
    memtable: true,
    wal: 1 as Layer | null,
    wiped: [0, 1] as readonly Layer[],
    verdict: "최근 변경이 사라질 수 있음",
    tone: "bad",
    note: "전원이 꺼지면 운영체제 버퍼도 사라진다. 성공 응답을 받았어도 저장 장치에 닿지 않은 최근 변경은 복구할 근거가 사라질 수 있다.",
  },
  {
    label: "sync=true",
    summary: "반환 전 저장 장치까지 요청",
    memtable: true,
    wal: 2 as Layer | null,
    wiped: [0, 1] as readonly Layer[],
    verdict: "저장 장치의 WAL로 재생",
    tone: "good",
    note: "sync=true는 응답하기 전에 저장 장치까지 WAL을 동기화하도록 요청한다. 이때 저장한 기록은 전원이 나간 뒤에도 다시 읽어 복구할 수 있다.",
  },
  {
    label: "WAL을 끈 쓰기",
    summary: "메모리 표에만 존재",
    memtable: true,
    wal: null as Layer | null,
    wiped: [0] as readonly Layer[],
    verdict: "파일로 옮기기 전이면 손실 가능",
    tone: "bad",
    note: "WAL을 끄면 다시 적용할 기록이 없다. 메모리 표를 정렬 파일로 옮기기 전에는 프로그램만 종료돼도 A@41을 잃을 수 있다.",
  },
] as const;

const TONE = {
  neutral: "border-border text-muted-foreground",
  good: "border-emerald-600 text-emerald-700 dark:text-emerald-300",
  bad: "border-rose-600 text-rose-700 dark:text-rose-300",
} as const;

function Chip({ text, lost }: { text: string; lost: boolean }) {
  return (
    <span
      className={`block break-keep rounded-md border px-2 py-1.5 text-center font-mono text-[11px] leading-4 ${
        lost ? "border-dashed border-rose-600 text-rose-700 line-through dark:text-rose-300" : "border-primary/60 bg-background text-foreground"
      }`}
    >
      {text}
    </span>
  );
}

export default function WalDurabilityViz() {
  return (
    <LsmSceneShell
      eyebrow="쓰기 경계 · 장애가 지우는 층"
      title="성공을 알린 순간 WAL은 어디에 있을까?"
      description="세 칸은 기록이 남을 수 있는 위치다. 장애로 사라지는 칸을 점선으로 표시한다. 다섯 장면에서 같은 Put(A, 7)@41을 두고 조건을 바꿔 본다."
      ariaLabel="동기화 여부와 WAL 설정에 따라 프로그램이 종료되거나 전원이 나갈 때 어떤 기록이 남는지 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const wiped = new Set<Layer>(scene.wiped);
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-3 gap-2">
              {LAYERS.map((layer, index) => {
                const layerIndex = index as Layer;
                const gone = wiped.has(layerIndex);
                const items = [
                  ...(layerIndex === 0 && scene.memtable ? ["메모리 표 A@41"] : []),
                  ...(scene.wal === layerIndex ? ["WAL A@41"] : []),
                ];
                return (
                  <div
                    key={layer.name}
                    className={`flex min-h-[9.5rem] min-w-0 flex-col rounded-lg border p-2 ${gone ? "border-dashed border-rose-600/70" : "border-border bg-background"}`}
                  >
                    <strong className="break-keep text-[11px] leading-4 sm:text-xs">{layer.name}</strong>
                    <span className="mt-1 break-keep text-[10px] leading-4 text-muted-foreground">{layer.hint}</span>
                    <div className="mt-auto space-y-1.5 pt-2">
                      {items.map((item) => (
                        <Chip key={item} text={item} lost={gone} />
                      ))}
                      {gone ? <span className="block text-center text-[10px] font-bold text-rose-700 dark:text-rose-300">이 층 사라짐</span> : null}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className={`mt-3 rounded-lg border px-3 py-2 text-center text-sm font-bold ${TONE[scene.tone]}`}>{scene.verdict}</p>
          </div>
        );
      }}
    />
  );
}
