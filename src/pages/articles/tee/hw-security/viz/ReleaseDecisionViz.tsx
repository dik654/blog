import HwSceneShell from "./HwSceneShell";

/**
 * 본문 대응: #memory-boot-attestation — image·TCB 기준값 버전을 고정하고 최신 attestation을 검증해
 * 통과했을 때만 session key를 channel에 묶어 지급한다. Debug·patch 최소선 미달·기준 manifest 부재는
 * 지급하지 않는다. Host 정지는 secret 미지급 성공과 가용성 실패를 별도 상태로 기록한다.
 * 조건 값은 #threat-properties의 A=C∧I∧F∧P와 그 term·assumption 정의를 따른다.
 */
type Lamp = 1 | 0 | "?" | null;

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  lamps: readonly [Lamp, Lamp, Lamp, Lamp];
  key: string;
  extra: string;
}[] = [
  {
    label: "네 조건이 모두 맞을 때",
    summary: "1∧1∧1∧1 = 1 → 지급",
    note: "실행 이미지와 신뢰 기반(TCB)의 기준값 버전을 고정하고 최신 원격 증명을 검사한다. 네 조건이 모두 1이면 해당 통신 채널에 묶어 세션 키를 준다.",
    lamps: [1, 1, 1, 1],
    key: "지급 · 채널에 묶음",
    extra: "—",
  },
  {
    label: "예전 증거를 제출했을 때",
    summary: "F = 0 → A = 0",
    note: "F는 증거가 이번 요청의 일회용 값이나 허용 기간에 연결됐는지 나타낸다. C=1이어도 F=0이면 예전 증거를 재사용했을 수 있어 A=0이다.",
    lamps: [1, 1, 0, 1],
    key: "지급 안 함",
    extra: "—",
  },
  {
    label: "디버그 사용 또는 패치 미달",
    summary: "P = 0 → A = 0",
    note: "디버그 설정과 최소 패치 버전은 업무 규칙 P에 속한다. 디버그가 켜졌거나 패치 수준이 낮으면 나머지 조건이 맞아도 키를 주지 않는다.",
    lamps: [1, 1, 1, 0],
    key: "지급 안 함",
    extra: "—",
  },
  {
    label: "기준 명세가 없을 때",
    summary: "I를 1로 볼 수 없어 A = 0",
    note: "무결성 I를 판정하려면 실행 이미지와 TCB, 설정을 허용한 기준값과 비교한다. 기준 명세가 없으면 판정할 수 없다. 확인하지 못한 조건은 통과로 보지 않는다.",
    lamps: [1, "?", 1, 1],
    key: "지급 안 함",
    extra: "—",
  },
  {
    label: "호스트가 멈췄을 때",
    summary: "비밀은 지켰지만 서비스 중단",
    note: "키는 나가지 않았고 서비스는 중단됐다. 키 지급 판정 A로 가용성을 보장할 수 없으므로 두 결과를 따로 기록한다.",
    lamps: [null, null, null, null],
    key: "키를 주지 않음",
    extra: "서비스 중단",
  },
];

const NAMES = [
  { symbol: "C", name: "기밀성" },
  { symbol: "I", name: "무결성" },
  { symbol: "F", name: "최신성" },
  { symbol: "P", name: "업무 규칙" },
] as const;

function lampClass(value: Lamp) {
  if (value === 1) return "border-green-600 text-green-700 dark:text-green-400";
  if (value === 0) return "border-red-600 bg-red-600/10 text-red-700 dark:text-red-400";
  if (value === "?") return "border-dashed border-amber-600 bg-amber-500/10 text-amber-700 dark:text-amber-400";
  return "border-dashed border-border/60 text-muted-foreground/60";
}

export default function ReleaseDecisionViz() {
  return (
    <HwSceneShell
      eyebrow="급여 파일의 키"
      title="네 조건 중 하나라도 빠지면 자동 지급을 멈춘다"
      description="이 사례에서 키를 줄지 A = C ∧ I ∧ F ∧ P로 정한다. A가 1이면 자동 지급하고 0이면 거절하거나 검토한다. 조건 하나가 어긋나는 예에서는 나머지 조건을 모두 통과했다고 가정한다."
      ariaLabel="네 조건의 논리곱으로 급여 파일의 키를 줄지 정하고 호스트 정지는 따로 기록하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const paused = scene.lamps[0] === null;
        const released = scene.lamps.every((value) => value === 1);
        return (
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-1 sm:gap-2">
              <div className="grid min-w-0 flex-[4] grid-cols-4 gap-1 sm:gap-2">
                {NAMES.map((item, index) => {
                  const value = scene.lamps[index];
                  return (
                    <div key={item.symbol} className={`rounded-lg border px-1 py-2 text-center ${lampClass(value)}`}>
                      <strong className="block font-mono text-sm">{item.symbol}</strong>
                      <span className="block font-mono text-base font-bold">{value === null ? "—" : value}</span>
                      <span className="block break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px]">{item.name}</span>
                    </div>
                  );
                })}
              </div>
              <span className="shrink-0 font-mono text-sm font-bold text-muted-foreground">∧ →</span>
              <div
                className={`min-w-0 flex-[1.3] rounded-lg border px-1 py-2 text-center ${
                  paused
                    ? "border-dashed border-border/60 text-muted-foreground/70"
                    : released
                      ? "border-blue-600 text-blue-700 dark:text-blue-400"
                      : "border-red-600 text-red-700 dark:text-red-400"
                }`}
              >
                <strong className="block font-mono text-sm">A</strong>
                <span className="block font-mono text-base font-bold">{paused ? "—" : released ? 1 : 0}</span>
                <span className="block break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px]">자동 지급</span>
              </div>
            </div>
            <p className="mt-2 min-h-10 text-[11px] leading-5 text-muted-foreground">
              {paused ? "가용성은 A = C ∧ I ∧ F ∧ P와 따로 본다." : "‘?’는 확인할 수 없어 1로 세지 않는다."}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-border px-3 py-2">
                <span className="block text-[11px] font-bold text-muted-foreground">급여 키</span>
                <strong className={`mt-1 block break-keep text-xs leading-5 sm:text-sm ${released ? "text-blue-700 dark:text-blue-400" : "text-foreground"}`}>{scene.key}</strong>
              </div>
              <div className={`rounded-lg border px-3 py-2 ${paused ? "border-amber-600" : "border-border"}`}>
                <span className="block text-[11px] font-bold text-muted-foreground">별도 상태 (가용성)</span>
                <strong className={`mt-1 block break-keep text-xs leading-5 sm:text-sm ${paused ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground/70"}`}>{scene.extra}</strong>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
