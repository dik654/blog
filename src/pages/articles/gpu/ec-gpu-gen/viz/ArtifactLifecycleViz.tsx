import SceneShell from "./SceneShell";

/**
 * 본문 대응: #artifact-lifecycle — CUDA는 build 때 fatbin, OpenCL은 runtime compile.
 * Rust binary 기록으로 재현 못 하는 것: OpenCL driver가 만든 binary, 선택된 device.
 * 기록 항목은 빌드 기록·실행 기록 두 문단 그대로.
 */
const SCENES = [
  { label: "CUDA 경로", summary: "빌드 때 컴파일", note: "빌드할 때 nvcc가 fatbin을 만든다. 실행할 때 program! 매크로가 이 파일로 장치별 프로그램을 만든다." },
  { label: "OpenCL 경로", summary: "실행 때 컴파일", note: "빌드할 때는 소스를 만든다. 실행할 때 선택한 장치의 드라이버가 컴파일해야 실행 코드가 생긴다." },
  { label: "러스트 실행 파일만 남기면", summary: "두 항목 누락", note: "점선으로 표시한 장치와 실행 코드는 프로그램을 실행할 때 결정된다. 빌드가 끝난 러스트 실행 파일만 남기면 두 항목을 재현할 수 없다." },
  { label: "빌드와 실행 기록을 나눈다", summary: "빌드 기록 · 실행 기록", note: "시점별로 두 기록을 남긴다. 빌드에 실패하면 빈 소스나 오래된 캐시를 쓰지 않는다. 실패를 알리거나 승인된 CPU 경로로 전환한다." },
] as const;

const BUILD_LOG = ["유한체와 곡선", "ec-gpu 커밋", "Cargo 기능", "소스 요약값", "컴파일 명령과 오류", "생성 파일 요약값"];
const RUNTIME_LOG = ["실행 환경", "장치 번호와 이름", "드라이버", "장치 코드 요약값", "파일 식별자", "커널 함수명", "대체 실행 이유"];

function Step({ text, on, missing = false }: { text: string; on: boolean; missing?: boolean }) {
  return (
    <li className={`rounded border px-1.5 py-0.5 text-xs leading-5 sm:text-sm ${missing ? "border-dashed border-red-600 font-semibold text-red-700 dark:text-red-400" : on ? "border-primary bg-background font-semibold" : "border-border/50 text-muted-foreground/70"}`}>
      {text}
    </li>
  );
}

function Lane({ title, on, build, runtime }: { title: string; on: boolean; build: readonly string[]; runtime: readonly { text: string; missing?: boolean }[]; }) {
  return (
    <div className="space-y-1.5">
      <p className={`text-sm font-semibold ${on ? "" : "text-muted-foreground"}`}>{title}</p>
      <div className="grid grid-cols-2 gap-2">
        <ol className="space-y-1">{build.map((text) => <Step key={text} text={text} on={on} />)}</ol>
        <ol className="grid gap-1 sm:grid-cols-2">{runtime.map((item) => <Step key={item.text} text={item.text} on={on} missing={item.missing} />)}</ol>
      </div>
    </div>
  );
}

function Log({ title, items, on }: { title: string; items: readonly string[]; on: boolean }) {
  return (
    <div className={`min-w-0 rounded-lg border px-2 py-2 ${on ? "border-primary bg-background" : "border-dashed border-border/50"}`}>
      <p className={`text-xs font-bold sm:text-sm ${on ? "text-primary" : "text-muted-foreground/60"}`}>{title}</p>
      <p className={`mt-1 text-xs leading-5 sm:text-sm ${on ? "" : "text-muted-foreground/50"}`}>{items.join(" · ")}</p>
    </div>
  );
}

export default function ArtifactLifecycleViz() {
  return (
    <SceneShell
      eyebrow="빌드와 실행"
      title="OpenCL 소스는 실행할 때 컴파일한다"
      description="왼쪽은 빌드할 때, 오른쪽은 실행할 때다. fatbin은 CUDA 컴파일러인 nvcc가 만드는 파일이다."
      ariaLabel="CUDA와 OpenCL의 컴파일 시점과 기록할 항목"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-3">
          <div className="grid grid-cols-2 gap-2 border-b border-border pb-1 text-xs font-bold text-muted-foreground sm:text-sm">
            <span>빌드</span>
            <span>실행</span>
          </div>
          <Lane
            title="CUDA"
            on={active === 0}
            build={["CUDA 소스 생성", "nvcc로 fatbin 생성"]}
            runtime={[{ text: "fatbin으로 장치별 프로그램 생성" }]}
          />
          <Lane
            title="OpenCL"
            on={active === 1 || active === 2}
            build={["OpenCL 소스 생성"]}
            runtime={[
              { text: "선택한 장치", missing: active === 2 },
              { text: "드라이버가 만든 코드", missing: active === 2 },
              { text: "장치별 프로그램" },
            ]}
          />
          <div className="grid grid-cols-2 gap-2">
            <Log title="빌드 기록" items={BUILD_LOG} on={active === 3} />
            <Log title="실행 기록" items={RUNTIME_LOG} on={active === 3} />
          </div>
        </div>
      )}
    />
  );
}
