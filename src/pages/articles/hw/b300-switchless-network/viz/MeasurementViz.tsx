import StepViz from "@/components/ui/step-viz";

const STEPS = [
  { label: "두 노드 사이에 물리 케이블 8개를 연결한다", body: "포트마다 둘로 나누면 400Gb/s 논리 링크가 16개 생긴다. 양쪽 장치 사이에서 이 링크를 모두 쓰는 포화 시험을 가정한다." },
  { label: "한 방향의 합산 속도는 16×400Gb/s÷8=800GB/s다", body: "초당 비트를 초당 바이트로 바꾸기 위해 8로 나눈다. 프로토콜에 쓰는 몫을 빼기 전의 선로 속도다." },
  { label: "측정한 busbw를 800GB/s로 나눈다", body: "자기 환경에서 잰 busbw를 쓴다. 이 값은 nccl-tests가 집단 연산별로 데이터 이동량을 보정한 지표다. 선로에서 실제로 오간 데이터는 카운터로 따로 확인한다." },
  { label: "8노드 전체를 직접 연결하면 노드 쌍마다 물리 케이블 하나를 쓴다", body: "노드 쌍마다 400Gb/s 논리 링크가 두 개다. 2노드 수치로는 전체 성능을 추정할 수 없어 8노드에서 따로 잰다." },
] as const;

const C = { blue: "#2563eb", teal: "#0f766e", amber: "#d97706", red: "#dc2626", ink: "#334155", muted: "#64748b", line: "#cbd5e1" };

function DesktopScene({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 700 280" role="img" aria-label="2노드와 8노드 직결망의 시험 조건 비교">
    <rect x="38" y="42" width="284" height="176" rx="14" fill={step<3?`${C.blue}0d`:"#f8fafc"} stroke={step<3?C.blue:C.line}/>
    <text x="180" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.blue}>2노드 최대 폭 구성</text>
    <text x="180" y="94" textAnchor="middle" fontSize="9" fill={C.ink}>노드 쌍당 물리 케이블 8개</text>
    <text x="180" y="118" textAnchor="middle" fontSize="9" fill={C.ink}>논리 링크 16개 × 400Gb/s</text>
    <text x="180" y="151" textAnchor="middle" fontSize="12" fontWeight="700" fill={step===1?C.amber:C.ink}>합산 속도 800GB/s</text>
    <text x="180" y="180" textAnchor="middle" fontSize="12" fontWeight="700" fill={step===2?C.teal:C.ink}>busbw = 자기 환경에서 측정</text>
    <text x="180" y="201" textAnchor="middle" fontSize="8.8" fill={C.muted}>실제 선로 사용량은 별도 확인</text>
    <line x1="336" y1="130" x2="364" y2="130" stroke={C.red} strokeWidth="1.25" strokeDasharray="4 4"/><circle cx="364" cy="130" r="2.5" fill={C.red}/>
    <rect x="378" y="42" width="284" height="176" rx="14" fill={step===3?`${C.teal}0d`:"#f8fafc"} stroke={step===3?C.teal:C.line}/>
    <text x="520" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.teal}>8노드 전체 직결</text>
    <text x="520" y="94" textAnchor="middle" fontSize="9" fill={C.ink}>노드 쌍당 물리 케이블 1개</text>
    <text x="520" y="118" textAnchor="middle" fontSize="9" fill={C.ink}>노드 쌍당 논리 링크 2개 × 400Gb/s</text>
    <text x="520" y="151" textAnchor="middle" fontSize="12" fontWeight="700" fill={step===3?C.red:C.ink}>전체 성능은 별도 측정</text>
    <text x="520" y="180" textAnchor="middle" fontSize="9" fill={C.muted}>all-reduce · all-gather · all-to-all</text>
    <text x="520" y="201" textAnchor="middle" fontSize="8.8" fill={C.muted}>집단 연산마다 따로 측정</text>
    <text x="350" y="255" textAnchor="middle" fontSize="9.3" fontWeight="700" fill={C.red}>2노드 수치로 8노드 성능을 추정할 수 없다</text>
  </svg>;
}

function MobileScene({ step }: { step: number }) {
  const values = step===0 ? [["2노드", "시험 구성"],["8개", "노드 쌍당 물리 케이블"],["16개", "논리 링크"]] : step===1 ? [["16×400", "Gb/s"],["÷8", "비트 → 바이트"],["800GB/s", "합산 선로 속도"]] : step===2 ? [["busbw", "직접 측정한 값(GB/s)"],["÷800GB/s", "합산 선로 속도로 나눔"],["비율", "검산용"]] : [["8노드", "전체 직결"],["1개", "노드 쌍당 물리 케이블"],["별도 측정", "전체 성능"]];
  return <svg className="block sm:!hidden" viewBox="0 0 300 340" role="img" aria-label="모바일용 측정 경계 계산">
    {values.map(([a,b],i)=><g key={a}><rect x="32" y={28+i*84} width="236" height="58" rx="10" fill={i===2?`${C.teal}10`:"#f8fafc"} stroke={i===2?C.teal:C.line}/><text x="150" y={53+i*84} textAnchor="middle" fontSize="11" fontWeight="700" fill={i===2?C.teal:C.ink}>{a}</text><text x="150" y={72+i*84} textAnchor="middle" fontSize="9" fill={C.muted}>{b}</text>{i<2&&<><line x1="150" y1={90+i*84} x2="150" y2={105+i*84} stroke={step===3?C.red:C.blue}/><circle cx="150" cy={105+i*84} r="2.4" fill={step===3?C.red:C.blue}/></>}</g>)}
    <text x="150" y="312" textAnchor="middle" fontSize="8.8" fill={step===3?C.red:C.muted}>{step===3?"2노드와 8노드는 따로 잰다":"busbw와 실제 전송량을 구분한다"}</text>
  </svg>;
}

export default function MeasurementViz() {
  return <StepViz steps={STEPS}>{(step)=><><MobileScene step={step}/><DesktopScene step={step}/></>}</StepViz>;
}
