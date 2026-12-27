import SceneShell from "./SceneShell";

/**
 * 본문 대응: #multi-gpu — handle의 소속, 실패하는 호출과 허용되는 호출, GPU0의 8을 GPU1이 쓰는 순서.
 * 판정은 본문에 적힌 CUDA Guide 13.0.2의 규칙만 옮겼습니다.
 */
type Chip = readonly [string, "plain" | "use" | "bad" | "ok"];
type Verdict = "실패" | "허용" | "";

const SCENES: readonly { label: string; summary: string; note: string; current: 0 | 1; call: string; verdict: Verdict; gpu0: readonly Chip[]; gpu1: readonly Chip[] }[] = [
  {
    label: "소속 정하기",
    summary: "현재 장치에 연결",
    current: 0,
    call: "cudaSetDevice(0)",
    verdict: "",
    gpu0: [["메모리", "use"], ["stream", "use"], ["event", "use"]],
    gpu1: [["메모리", "plain"], ["stream", "plain"], ["event", "plain"]],
    note: "현재 장치를 정하면 그 뒤에 만드는 메모리와 스트림, 이벤트가 해당 장치에 속한다. 각각 어느 장치에 속하는지 적어 둔다.",
  },
  {
    label: "kernel launch",
    summary: "GPU 1 선택과 GPU 0의 스트림",
    current: 1,
    call: "kernel<<<…, stream0>>>",
    verdict: "실패",
    gpu0: [["stream", "bad"]],
    gpu1: [["current", "use"], ["커널 제출", "bad"]],
    note: "커널을 실행하려면 현재 장치와 스트림의 장치가 같아야 한다. GPU 1을 선택하고 GPU 0의 스트림에 커널을 제출하면 실패한다.",
  },
  {
    label: "기록과 경과 시간",
    summary: "장치가 다르면 못 씀",
    current: 0,
    call: "cudaEventRecord · cudaEventElapsedTime",
    verdict: "실패",
    gpu0: [["event", "bad"]],
    gpu1: [["스트림이나 다른 이벤트", "bad"]],
    note: "cudaEventRecord는 이벤트와 스트림의 장치가 다르면 실패한다. cudaEventElapsedTime도 두 이벤트의 장치가 다르면 쓸 수 없다.",
  },
  {
    label: "다른 장치의 이벤트",
    summary: "기다리고 묻는 것은 가능",
    current: 1,
    call: "cudaStreamWaitEvent · cudaEventQuery · cudaEventSynchronize",
    verdict: "허용",
    gpu0: [["event", "ok"]],
    gpu1: [["current", "use"], ["스트림이 기다림", "ok"]],
    note: "cudaStreamWaitEvent는 다른 장치의 이벤트도 기다릴 수 있다. 이벤트의 장치가 현재 장치와 달라도 cudaEventQuery와 cudaEventSynchronize를 쓸 수 있다.",
  },
  {
    label: "8을 옮기는 순서",
    summary: "생성 → 기록 → 대기 → 복사 → 사용",
    current: 1,
    call: "GPU 0의 8을 GPU 1에서 사용",
    verdict: "",
    gpu0: [["1 · 8 생산", "use"], ["2 · record", "use"], ["원본 공간 유지", "plain"]],
    gpu1: [["3 · 복사 스트림 대기", "ok"], ["4 · 복사", "ok"], ["5 · consumer", "ok"]],
    note: "마지막으로 값을 읽거나 필요한 복사를 마칠 때까지 원본을 유지한다. GPU마다 기본 스트림이 따로 있어 서로 자동으로 기다리지는 않는다.",
  },
];

const CHIP = {
  plain: "border-border text-muted-foreground",
  use: "border-primary bg-primary/15 text-foreground",
  bad: "border-dashed border-red-600 text-red-700 dark:text-red-400",
  ok: "border-emerald-700 text-emerald-800 dark:border-emerald-500 dark:text-emerald-300",
} as const;

function Gpu({ name, current, chips }: { name: string; current: boolean; chips: readonly Chip[] }) {
  return (
    <div className={`min-w-0 rounded-lg border p-2 sm:p-3 ${current ? "border-primary" : "border-border"}`}>
      <p className="text-sm font-bold">{name}{current && <span className="ml-1 text-xs font-semibold text-primary">선택됨</span>}</p>
      <ul className="mt-2 space-y-1.5">
        {chips.map(([text, tone]) => <li key={text} className={`rounded border px-2 py-1 text-xs leading-5 ${CHIP[tone]}`}>{text}</li>)}
      </ul>
    </div>
  );
}

export default function MultiGpuHandleViz() {
  return (
    <SceneShell
      eyebrow="장치별 핸들"
      title="다른 장치에서도 쓸 수 있는 호출은 무엇일까?"
      description="선택 표시가 붙은 쪽이 현재 장치다. 점선은 다른 장치를 지정해서 실패하는 조합이고 초록 칸은 허용되는 조합이다."
      ariaLabel="두 GPU에 속한 스트림과 이벤트, 허용 여부가 다른 호출과 GPU 0의 값을 GPU 1로 옮기는 순서"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0">
            <p className="mb-3 flex flex-wrap items-baseline gap-x-2 rounded border border-border px-3 py-2 text-xs leading-5">
              <code className="min-w-0 break-words font-mono">{scene.call}</code>
              {scene.verdict && <strong className={scene.verdict === "실패" ? "text-red-700 dark:text-red-400" : "text-emerald-800 dark:text-emerald-300"}>{scene.verdict}</strong>}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <Gpu name="GPU0" current={scene.current === 0} chips={scene.gpu0} />
              <Gpu name="GPU1" current={scene.current === 1} chips={scene.gpu1} />
            </div>
          </div>
        );
      }}
    />
  );
}
