import SceneShell from "./SceneShell";

/**
 * 본문 대응: #runtime-dispatch — 세 경로 대조와 release 판정.
 * 어느 backend가 실패하는지는 장면을 보이려는 가정입니다.
 */
type Out = "ok" | "fail" | "cut";

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  outs: readonly [Out, Out, Out];
  verdict: string;
  bad: boolean;
  sizes: boolean;
}[] = [
  { label: "세 값이 같다", summary: "비교 통과", note: "세 경로에 같은 유한체 원소와 점을 넣고 출력은 하나의 표준 표현으로 바꿔 비교한다.", outs: ["ok", "ok", "ok"], verdict: "세 출력이 모두 같다", bad: false, sizes: false },
  { label: "두 GPU 경로 중 CUDA만 성공", summary: "배포 보류", note: "CPU와 CUDA에서는 결과가 나오고 OpenCL에서 실패했다고 하자. 같은 입력이라면 이 구현을 배포할 수 없다.", outs: ["ok", "ok", "fail"], verdict: "OpenCL 실패로 배포를 보류한다", bad: true, sizes: false },
  { label: "값 일부를 잘라 낸 경우", summary: "배포 보류", note: "CUDA에서 오류를 알리지 않고 값의 일부를 잘라 냈다고 하자. 표준 표현으로 비교하면 결과의 차이가 드러난다.", outs: ["ok", "cut", "ok"], verdict: "값이 달라 배포를 보류한다", bad: true, sizes: false },
  { label: "블록과 작업 그룹의 크기를 바꾸면", summary: "같은 값과 같은 실패 조건", note: "크기 설정을 바꿔도 같은 값이 나와야 한다. 실패할 경우에는 실패 종류도 같아야 한다.", outs: ["ok", "ok", "ok"], verdict: "크기를 바꾼 뒤 결과도 비교한다", bad: false, sizes: true },
];

const ROWS = ["CPU", "CUDA", "OpenCL"] as const;
const OUT_TEXT: Record<Out, string> = { ok: "값 A", fail: "실패", cut: "A를 자른 값" };

export default function ParityCheckViz() {
  return (
    <SceneShell
      eyebrow="실행 결과 대조"
      title="세 경로의 출력 형식을 맞추고 나란히 비교한다"
      description="값 A는 한 입력의 출력을 가리킨다. 장면마다 어느 경로에서 성공하고 실패하는지는 판정 규칙을 보여 주기 위해 가정한 예다."
      ariaLabel="CPU와 CUDA, OpenCL의 출력 비교와 배포 여부 판정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="rounded-lg border border-border bg-background px-3 py-2 text-center text-sm font-semibold">같은 유한체 원소와 점</div>
            <div className="space-y-2">
              {ROWS.map((row, index) => {
                const out = scene.outs[index];
                return (
                  <div key={row} className="grid grid-cols-[3.75rem_minmax(0,1fr)_1rem_minmax(0,1.2fr)] items-center gap-2 text-xs sm:text-sm">
                    <span className="font-semibold">{row}</span>
                    <span className={`rounded border px-1 py-1.5 text-center leading-5 ${index > 0 && scene.sizes ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>
                      {index === 0 ? "기준 실행" : scene.sizes ? (index === 1 ? "블록 변경" : "작업 그룹 변경") : "커널 실행"}
                    </span>
                    <span aria-hidden="true" className="text-center text-muted-foreground">→</span>
                    <span className={`rounded border px-1 py-1.5 text-center font-mono font-semibold leading-5 ${out === "ok" ? "border-border bg-background" : "border-dashed border-red-600 text-red-700 dark:text-red-400"}`}>{OUT_TEXT[out]}</span>
                  </div>
                );
              })}
            </div>
            <div className={`rounded-lg border px-3 py-2 text-center text-sm font-bold ${scene.bad ? "border-dashed border-red-600 text-red-700 dark:text-red-400" : "border-primary text-primary"}`}>{scene.verdict}</div>
          </div>
        );
      }}
    />
  );
}
