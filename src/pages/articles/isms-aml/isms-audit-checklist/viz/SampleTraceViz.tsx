import SceneShell from "./SceneShell";

/** #scope-population-sample · 배포 200건 가운데 표본 20건을 추적한다. 표본의 위치와 유형별 건수는 예시다. */
type Kind = "random" | "risk" | "exception";

const TOTAL = 200;
const SAMPLE: Readonly<Partial<Record<number, Kind>>> = {
  3: "random", 17: "risk", 26: "random", 41: "random", 48: "exception", 59: "random", 66: "risk",
  83: "random", 95: "random", 102: "exception", 117: "random", 124: "risk", 138: "random",
  146: "random", 157: "exception", 163: "random", 171: "risk", 182: "random", 190: "random", 197: "risk",
};
const TRACED = 66;
const TRACED_KIND: Kind = "risk";
const SAMPLE_COUNT = Object.keys(SAMPLE).length;

const CHAIN = ["요청", "승인", "적용", "기록", "결과"] as const;

const SCENES = [
  {
    label: "모집단 재현",
    summary: "배포 200건 (가정)",
    note: "7월 한 달 동안 배포한 200건을 모집단으로 삼았다. 조회 조건과 추출 시각, 원본의 요약값과 누락될 수 있는 조건을 기록해 다른 사람도 같은 200건을 찾을 수 있게 한다.",
  },
  {
    label: "목적별 표본",
    summary: "무작위 12건, 위험 5건, 예외 3건",
    note: "무작위로 뽑은 12건과 위험이 큰 5건, 예외 절차를 거친 3건을 합해 20건을 골랐다. 이 그림에서 정한 예시다.",
  },
  {
    label: "표본 하나를 끝까지",
    summary: "배포 번호로 기록 다섯 개 대조",
    note: "위험이 큰 배포 한 건을 골랐다. 요청서와 승인 내역, 실제 설정, 실행 로그와 업무 결과에서 같은 배포 번호 DEP-0731-07을 찾는다. 번호는 예시다.",
  },
  {
    label: "20건 정상이어도",
    summary: "180건은 직접 보지 않음",
    note: "20건을 모두 확인해도 200 − 20 = 180건이 남는다. 표본에서 놓칠 수 있는 문제를 적어 두고, 결함이 나오면 어떤 조건으로 조사 범위를 넓힐지 정한다.",
  },
] as const;

const KIND_LABEL: Record<Kind, string> = { random: "무작위", risk: "위험 기반", exception: "예외 건" };
const KIND_MARK: Record<Kind, string> = { random: "R", risk: "H", exception: "E" };

export default function SampleTraceViz() {
  return (
    <SceneShell
      eyebrow="모집단 → 표본 → 추적"
      title="표본 20건은 200건 중 무엇을 보여 주고 무엇을 못 보여 주나"
      description="칸 하나는 7월에 처리한 배포 한 건이다. R은 무작위로 뽑은 건, H는 위험이 큰 건, E는 예외 처리를 거친 건을 뜻한다. 배포 건수와 표본 위치는 예시다."
      ariaLabel="배포 200건 모집단에서 표본 20건을 고르고 한 건을 다섯 단계로 추적한 뒤 나머지 180건이 미확인으로 남는 과정"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className="mx-auto grid max-w-lg grid-cols-[repeat(20,minmax(0,1fr))] gap-[2px]" aria-hidden>
            {Array.from({ length: TOTAL }, (_, index) => {
              const kind = SAMPLE[index];
              const picked = active >= 1 && kind !== undefined;
              const traced = active === 2 && index === TRACED;
              const unseen = active === 3 && kind === undefined;
              const base = picked
                ? traced
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary bg-primary/15 text-primary"
                : unseen
                  ? "border-dashed border-muted-foreground/40 bg-transparent"
                  : "border-border bg-muted/50";
              return (
                <div
                  key={index}
                  className={`flex aspect-square min-w-0 items-center justify-center rounded-[2px] border text-[8px] font-bold leading-none sm:text-[10px] ${base}`}
                >
                  {picked && kind ? KIND_MARK[kind] : ""}
                </div>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] leading-4 sm:text-xs">
            <div className="rounded-md border border-border px-2 py-1.5">
              <p className="text-muted-foreground">모집단</p>
              <p className="font-mono font-bold">{TOTAL}건</p>
            </div>
            <div className={`rounded-md border px-2 py-1.5 ${active >= 1 ? "border-primary/60" : "border-border"}`}>
              <p className="text-muted-foreground">표본</p>
              <p className="font-mono font-bold">{active >= 1 ? `${SAMPLE_COUNT}건` : "−"}</p>
            </div>
            <div className={`rounded-md border px-2 py-1.5 ${active === 3 ? "border-dashed border-amber-600" : "border-border"}`}>
              <p className="text-muted-foreground">미확인</p>
              <p className={`font-mono font-bold ${active === 3 ? "text-amber-700 dark:text-amber-400" : ""}`}>{active === 3 ? `${TOTAL - SAMPLE_COUNT}건` : "−"}</p>
            </div>
          </div>

          <div className="mt-3 min-h-[5.5rem] rounded-lg border border-border px-3 py-2">
            <p className="text-[11px] font-semibold text-muted-foreground sm:text-xs">
              {active === 2 ? `표본 하나 · ${KIND_LABEL[TRACED_KIND]} · ID DEP-0731-07 (가정)` : active === 1 ? "R 무작위 · H 위험 기반 · E 예외 건" : "배포 기록 대조"}
            </p>
            <div className="mt-2 grid grid-cols-5 gap-1">
              {CHAIN.map((step) => (
                <div
                  key={step}
                  className={`min-w-0 rounded-md border px-1 py-1.5 text-center text-[10px] leading-4 sm:text-xs ${
                    active === 2 ? "border-primary bg-primary/[0.06] font-semibold" : "border-dashed border-border/60 text-muted-foreground/60"
                  }`}
                >
                  <span className="block break-all">{step}</span>
                  <span className="block font-mono text-[9px] sm:text-[10px]">{active === 2 ? "ID 일치" : "·"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    />
  );
}
