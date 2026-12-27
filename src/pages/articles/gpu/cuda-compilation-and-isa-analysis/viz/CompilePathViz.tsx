import SceneShell from "./SceneShell";

/**
 * 본문 대응: #pipeline — NVCC 문서 §3의 기본 경로. device 코드 → PTX → ptxas → 장치 코드, host 코드 → 호스트 컴파일러,
 * 필요한 장치 이미지가 배포 결과에 포함된다. 내부 도구 이름과 호출 순서는 일부러 그리지 않는다.
 */
const SCENES = [
  { label: "소스 나누기", summary: "장치 코드와 호스트 코드", note: "한 소스에 GPU에서 실행할 장치 코드와 CPU에서 실행할 호스트 코드가 함께 있다. 기본 경로에서는 두 부분을 나눠 처리한다." },
  { label: "장치 경로", summary: "PTX → ptxas → 장치 코드", note: "장치 코드를 PTX로 바꾼다. ptxas가 지정한 GPU에서 실행할 코드를 만든다." },
  { label: "호스트 경로", summary: "호스트 컴파일러", note: "호스트 컴파일러가 CPU 쪽 코드를 처리한다. 장치 코드를 만드는 단계와 구분한다." },
  { label: "배포 파일", summary: "주 프로그램 + 장치 이미지", note: "필요한 장치 이미지를 주 프로그램과 함께 담는다. 분리 컴파일과 장치 코드 연결에 필요한 추가 단계는 생략했다." },
] as const;

function Box({ text, on, dim = false }: { text: string; on: boolean; dim?: boolean }) {
  return (
    <span
      className={`flex min-h-10 min-w-0 items-center justify-center rounded border px-1 py-1 text-center text-xs leading-4 break-keep ${
        on ? "border-primary bg-primary/10 font-semibold" : dim ? "border-border/60 text-muted-foreground/70" : "border-border bg-background"
      }`}
    >
      {text}
    </span>
  );
}

const Arrow = ({ on }: { on: boolean }) => (
  <span aria-hidden="true" className={`self-center text-center text-xs ${on ? "text-primary" : "text-muted-foreground/50"}`}>→</span>
);

const Join = ({ on, text }: { on: boolean; text: string }) => (
  <p className={`text-center text-xs ${on ? "font-semibold text-primary" : "text-muted-foreground/60"}`}>
    <span aria-hidden="true">↓ </span>
    {text}
  </p>
);

export default function CompilePathViz() {
  return (
    <SceneShell
      eyebrow="공개된 컴파일 단계"
      title="하나의 소스를 두 경로에서 컴파일해 배포 파일에 담는다"
      description="NVCC 문서 3절의 기본 경로다. 버전에 따라 달라질 수 있는 내부 단계는 생략했다."
      ariaLabel="소스를 장치 코드와 호스트 코드로 나눈 뒤 결과를 배포 파일에 묶는 과정"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-1.5">
          <Box text="소스 파일" on={active === 0} />
          <Join on={active === 0} text="두 길로 갈라짐" />
          <div>
            <p className="mb-1 text-xs font-semibold text-muted-foreground">장치 쪽</p>
            <div className="grid grid-cols-[minmax(0,1fr)_0.75rem_minmax(0,1fr)_0.75rem_minmax(0,1fr)_0.75rem_minmax(0,1fr)] gap-1">
              <Box text="장치 소스" on={active <= 1} dim={active === 2} />
              <Arrow on={active === 1} />
              <Box text="PTX" on={active === 1} dim={active !== 1 && active !== 3} />
              <Arrow on={active === 1} />
              <Box text="ptxas" on={active === 1} dim={active !== 1 && active !== 3} />
              <Arrow on={active === 1} />
              <Box text="장치 코드" on={active === 1 || active === 3} dim={active === 0 || active === 2} />
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold text-muted-foreground">호스트 쪽</p>
            <div className="grid grid-cols-[minmax(0,1fr)_0.75rem_minmax(0,1fr)_0.75rem_minmax(0,1fr)] gap-1">
              <Box text="호스트 소스" on={active === 0 || active === 2} dim={active === 1} />
              <Arrow on={active === 2} />
              <Box text="호스트 컴파일러" on={active === 2} dim={active !== 2 && active !== 3} />
              <Arrow on={active === 2} />
              <Box text="주 프로그램 부분" on={active === 2 || active === 3} dim={active < 2} />
            </div>
          </div>
          <Join on={active === 3} text="두 길의 결과가 만남" />
          <Box text={active === 3 ? "배포 결과 = 주 프로그램 부분 + 필요한 장치 이미지" : "배포 결과"} on={active === 3} dim={active !== 3} />
        </div>
      )}
    />
  );
}
