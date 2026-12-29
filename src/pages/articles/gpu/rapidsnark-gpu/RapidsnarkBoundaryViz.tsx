import { StableSceneStack } from "@/components/viz/StableSceneStack";
import StepViz, { type StepDef } from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "0.0.8판은 CPU로 증명을 만든다",
    tabLabel: "공식 구현",
    body: "공식 0.0.8판은 C++와 인텔 및 ARM용 어셈블리로 증명을 만든다. 이 판에는 CUDA 소스가 없다. GPU 연결 코드는 새로 구현할 제안이다.",
  },
  {
    label: "WTNS와 zkey가 같은 증명 작업에 속하는지 본다",
    tabLabel: "입력 승인",
    body: "이 예에서는 두 파일 모두 BN254 스칼라체를 쓰고 변수 수는 여덟이다. zkey에는 그로스16과 공개 값 두 개, 계산 지점 여덟 개가 적혀 있다. 제안한 조건에서는 승인한 요약값까지 맞아야 계산한다.",
  },
  {
    label: "CPU가 증명을 만드는 순서를 따라간다",
    tabLabel: "CPU 경로",
    body: "증인 값으로 A, B1, B2, C의 MSM을 계산한다. 계수와 증인 값의 곱을 모으고 FFT로 몫을 계산한다. H에 대한 MSM을 거쳐 증명을 조립한다.",
  },
  {
    label: "NTT와 MSM을 맡길 때 자료 표현과 순서를 맞춘다",
    tabLabel: "GPU 제안",
    body: "큰 NTT와 MSM을 GPU에 맡긴다고 하자. 유한체 표현과 NTT 순서, 점의 배치, 버퍼를 관리하는 장치와 완료 이벤트를 기록한다. CPU는 파일을 읽고 최종 증명을 조립한다.",
  },
  {
    label: "전송과 대기까지 넣어 두 경로의 시간을 비교한다",
    tabLabel: "경로 선택",
    body: "시간을 가정한 예다. CPU로 18ms 걸리는 일이 GPU에서는 입력 전송 3ms, 대기 4ms, 계산 5ms, 결과 전송 1ms와 동기화 1ms를 합쳐 14ms다. 대기가 10ms로 늘면 전체 20ms라 CPU가 더 빠르다.",
  },
  {
    label: "최종 검증과 실제 선택 경로를 따로 보고한다",
    tabLabel: "검증 결과",
    body: "GPU 90건과 CPU로 전환한 10건이 검증을 통과했고 실패는 없다고 하자. 증명 100건이 모두 승인됐어도 GPU에서 성공한 건수는 90건이다.",
  },
] as const satisfies readonly StepDef[];

function Arrow() {
  return (
    <>
      <span aria-hidden className="text-primary sm:hidden">↓</span>
      <span aria-hidden className="hidden text-primary sm:inline">→</span>
    </>
  );
}

function Scene({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-200">공식 0.0.8판</p>
          <strong className="mt-2 block text-lg">CPU 증명기</strong>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {["C++", "인텔과 ARM 어셈블리", "스레드 풀", "CPU FFT·MSM"].map((item) => <span key={item} className="rounded-full border border-current/25 px-2.5 py-1">{item}</span>)}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">소스에 .cu와 .cuh가 없다</p>
        </div>
        <div className="rounded-xl border-2 border-dashed border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30">
          <p className="text-xs font-bold text-violet-700 dark:text-violet-200">별도 구현 제안</p>
          <strong className="mt-2 block text-lg">GPU 연결 코드</strong>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {["NTT 실행", "MSM 실행", "버퍼 관리", "대조와 CPU 전환"].map((item) => <span key={item} className="rounded-full border border-current/25 px-2.5 py-1">{item}</span>)}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">새 구현과 검증이 필요하다</p>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="w-full max-w-2xl space-y-3">
        <p className="text-center text-xs font-semibold text-primary">예시 요청 42번</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-sky-300 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-950/30">
            <strong className="block">circuit.zkey</strong>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs"><dt>증명 방식</dt><dd className="font-bold">Groth16</dd><dt>유한체</dt><dd className="font-bold">BN254 Fr</dd><dt>변수 수</dt><dd className="font-bold">8</dd><dt>공개 수</dt><dd className="font-bold">2</dd><dt>지점 수</dt><dd className="font-bold">8</dd><dt>요약값</dt><dd className="font-bold">z-7a…</dd></dl>
          </div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
            <strong className="block">witness.wtns</strong>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs"><dt>유한체</dt><dd className="font-bold">BN254 Fr</dd><dt>변수 수</dt><dd className="font-bold">8</dd><dt>요약값</dt><dd className="font-bold">w-3c…</dd></dl>
          </div>
        </div>
        <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3 text-center text-sm font-black text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200">유한체와 개수, 증명 방식과 계산 지점, 요약값 확인 후 승인</div>
      </div>
    );
  }

  if (step === 2) {
    const stages = [
      ["1", "MSM A·B1·B2·C", "증인 값 × 점"],
      ["2", "계수 누적", "계수 기록 → a,b,c"],
      ["3", "FFT로 몫 계산", "역변환 → 이동 → 변환"],
      ["4", "MSM H", "몫 × H의 점"],
      ["5", "증명 조립", "A∈G1 · B∈G2 · C∈G1"],
    ] as const;
    return (
      <div className="flex w-full max-w-3xl flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {stages.map(([number, title, detail], index) => (
          <div key={number} className="contents">
            <div className="min-w-0 flex-1 rounded-xl border border-border bg-muted/15 p-3 text-center">
              <span className="text-[10px] font-bold text-primary">{number}</span>
              <strong className="mt-1 block text-xs sm:text-sm">{title}</strong>
              <span className="mt-1 block break-words text-[10px] leading-4 text-muted-foreground">{detail}</span>
            </div>
            {index < stages.length - 1 ? <Arrow /> : null}
          </div>
        ))}
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="w-full max-w-2xl space-y-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-center dark:border-emerald-800 dark:bg-emerald-950/30">
            <p className="text-xs font-bold">CPU에서 계속 처리</p>
            <p className="mt-2 text-sm">파일 해석과 승인<br />계수 누적과 증명 조립</p>
          </div>
          <Arrow />
          <div className="rounded-xl border-2 border-dashed border-violet-300 bg-violet-50 p-4 text-center dark:border-violet-800 dark:bg-violet-950/30">
            <p className="text-xs font-bold">GPU에 맡길 후보</p>
            <p className="mt-2 text-sm">대규모 NTT와 MSM</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2 text-xs">
          {["유한체 표현", "NTT 순서", "점의 배치", "소유 장치", "스트림과 이벤트", "CPU 전환 사유"].map((item) => <span key={item} className="rounded-full border border-border bg-muted/20 px-3 py-1.5 font-semibold">{item}</span>)}
        </div>
        <p className="text-center text-xs text-muted-foreground">두 경로에서 자료와 완료 조건을 먼저 맞춘다.</p>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        <p className="text-center text-xs font-semibold text-primary sm:col-span-2">가정한 시간(ms)</p>
        <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-200">대기 4ms</p>
          <p className="mt-3 text-sm font-semibold">GPU = 3 + 4 + 5 + 1 + 1</p>
          <strong className="mt-1 block text-2xl">14ms</strong>
          <p className="mt-2 text-xs text-muted-foreground">CPU 18ms − GPU 14ms = 4ms 절약</p>
          <p className="mt-3 rounded-lg border border-emerald-400 p-2 text-center text-sm font-black">GPU 선택</p>
        </div>
        <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-200">대기 10ms</p>
          <p className="mt-3 text-sm font-semibold">GPU = 3 + 10 + 5 + 1 + 1</p>
          <strong className="mt-1 block text-2xl">20ms</strong>
          <p className="mt-2 text-xs text-muted-foreground">CPU 18ms − GPU 20ms = −2ms</p>
          <p className="mt-3 rounded-lg border border-amber-400 p-2 text-center text-sm font-black">CPU 유지</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[["GPU", "90"], ["CPU 전환", "10"], ["실패", "0"]].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-muted/15 p-3">
            <strong className="block text-xl">{value}</strong>
            <span className="text-[10px] text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-4 text-center dark:border-emerald-800 dark:bg-emerald-950/30">
        <p className="text-xs text-muted-foreground">별도 검증기의 승인</p>
        <strong className="text-xl">100건 중 100건</strong>
      </div>
      <div className="grid gap-2 text-xs sm:grid-cols-2">
        <p className="rounded-lg border border-emerald-300 p-3"><strong>서비스 성공</strong><span className="mt-1 block text-muted-foreground">100건 검증 완료</span></p>
        <p className="rounded-lg border border-rose-300 p-3"><strong>GPU에서 처리한 건수</strong><span className="mt-1 block text-muted-foreground">100건 중 90건</span></p>
      </div>
    </div>
  );
}

export function RapidsnarkBoundaryViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <StableSceneStack
          active={step}
          className="w-full [&>div]:flex [&>div]:items-center [&>div]:justify-center"
          scenes={STEPS.map((item, index) => <Scene key={item.label} step={index} />)}
        />
      )}
    </StepViz>
  );
}
