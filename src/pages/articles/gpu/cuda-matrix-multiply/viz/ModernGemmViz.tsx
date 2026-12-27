import StepViz from "@/components/ui/step-viz";

const C = { blue: "#2563eb", teal: "#0f766e", amber: "#d97706", red: "#dc2626", violet: "#7c3aed", ink: "#334155", muted: "#64748b", line: "#cbd5e1" };

const DATAFLOW_STEPS = [
  { tabLabel: "4×4 행렬", label: "4×4 행렬 두 개를 곱해 결과 C를 만든다", body: "A의 행 수와 B의 열 수로 결과의 크기를 정한다. K가 4라 한 칸에서 네 번 곱해 더한다." },
  { tabLabel: "한 칸 맡기", label: "스레드 하나가 결과 C[1,2]를 맡는다", body: "이 스레드의 좌표는 행 1, 열 2다. 결과가 배열 밖에 있는 스레드는 값을 쓰지 않는다." },
  { tabLabel: "행과 열", label: "A의 행과 B의 열을 같은 순번으로 짝짓는다", body: "A의 1, 2, 3, 4와 B의 5, 6, 7, 8이 순서대로 짝을 이룬다. 같은 순번을 k로 나타낸다." },
  { tabLabel: "합 구하기", label: "네 곱의 합은 70이다", body: "1×5 + 2×6 + 3×7 + 4×8 = 70이다. 한 칸마다 곱누산을 네 번 한다. 한 번을 두 연산으로 세면 모두 여덟 번이다." },
  { tabLabel: "128 FLOPs", label: "결과 16칸의 연산 수는 128이다", body: "이웃 스레드도 같은 수가 필요하다. 16칸을 계산할 때 이 수들을 몇 번씩 요청하는지 살핀다." },
] as const;

function DataflowDesktop({ step }: { step: number }) {
  const terms = ["1×5", "2×6", "3×7", "4×8"];
  return <svg className="!hidden sm:!block" viewBox="0 0 700 300" role="img" aria-label="4×4 행렬곱의 한 칸 C[1,2]를 계산하는 과정">
    {step <= 1 ? <>
      {["A · 4×4", "B · 4×4", "C · 4×4"].map((label, index) => { const x = 64 + index * 220; return <g key={label}><rect x={x} y="74" width="132" height="120" rx="12" fill={index === 2 && step === 1 ? `${C.teal}10` : "#f8fafc"} stroke={index === 2 && step === 1 ? C.teal : C.line} /><text x={x + 66} y="105" textAnchor="middle" fontSize="13" fontWeight="700" fill={index === 2 && step === 1 ? C.teal : C.ink}>{label}</text><g>{[0,1,2,3].flatMap(r => [0,1,2,3].map(c => <rect key={`${r}-${c}`} x={x + 26 + c * 20} y={122 + r * 15} width="16" height="11" fill={index === 2 && step === 1 && r === 1 && c === 2 ? `${C.teal}30` : "#ffffff"} stroke={index === 2 && step === 1 && r === 1 && c === 2 ? C.teal : C.line} />))}</g></g>; })}
      <text x="350" y="238" textAnchor="middle" fontSize="13" fontWeight="700" fill={step === 1 ? C.teal : C.blue}>{step === 1 ? "1번 행과 2번 열을 맡은 스레드 → C[1,2]" : "(4×4) × (4×4) → (4×4)"}</text>
    </> : <>
      {terms.map((term, index) => { const x = 46 + index * 158; return <g key={term}><rect x={x} y="82" width="126" height="72" rx="11" fill={step >= 3 ? `${C.blue}0d` : "#f8fafc"} stroke={C.blue} /><text x={x + 63} y="124" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink}>{term}</text>{index < 3 && <><line x1={x + 132} y1="118" x2={x + 152} y2="118" stroke={C.blue} /><circle cx={x + 152} cy="118" r="2.2" fill={C.blue} /></>}</g>; })}
      <text x="350" y="198" textAnchor="middle" fontSize="13" fontWeight="700" fill={step === 3 ? C.teal : step === 4 ? C.violet : C.muted}>{step === 2 ? "같은 순번끼리 곱하기" : step === 3 ? "5 + 12 + 21 + 32 = 70" : "16칸 × 곱누산 4회 × 연산 2회 = 128회"}</text>
      <text x="350" y="232" textAnchor="middle" fontSize="13" fill={C.muted}>{step === 4 ? "이웃 스레드도 같은 입력을 요청한다" : "스레드 하나가 레지스터에 합을 쌓는다"}</text>
    </>}
  </svg>;
}

function DataflowMobile({ step }: { step: number }) {
  const rows = step === 0 ? [["A", "4×4"], ["B", "4×4"], ["C", "4×4"]]
    : step === 1 ? [["블록과 그리드", "두 좌표"], ["스레드", "1번 행과 2번 열"], ["결과", "C[1,2]"]]
      : step === 2 ? [["A의 행", "1 · 2 · 3 · 4"], ["같은 순번", "짝짓기"], ["B의 열", "5 · 6 · 7 · 8"]]
        : step === 3 ? [["네 곱", "5 · 12 · 21 · 32"], ["합", "70"], ["한 칸", "4 MAC · 8 FLOPs"]]
          : [["결과 수", "16"], ["칸당 곱누산", "4"], ["곱누산당 연산", "2"], ["전체", "128 FLOPs"]];
  return <svg className="block sm:!hidden" viewBox="0 0 300 350" role="img" aria-label="4×4 행렬곱의 결과를 한 칸씩 계산하는 과정">{rows.map(([a,b], index) => { const y = 20 + index * (rows.length === 3 ? 92 : 76); const active = index === rows.length - 1; return <g key={`${a}-${index}`}><rect x="36" y={y} width="228" height="56" rx="10" fill={active ? `${C.teal}10` : "#f8fafc"} stroke={active ? C.teal : C.line} /><text x="56" y={y + 23} fontSize="13" fontWeight="700" fill={active ? C.teal : C.ink}>{a}</text><text x="244" y={y + 38} textAnchor="end" fontSize="13" fontWeight="700" fill={active ? C.teal : C.muted}>{b}</text>{index < rows.length - 1 && <><line x1="48" y1={y + 60} x2="48" y2={y + 72} stroke={C.blue} /><circle cx="48" cy={y + 72} r="2.2" fill={C.blue} /></>}</g>; })}</svg>;
}

export function GemmDataflowViz() { return <StepViz steps={DATAFLOW_STEPS}>{step => <><DataflowMobile step={step} /><DataflowDesktop step={step} /></>}</StepViz>; }

const TILE_STEPS = [
  { tabLabel: "함께 읽기", label: "스레드 16개가 4×4 조각 두 개를 함께 읽는다", body: "A와 B에서 16개씩 읽어 공유 메모리에 둔다. FP32라면 32 × 4 = 128바이트다." },
  { tabLabel: "첫 동기화", label: "공유 메모리 32칸을 모두 채운다", body: "같은 블록의 스레드들이 기다린다. 한 스레드가 아직 값을 넣지 않은 칸을 다른 스레드가 먼저 읽지 않게 한다." },
  { tabLabel: "다시 쓰기", label: "스레드 16개가 각자 네 번 곱해 더한다", body: "가져온 값 32개로 곱누산을 모두 64번 한다. FMA를 두 연산으로 세면 128 FLOP이다." },
  { tabLabel: "둘째 동기화", label: "현재 조각을 다 쓰고 나서 다음 조각을 올린다", body: "현재 조각을 읽는 스레드가 하나라도 남아 있으면 그 자리에 새 값을 쓰지 않도록 기다린다." },
  { tabLabel: "가장자리", label: "10×10에서 범위 밖에 해당하는 칸은 0으로 채운다", body: "4칸씩 나누면 마지막 순번 10과 11은 범위 밖이다. 없는 값은 0으로 두고 모두가 동기화에 참여한다. 행과 열 번호가 모두 10 미만일 때만 결과를 쓴다." },
] as const;

function TileDesktop({ step }: { step: number }) {
  const rows = [["입력 읽기", "A 16 + B 16", "128 B"], ["첫 동기화", "모두 채움", "확인"], ["재사용", "16칸 × 곱누산 4회", "128 FLOPs"], ["두 번째 동기화", "모두 읽음", "확인"], ["가장자리", "범위 검사와 0 채우기", "유효한 칸만 기록"]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 700 320" role="img" aria-label="4×4 조각을 읽고 두 차례 동기화하며 재사용하는 과정">{rows.map(([a,b,c], index) => { const y = 20 + index * 54; const color = [C.blue,C.amber,C.teal,C.amber,C.violet][index]; return <g key={a} opacity={index > step ? .4 : 1}><rect x="52" y={y} width="596" height="42" rx="9" fill={index === step ? `${color}10` : "#f8fafc"} stroke={index === step ? color : C.line} /><text x="72" y={y + 26} fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{a}</text><text x="350" y={y + 26} textAnchor="middle" fontSize="13" fill={C.muted}>{b}</text><text x="626" y={y + 26} textAnchor="end" fontSize="13" fontWeight="700" fill={index === step ? color : C.muted}>{c}</text>{index < rows.length - 1 && <><line x1="66" y1={y + 46} x2="66" y2={y + 50} stroke={color} /><circle cx="66" cy={y + 50} r="2" fill={color} /></>}</g>; })}<text x="350" y="302" textAnchor="middle" fontSize="12" fill={C.muted}>4×4 FP32에서 요청한 양을 센다. 캐시와 결과 쓰기는 제외했다.</text></svg>;
}

function TileMobile({ step }: { step: number }) {
  const rows = [["입력", "32개 · 128바이트"], ["첫 동기화", "모두 채운 뒤 읽기"], ["공유와 재사용", "16×4 MAC · 128 FLOPs"], ["두 번째 동기화", "모두 읽은 뒤 교체"], ["가장자리", "없는 수는 0, 유효한 칸만 기록"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="4×4 타일을 함께 쓰는 과정">{rows.map(([a,b], index) => { const y = 16 + index * 70; const color = [C.blue,C.amber,C.teal,C.amber,C.violet][index]; return <g key={a} opacity={index > step ? .4 : 1}><rect x="34" y={y} width="232" height="50" rx="9" fill={index === step ? `${color}10` : "#f8fafc"} stroke={index === step ? color : C.line} /><text x="54" y={y + 21} fontSize="13" fontWeight="700" fill={index === step ? color : C.ink}>{a}</text><text x="246" y={y + 36} textAnchor="end" fontSize="12" fontWeight="700" fill={index === step ? color : C.muted}>{b}</text>{index < rows.length - 1 && <><line x1="46" y1={y + 54} x2="46" y2={y + 66} stroke={color} /><circle cx="46" cy={y + 66} r="2.1" fill={color} /></>}</g>; })}</svg>;
}

export function TileReuseViz() { return <StepViz steps={TILE_STEPS}>{step => <><TileMobile step={step} /><TileDesktop step={step} /></>}</StepViz>; }

const MEASURE_STEPS = [
  { tabLabel: "정답 검사", label: "크기가 0이나 1인 경우와 끝이 남는 입력도 비교한다", body: "홀수와 타일 크기의 배수가 아닌 입력도 살핀다. CPU나 라이브러리의 결과와 허용 오차 안에서 맞지 않으면 시간 비교를 멈춘다." },
  { tabLabel: "예열", label: "처음 실행할 때 드는 비용을 따로 둔다", body: "초기화와 모듈을 불러오는 시간, 캐시 상태를 고려한다. 같은 입력으로 예열하고 예열 시간은 측정에서 뺀다." },
  { tabLabel: "이벤트", label: "같은 스트림에서 실행 완료를 확인한다", body: "시작과 종료 이벤트를 기록하고 종료까지 기다린다. 호출이 돌아온 시간만 재면 GPU의 실행 시간을 놓칠 수 있다." },
  { tabLabel: "처리량", label: "한 변이 1,024인 두 정사각 행렬의 연산량은 약 2.147 GFLOP이다", body: "2 × 1,024³ = 2,147,483,648이다. 0.20ms로 가정하면 약 10.74 TFLOP/s다." },
  { tabLabel: "결과 기록", label: "요청량과 실제 DRAM 전송량, 자원 사용량을 남긴다", body: "커널과 전체 시간의 중앙값과 p95를 기록한다. 연산 처리량과 대역폭, 레지스터와 공유 메모리, 점유율과 대기도 함께 본다." },
] as const;

const MEASURE_ROWS = [["정답 비교", "끝이 남는 입력도 확인", C.blue], ["예열", "첫 실행은 제외", C.amber], ["이벤트", "같은 스트림에서 종료 확인", C.teal], ["초당 연산 수", "2.147 GFLOP ÷ 0.20 ms", C.violet], ["측정 기록", "중앙값과 p95, 카운터", C.red]] as const;
function MeasurementDesktop({ step }: { step: number }) { return <svg className="!hidden sm:!block" viewBox="0 0 700 320" role="img" aria-label="행렬곱의 정답과 실행 시간, 연산 처리량을 비교하는 과정">{MEASURE_ROWS.map(([a,b,color], index) => { const y=20+index*54; return <g key={a} opacity={index>step?.4:1}><rect x="52" y={y} width="596" height="42" rx="9" fill={index===step?`${color}10`:"#f8fafc"} stroke={index===step?color:C.line}/><text x="72" y={y+26} fontSize="13" fontWeight="700" fill={index===step?color:C.ink}>{a}</text><text x="626" y={y+26} textAnchor="end" fontSize="13" fontWeight="700" fill={index===step?color:C.muted}>{b}</text>{index<4&&<><line x1="66" y1={y+46} x2="66" y2={y+50} stroke={color}/><circle cx="66" cy={y+50} r="2" fill={color}/></>}</g>})}<text x="350" y="302" textAnchor="middle" fontSize="12" fill={C.muted}>0.20ms는 계산을 위해 정한 값이다. 실제 GPU에서 시간을 재지 않았다.</text></svg>; }
function MeasurementMobile({ step }: { step: number }) { return <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="행렬곱 성능을 재는 과정">{MEASURE_ROWS.map(([a,b,color], index)=>{const y=16+index*70;return <g key={a} opacity={index>step?.4:1}><rect x="34" y={y} width="232" height="50" rx="9" fill={index===step?`${color}10`:"#f8fafc"} stroke={index===step?color:C.line}/><text x="54" y={y+21} fontSize="13" fontWeight="700" fill={index===step?color:C.ink}>{a}</text><text x="246" y={y+36} textAnchor="end" fontSize="12" fill={C.muted}>{b}</text>{index<4&&<><line x1="46" y1={y+54} x2="46" y2={y+66} stroke={color}/><circle cx="46" cy={y+66} r="2" fill={color}/></>}</g>})}</svg>; }
export function GemmMeasurementViz(){return <StepViz steps={MEASURE_STEPS}>{step=><><MeasurementMobile step={step}/><MeasurementDesktop step={step}/></>}</StepViz>}

const RELEASE_STEPS = [
  { tabLabel: "단순 구현", label: "가장 단순한 구현으로 계산 위치와 가장자리를 점검한다", body: "캐시가 같은 요청을 일부 처리할 수 있어도 여러 스레드가 꼭 같은 값을 다시 쓴다는 보장은 없다." },
  { tabLabel: "타일 구현", label: "값을 나눠 써 전역 메모리에서 요청하는 양을 줄인다", body: "한 변이 16개와 32개일 때 등을 비교한다. 실제 전송량과 뱅크 충돌, 동기화, 레지스터와 공유 메모리, 전체 시간을 본다." },
  { tabLabel: "cuBLAS", label: "라이브러리의 성능도 비교한다", body: "직접 만든 커널과 비교하기 전에 정밀도를 맞추고 텐서 코어와 연산 단계, 결과 처리 방식을 확인한다." },
  { tabLabel: "release gate", label: "정답을 확인하고 목표 입력에서 p95까지 비교한다", body: "정사각형에서 빠른 방식이 작거나 길쭉하거나 홀수 크기인 행렬에서도 빠르리라는 보장은 없다. 느려지는 경우에는 기존 방식을 쓴다." },
] as const;
const RELEASE_ROWS=[["단순 구현","정답 비교",C.blue],["타일 구현","재사용",C.teal],["cuBLAS","라이브러리",C.amber],["채택","정답과 중앙값, p95",C.violet]] as const;
function ReleaseDesktop({step}:{step:number}){return <svg className="!hidden sm:!block" viewBox="0 0 700 280" role="img" aria-label="단순 구현과 타일, cuBLAS를 비교하고 채택하는 과정">{RELEASE_ROWS.map(([a,b,color],i)=>{const x=28+i*169;return <g key={a} opacity={i>step?.4:1}><rect x={x} y="66" width="145" height="112" rx="12" fill={i===step?`${color}10`:"#f8fafc"} stroke={i===step?color:C.line}/><text x={x+72.5} y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill={i===step?color:C.ink}>{a}</text><text x={x+72.5} y="132" textAnchor="middle" fontSize="12" fill={C.muted}>{b}</text><text x={x+72.5} y="157" textAnchor="middle" fontSize="12" fontWeight="700" fill={i===step?color:C.muted}>{i<step?"완료":i===step?"확인":"대기"}</text>{i<3&&<><line x1={x+149} y1="122" x2={x+165} y2="122" stroke={color}/><circle cx={x+165} cy="122" r="2.2" fill={color}/></>}</g>})}<text x="350" y="232" textAnchor="middle" fontSize="13" fontWeight="700" fill={step===3?C.violet:C.red}>{step===3?"확인한 입력에만 적용":"오답이면 속도 비교 중단"}</text></svg>}
function ReleaseMobile({step}:{step:number}){return <svg className="block sm:!hidden" viewBox="0 0 300 340" role="img" aria-label="행렬곱 구현을 비교하고 고르는 순서">{RELEASE_ROWS.map(([a,b,color],i)=>{const y=18+i*72;return <g key={a} opacity={i>step?.4:1}><rect x="34" y={y} width="232" height="52" rx="9" fill={i===step?`${color}10`:"#f8fafc"} stroke={i===step?color:C.line}/><text x="54" y={y+22} fontSize="13" fontWeight="700" fill={i===step?color:C.ink}>{a}</text><text x="246" y={y+39} textAnchor="end" fontSize="12" fill={C.muted}>{b}</text>{i<3&&<><line x1="46" y1={y+55} x2="46" y2={y+67} stroke={color}/><circle cx="46" cy={y+67} r="2" fill={color}/></>}</g>})}<text x="150" y="326" textAnchor="middle" fontSize="12" fontWeight="700" fill={step===3?C.violet:C.red}>{step===3?"효과를 확인한 입력에 적용":"오답이면 중단"}</text></svg>}
export function GemmReleaseViz(){return <StepViz steps={RELEASE_STEPS}>{step=><><ReleaseMobile step={step}/><ReleaseDesktop step={step}/></>}</StepViz>}
