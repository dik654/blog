import StepViz from "@/components/ui/step-viz";

const C = { blue: "#2563eb", teal: "#0f766e", amber: "#d97706", violet: "#7c3aed", red: "#dc2626", ink: "#334155", muted: "#64748b", line: "#cbd5e1" };

const STEPS = [
  { tabLabel: "PC1 · 레이블", label: "PC1에서 섹터 41의 레이블과 CommD를 만든다", body: "복제 증명 설정과 경로, 증명자와 섹터의 식별자, 티켓과 조각 정보를 넣는다. 출력 구조체에는 labels, StoreConfig, comm_d가 담긴다." },
  { tabLabel: "PC2 · CommR", label: "PC2는 같은 세대의 결과와 캐시로 CommR을 만든다", body: "출력은 CommR과 CommD를 담은 SealPreCommitOutput이다. 같은 이름이라도 이전 시도의 캐시는 쓰지 않는다." },
  { tabLabel: "C1 · 기본 증명", label: "C1에서 기본 증명을 만든다", body: "커밋값과 티켓, 시드를 사용한다. 데이터 조각을 다시 확인하고 기본 증명을 직접 검증한다. 출력에 복제본 식별자와 입력을 식별할 정보도 넣는다." },
  { tabLabel: "C2 · 회로 증명", label: "C2의 FFT와 MSM을 GPU로 처리할 수 있다", body: "벨퍼슨은 C1의 결과와 지정한 그로스16 파라미터로 회로 증명을 만든다. 바이트열로 저장하는 시간까지 포함해야 C2 전체 시간을 알 수 있다." },
  { tabLabel: "검증 기록", label: "별도 검증기로 증명과 공개 입력을 확인한다", body: "검증 결과를 기록하면 한 작업이 끝난다. 실패한 세대의 결과와 오래된 캐시는 다음 단계에서 제외한다." },
] as const;

const ROWS = [
  ["PC1", "레이블 · 설정", "CommD", C.blue],
  ["PC2", "CommR", "CommD", C.teal],
  ["C1", "기본 증명", "replica_id", C.amber],
  ["C2", "Groth16", "증명 바이트", C.violet],
  ["검증", "공개 입력", "검증 기록", C.red],
] as const;

function Desktop({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 700 318" role="img" aria-label="섹터 41의 실링에서 PC1부터 검증까지 전달하는 결과물">
    {ROWS.map(([title, line1, line2, color], index) => { const x=18+index*137; const active=index<=step; return <g key={title} opacity={active?1:.32}><rect x={x} y="64" width="116" height="82" rx="11" fill={index===step?`${color}12`:"#f8fafc"} stroke={index===step?color:C.line}/><text x={x+58} y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill={index===step?color:C.ink}>{title}</text><text x={x+58} y="115" textAnchor="middle" fontSize="13" fill={C.muted}>{line1}</text><text x={x+58} y="132" textAnchor="middle" fontSize="13" fill={C.muted}>{line2}</text>{index<ROWS.length-1&&<><line x1={x+116} y1="105" x2={x+137} y2="105" stroke={active?color:C.line} strokeWidth="1.2"/><circle cx={x+137} cy="105" r="2.4" fill={active?color:C.line}/></>}</g>;})}
    {step===0&&<g><rect x="125" y="184" width="450" height="74" rx="10" fill={`${C.blue}0d`} stroke={C.blue}/><text x="350" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.blue}>섹터 41 · 티켓 T · 조각 P</text><text x="350" y="226" textAnchor="middle" fontSize="13" fill={C.ink}>출력 · labels · StoreConfig · comm_d</text><text x="350" y="244" textAnchor="middle" fontSize="13" fill={C.muted}>디스크에 복제본과 머클 트리 캐시를 저장한다</text></g>}
    {step===1&&<g><rect x="125" y="184" width="450" height="74" rx="10" fill={`${C.teal}0d`} stroke={C.teal}/><text x="350" y="207" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.teal}>같은 세대의 PC1 결과만 받는다</text><text x="350" y="229" textAnchor="middle" fontSize="13" fill={C.ink}>SealPreCommitOutput {`{ comm_r, comm_d }`}</text><text x="350" y="246" textAnchor="middle" fontSize="13" fill={C.muted}>트리를 GPU로 만들어도 입출력 조건은 같다</text></g>}
    {step===2&&<g><rect x="125" y="184" width="450" height="74" rx="10" fill={`${C.amber}0d`} stroke={C.amber}/><text x="350" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.amber}>조각 확인 → 기본 증명 생성 → 자체 검증</text><text x="350" y="226" textAnchor="middle" fontSize="13" fill={C.ink}>vanilla_proofs · comm_r/d · replica_id · seed · ticket</text><text x="350" y="244" textAnchor="middle" fontSize="13" fill={C.muted}>공개 입력과 비공개 입력을 식별할 정보도 넘긴다</text></g>}
    {step===3&&<g><rect x="125" y="184" width="450" height="74" rx="10" fill={`${C.violet}0d`} stroke={C.violet}/><text x="350" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.violet}>벨퍼슨 · FFT와 MSM 가속</text><text x="350" y="226" textAnchor="middle" fontSize="13" fill={C.ink}>MultiProof → proof.write(Vec&lt;u8&gt;)</text><text x="350" y="244" textAnchor="middle" fontSize="13" fill={C.muted}>회로 합성, 입출력과 작업 조정 시간도 센다</text></g>}
    {step===4&&<g><rect x="125" y="184" width="450" height="74" rx="10" fill={`${C.red}0d`} stroke={C.red}/><text x="350" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.red}>증명 바이트와 동일한 공개 입력</text><text x="350" y="226" textAnchor="middle" fontSize="13" fill={C.ink}>별도 검증 통과</text><text x="350" y="244" textAnchor="middle" fontSize="13" fill={C.muted}>이후에 마감과 p95, 이전 판 복구 조건을 살핀다</text></g>}
    <text x="350" y="294" textAnchor="middle" fontSize="13" fill={C.muted}>연결선은 앞 단계에서 만든 결과를 다음 단계에서 검사하고 받는다는 뜻이다.</text>
  </svg>;
}

function Mobile({ step }: { step: number }) {
  return <svg className="block sm:!hidden" viewBox="0 0 300 438" role="img" aria-label="섹터 41의 단계별 결과와 검증">{ROWS.map(([title,line1,line2,color],index)=>{const y=16+index*79;const active=index<=step;return <g key={title} opacity={active?1:.32}><rect x="30" y={y} width="240" height="59" rx="10" fill={index===step?`${color}12`:"#f8fafc"} stroke={index===step?color:C.line}/><text x="150" y={y+23} textAnchor="middle" fontSize="13" fontWeight="700" fill={index===step?color:C.ink}>{title}</text><text x="150" y={y+45} textAnchor="middle" fontSize="13" fill={C.muted}>{line1} · {line2}</text>{index<ROWS.length-1&&<><line x1="150" y1={y+59} x2="150" y2={y+79} stroke={active?color:C.line} strokeWidth="1.2"/><circle cx="150" cy={y+79} r="2.4" fill={active?color:C.line}/></>}</g>})}<text x="150" y="426" textAnchor="middle" fontSize="13" fill={step===4?C.red:C.muted}>{step===4?"검증 결과를 기록하면 완료":"섹터 41 · 세 번째 시도"}</text></svg>;
}

export function FilecoinProofFlowViz(){return <StepViz steps={STEPS}>{step=><><Mobile step={step}/><Desktop step={step}/></>}</StepViz>}
