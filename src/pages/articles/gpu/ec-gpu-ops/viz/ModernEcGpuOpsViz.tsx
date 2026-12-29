import StepViz from "@/components/ui/step-viz";

const C = { blue: "#2563eb", teal: "#0f766e", amber: "#d97706", violet: "#7c3aed", red: "#dc2626", ink: "#334155", muted: "#64748b", line: "#cbd5e1" };

const STEPS = [
  { label: "점과 스칼라를 한 쌍씩 읽는다", body: "G1의 아핀 좌표 x, y와 스칼라를 각 배열에서 꺼낸다. 호스트와 커널은 큰 정수의 자리를 같은 순서로 읽는다." },
  { label: "작업 6은 윈도 2와 점 묶음 1을 맡는다", body: "6을 윈도 개수 4로 나눈 나머지가 2이고 몫은 1이다. 윈도 폭이 3이므로 2×3=6이다. 6번 비트부터 세 비트를 읽는다." },
  { label: "이 작업은 통 일곱 개를 따로 쓴다", body: "세 비트로 나타내는 값 중 0을 빼면 2³−1=7개다. 6번 작업에는 전체 배열에서 42번부터 48번까지가 배정된다." },
  { label: "읽은 값이 3이면 44번 통에 점을 더한다", body: "0은 건너뛴다. 나머지는 1을 빼서 통을 고른다. 여기서는 42+(3−1)=44다. 점을 더할 때는 한 작업에서 큰 정수의 모든 자리에 걸쳐 올림을 전달한다." },
  { label: "뒤에서부터 합을 구해 results[6]에 쓴다", body: "끝에서부터 쌓은 누적합을 다시 더한다. 결과를 정규화한 뒤 CPU와 같은 아핀 좌표를 얻었는지 확인한다." },
] as const;

type Row = { title: string; detail: string; color: string };
const ROWS: Row[] = [
  { title: "두 배열", detail: "점과 스칼라", color: C.blue },
  { title: "gid 6", detail: "윈도 2 · 묶음 1", color: C.violet },
  { title: "통 일곱 개", detail: "42번부터 48번", color: C.amber },
  { title: "점 덧셈", detail: "값 3 → 44번", color: C.teal },
  { title: "results[6]", detail: "정규화와 대조", color: C.red },
];

function Desktop({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 700 310" role="img" aria-label="ec-gpu의 6번 작업에서 입력을 나누고 부분합을 기록하는 과정">
    {ROWS.map((row, index) => { const x = 18 + index * 137; const active = index <= step; return <g key={row.title} opacity={active ? 1 : 0.32}><rect x={x} y="66" width="116" height="82" rx="11" fill={index === step ? `${row.color}12` : "#f8fafc"} stroke={index === step ? row.color : C.line}/><text x={x + 58} y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill={index === step ? row.color : C.ink}>{row.title}</text><text x={x + 58} y="122" textAnchor="middle" fontSize="13" fill={C.muted}>{row.detail}</text>{index < ROWS.length - 1 && <><line x1={x + 116} y1="107" x2={x + 137} y2="107" stroke={active ? row.color : C.line} strokeWidth="1.2"/><circle cx={x + 137} cy="107" r="2.4" fill={active ? row.color : C.line}/></>}</g>; })}
    {step === 1 && <g><rect x="215" y="184" width="270" height="58" rx="10" fill={`${C.violet}0d`} stroke={C.violet}/><text x="350" y="207" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.violet}>6을 4로 나누면 나머지 2 · 몫 1</text><text x="350" y="228" textAnchor="middle" fontSize="13" fill={C.muted}>처음 읽을 비트 번호 = 2 × 3 = 6</text></g>}
    {step === 2 && <g><rect x="235" y="184" width="230" height="58" rx="10" fill={`${C.amber}0d`} stroke={C.amber}/><text x="350" y="207" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.amber}>통 개수 = 2³−1 = 7</text><text x="350" y="228" textAnchor="middle" fontSize="13" fill={C.muted}>시작 위치 = 7 × 6 = 42</text></g>}
    {step === 3 && <g><rect x="160" y="184" width="380" height="74" rx="10" fill={`${C.teal}0d`} stroke={C.teal}/><text x="350" y="206" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.teal}>42 + (3 − 1) = 44</text><text x="350" y="227" textAnchor="middle" fontSize="13" fill={C.ink}>한 작업 안에서 모든 자리를 더하고 곱한다</text><text x="350" y="244" textAnchor="middle" fontSize="13" fill={C.muted}>앞자리에서 넘긴 올림을 다음 자리에 더한다</text></g>}
    {step === 4 && <g><rect x="160" y="184" width="380" height="74" rx="10" fill={`${C.red}0d`} stroke={C.red}/><text x="350" y="206" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.red}>acc ← acc + bucket[j] · res ← res + acc</text><text x="350" y="227" textAnchor="middle" fontSize="13" fill={C.ink}>끝에서부터 더한다 (j=6 → 0)</text><text x="350" y="244" textAnchor="middle" fontSize="13" fill={C.muted}>정규화한 아핀 좌표를 CPU 결과와 비교한다</text></g>}
    <text x="350" y="292" textAnchor="middle" fontSize="13" fill={C.muted}>multiexp.cl의 16d38ef 판에서 배열의 위치를 구하는 식에 직접 대입한 예다.</text>
  </svg>;
}

function Mobile({ step }: { step: number }) {
  return <svg className="block sm:!hidden" viewBox="0 0 300 438" role="img" aria-label="6번 작업이 점을 더할 통을 고르고 검증하는 과정">{ROWS.map((row, index) => { const y = 16 + index * 79; const active = index <= step; return <g key={row.title} opacity={active ? 1 : 0.32}><rect x="30" y={y} width="240" height="59" rx="10" fill={index === step ? `${row.color}12` : "#f8fafc"} stroke={index === step ? row.color : C.line}/><text x="150" y={y + 24} textAnchor="middle" fontSize="13" fontWeight="700" fill={index === step ? row.color : C.ink}>{row.title}</text><text x="150" y={y + 45} textAnchor="middle" fontSize="13" fill={C.muted}>{row.detail}</text>{index < ROWS.length - 1 && <><line x1="150" y1={y + 59} x2="150" y2={y + 79} stroke={active ? row.color : C.line} strokeWidth="1.2"/><circle cx="150" cy={y + 79} r="2.4" fill={active ? row.color : C.line}/></>}</g>; })}<text x="150" y="426" textAnchor="middle" fontSize="13" fill={step === 4 ? C.red : C.muted}>{step === 4 ? "정규화한 뒤 CPU 결과와 비교" : "6번 작업 · 점을 더할 통 찾기"}</text></svg>;
}

export function EcGpuOpsMappingViz() { return <StepViz steps={STEPS}>{step => <><Mobile step={step}/><Desktop step={step}/></>}</StepViz>; }
