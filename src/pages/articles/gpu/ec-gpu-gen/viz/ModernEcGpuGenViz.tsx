import StepViz from "@/components/ui/step-viz";

const C = { blue: "#2563eb", teal: "#0f766e", amber: "#b45309", violet: "#7c3aed", red: "#be123c", ink: "#334155", muted: "#475569", line: "#cbd5e1" };

const STEPS = [
  { label: "벨퍼슨은 스칼라의 FFT와 G1 및 G2의 MSM을 요청한다", body: "build.rs에서 SourceBuilder를 호출한 시점이다. 아직 CUDA나 OpenCL 실행 파일은 없다." },
  { label: "SourceBuilder가 연산에 필요한 유한체를 모은다", body: "Scalar와 Fp, Fp2를 한 번씩 등록한다. FFT와 G1 및 G2에서 MSM을 실행할 소스를 합친다." },
  { label: "GpuField의 정수 배열을 장치별로 나눠 담는다", body: "32비트씩 쓰면 여덟 칸을 그대로 둔다. 64비트씩 쓰면 두 칸씩 묶어 네 칸으로 만든다. R²는 다시 계산하지 않는다." },
  { label: "생성한 소스를 컴파일하는 시점은 두 경로가 다르다", body: "CUDA에서는 빌드할 때 nvcc로 fatbin을 만든다. OpenCL에서는 kernel.cl을 보관했다가 실행할 때 선택한 장치에서 컴파일한다." },
  { label: "실행할 경로를 고르고 결과를 CPU와 대조한다", body: "같은 Program 함수를 쓰더라도 컴파일하는 시점이 다르다. 장치와 드라이버, 요약값과 대체 실행 이유를 기록한다." },
] as const;

type Box = { x: number; y: number; w: number; h: number; title: string; detail: string; color: string };

function DesktopBox({ box, active }: { box: Box; active: boolean }) {
  return <g opacity={active ? 1 : 0.68}><rect x={box.x} y={box.y} width={box.w} height={box.h} rx="12" fill={active ? `${box.color}12` : "#f8fafc"} stroke={active ? box.color : C.line}/><text x={box.x + box.w / 2} y={box.y + 30} textAnchor="middle" fontSize="13" fontWeight="700" fill={active ? box.color : C.ink}>{box.title}</text><text x={box.x + box.w / 2} y={box.y + 55} textAnchor="middle" fontSize="12" fill={C.muted}>{box.detail}</text></g>;
}

function DesktopFlow({ step }: { step: number }) {
  const boxes: Box[] = [
    { x: 24, y: 58, w: 116, h: 82, title: "build.rs", detail: "FFT와 두 MSM", color: C.blue },
    { x: 166, y: 58, w: 116, h: 82, title: "SourceBuilder", detail: "중복 제거와 조립", color: C.violet },
    { x: 308, y: 58, w: 116, h: 82, title: "GpuField", detail: "one, r2, 법", color: C.amber },
    { x: 450, y: 20, w: 120, h: 82, title: "CUDA", detail: "u32 → fatbin", color: C.teal },
    { x: 450, y: 118, w: 120, h: 82, title: "OpenCL", detail: "u64 → kernel.cl", color: C.teal },
    { x: 596, y: 58, w: 80, h: 82, title: "Program", detail: "장치 실행", color: C.red },
  ];
  const active = [step >= 0, step >= 1, step >= 2, step >= 3, step >= 3, step >= 4];
  return <svg className="!hidden sm:!block" viewBox="0 0 700 300" role="img" aria-label="벨퍼슨이 요청한 세 연산의 코드를 생성하고 CUDA와 OpenCL 프로그램으로 실행하는 과정">
    {boxes.map((box, index) => <DesktopBox key={box.title} box={box} active={active[index]}/>) }
    <g fill="none" strokeWidth="1.2"><line x1="144" y1="99" x2="160" y2="99" stroke={step >= 1 ? C.blue : C.line}/><circle cx="160" cy="99" r="2.5" fill={step >= 1 ? C.blue : C.line}/><line x1="286" y1="99" x2="302" y2="99" stroke={step >= 2 ? C.violet : C.line}/><circle cx="302" cy="99" r="2.5" fill={step >= 2 ? C.violet : C.line}/><path d="M428 99 H438 V61 H444" stroke={step >= 3 ? C.amber : C.line}/><circle cx="444" cy="61" r="2.5" fill={step >= 3 ? C.amber : C.line}/><path d="M438 99 V159 H444" stroke={step >= 3 ? C.amber : C.line}/><circle cx="444" cy="159" r="2.5" fill={step >= 3 ? C.amber : C.line}/><path d="M574 61 H584 V99 H590" stroke={step >= 4 ? C.teal : C.line}/><circle cx="590" cy="99" r="2.5" fill={step >= 4 ? C.teal : C.line}/><path d="M574 159 H584 V99" stroke={step >= 4 ? C.teal : C.line}/></g>
    {step === 2 && <g><rect x="242" y="176" width="216" height="58" rx="10" fill={`${C.amber}0d`} stroke={C.amber}/><text x="350" y="199" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.amber}>CUDA는 u32 여덟 칸</text><text x="350" y="220" textAnchor="middle" fontSize="12" fill={C.ink}>두 칸씩 묶어 OpenCL u64[4]</text></g>}
    {step === 3 && <g><text x="510" y="224" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.teal}>컴파일 시점이 다르다</text><text x="510" y="245" textAnchor="middle" fontSize="13" fill={C.muted}>빌드할 때 CUDA, 실행할 때 OpenCL</text></g>}
    {step === 4 && <g><rect x="232" y="214" width="236" height="50" rx="10" fill={`${C.red}0d`} stroke={C.red}/><text x="350" y="236" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.red}>두 경로의 결과를 비교한다</text><text x="350" y="254" textAnchor="middle" fontSize="12" fill={C.muted}>CPU 결과와 대조하고 증명을 검증한다</text></g>}
    <text x="350" y="286" textAnchor="middle" fontSize="12" fill={C.muted}>한 빌드 요청이 소스와 실행 파일을 거쳐 장치에서 실행되는 경로</text>
  </svg>;
}

const MOBILE_ROWS = [
  ["build.rs", "Scalar FFT · G1/G2 MSM", C.blue], ["SourceBuilder", "중복 제거와 소스 조립", C.violet], ["GpuField", "u32[8] → u32[8] / u64[4]", C.amber], ["생성 결과", "CUDA fatbin과 OpenCL 소스", C.teal], ["실행할 프로그램", "실행 기록과 CPU 결과 확인", C.red],
] as const;

function MobileFlow({ step }: { step: number }) {
  return <svg className="block sm:!hidden" viewBox="0 0 300 430" role="img" aria-label="모바일에서 보는 GPU 코드 생성과 실행 과정">{MOBILE_ROWS.map(([title, detail, color], index) => { const y = 18 + index * 78; const active = index <= step; return <g key={title} opacity={active ? 1 : 0.68}><rect x="32" y={y} width="236" height="58" rx="10" fill={index === step ? `${color}12` : "#f8fafc"} stroke={index === step ? color : C.line}/><text x="150" y={y + 24} textAnchor="middle" fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{title}</text><text x="150" y={y + 44} textAnchor="middle" fontSize="13" fill={C.muted}>{detail}</text>{index < MOBILE_ROWS.length - 1 && <><line x1="150" y1={y + 62} x2="150" y2={y + 72} stroke={active ? color : C.line}/><circle cx="150" cy={y + 72} r="2.4" fill={active ? color : C.line}/></>}</g>; })}<text x="150" y="418" textAnchor="middle" fontSize="13" fill={step === 4 ? C.red : C.muted}>{step === 4 ? "실행 경로마다 따로 검증한다" : "요청 한 건을 위에서 아래로 따라간다"}</text></svg>;
}

export function EcGpuGenArtifactViz() { return <StepViz steps={STEPS}>{step => <><MobileFlow step={step}/><DesktopFlow step={step}/></>}</StepViz>; }
