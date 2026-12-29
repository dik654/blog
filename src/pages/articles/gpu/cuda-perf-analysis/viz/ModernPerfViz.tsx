import StepViz from "@/components/ui/step-viz";

const C = {
  blue: "#2563eb",
  teal: "#0f766e",
  amber: "#d97706",
  violet: "#7c3aed",
  red: "#dc2626",
  ink: "#334155",
  muted: "#64748b",
  line: "#cbd5e1",
};

const LOOP_STEPS = [
  { tabLabel: "위치", label: "100 ms 중 커널에 60 ms가 든다", body: "Nsight Systems의 시간축에 준비 10 ms, 입력 복사 10 ms, 제출과 대기 15 ms, 커널 60 ms, 결과 복사와 출력 5 ms가 나타난다고 하자." },
  { tabLabel: "상한", label: "커널의 속도가 2배가 되면 전체는 약 1.43배가 된다", body: "바뀌는 구간의 비율 p는 0.6이고 속도 향상 배수 r은 2다. 나머지 조건이 같으면 시간은 원래의 0.4 + 0.6 ÷ 2 = 0.7배가 된다." },
  { tabLabel: "원인", label: "60 ms 동안 160 GB를 옮겼다면 DRAM 사용률은 약 89%다", body: "L2 요청량이 200 GB인데 20%만 적중했다고 하자. 나머지 160 GB를 0.06초로 나누면 약 2.67 TB/s다. 상한인 3 TB/s와 비교한다." },
  { tabLabel: "변경", label: "타일 안에서 데이터를 다시 쓰도록 바꾼다", body: "같은 요청량에서 L2 적중률만 80%로 높아지면 DRAM 전송량은 약 40 GB가 된다. 데이터 배치와 정밀도는 그대로 둔다." },
  { tabLabel: "확인", label: "분석 도구를 끄고 같은 답을 70 ms에 얻는지 확인한다", body: "커널 30 ms와 나머지 40 ms를 더한 값이 전체 시간과 맞는지 잰다. 중앙값과 p95가 줄고 다른 모양의 입력에서도 이득이 있는지 확인한다. 기대에 못 미치면 되돌린다." },
] as const;

const LOOP_NODES = ["위치", "상한", "원인", "변경", "확인"] as const;

function LoopDesktop({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 720 300" role="img" aria-label="100 ms CUDA 요청을 찾고 설명하고 변경하고 검증하는 반복 과정">
    <path d="M78 126 H642" fill="none" stroke={C.line} strokeWidth="1.25" />
    {LOOP_NODES.map((label, index) => {
      const x = 82 + index * 139;
      const active = index === step;
      const done = index < step;
      const color = [C.blue, C.amber, C.violet, C.teal, C.red][index];
      return <g key={label} opacity={index > step ? .38 : 1}>
        {index % 2 === 0
          ? <circle cx={x} cy="126" r="36" fill={active ? `${color}18` : "#f8fafc"} stroke={active || done ? color : C.line} strokeWidth={active ? 1.25 : 1} />
          : <rect x={x - 30} y="96" width="60" height="60" rx="10" transform={`rotate(45 ${x} 126)`} fill={active ? `${color}18` : "#f8fafc"} stroke={active || done ? color : C.line} strokeWidth={active ? 1.25 : 1} />}
        <text x={x} y="130" textAnchor="middle" fontSize="10" fontWeight="800" fill={active || done ? color : C.muted}>{index + 1}</text>
        <text x={x} y="184" textAnchor="middle" fontSize="10" fontWeight="800" fill={active ? color : C.ink}>{label}</text>
      </g>;
    })}
    <rect x="122" y="220" width="476" height="48" rx="10" fill={`${[C.blue,C.amber,C.violet,C.teal,C.red][step]}0d`} stroke={[C.blue,C.amber,C.violet,C.teal,C.red][step]} />
    <text x="360" y="241" textAnchor="middle" fontSize="10" fontWeight="800" fill={C.ink}>{["100 ms → 커널 60 ms", "p=.6 · r=2 → 1.43×", "160 GB ÷ 60 ms → 2.67 TB/s", "L2 적중률 20% → 80% 후보", "100 ms → 70 ms · 결과 일치"][step]}</text>
    <text x="360" y="257" textAnchor="middle" fontSize="8.8" fill={C.muted}>수치는 계산을 설명하기 위한 가정이다</text>
  </svg>;
}

function LoopMobile({ step }: { step: number }) {
  return <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="모바일용 CUDA 성능 분석 반복 과정">
    {LOOP_NODES.map((label, index) => {
      const y = 20 + index * 66;
      const active = index === step;
      const color = [C.blue,C.amber,C.violet,C.teal,C.red][index];
      return <g key={label} opacity={index > step ? .38 : 1}>
        <circle cx="55" cy={y + 25} r="20" fill={active ? `${color}18` : "#f8fafc"} stroke={index <= step ? color : C.line} />
        <text x="55" y={y + 29} textAnchor="middle" fontSize="9" fontWeight="800" fill={index <= step ? color : C.muted}>{index + 1}</text>
        <text x="91" y={y + 23} fontSize="10" fontWeight="800" fill={active ? color : C.ink}>{label}</text>
        <text x="91" y={y + 41} fontSize="8.6" fill={C.muted}>{["전체 100 ms 중 커널 60 ms", "전체 속도 약 1.43배", "DRAM 상한의 약 89%", "재사용 변경 하나", "70 ms와 결과 일치 확인"][index]}</text>
        {index < 4 && <><line x1="55" y1={y + 47} x2="55" y2={y + 63} stroke={color} /><circle cx="55" cy={y + 63} r="2" fill={color} /></>}
      </g>;
    })}
    <rect x="34" y="352" width="232" height="28" rx="8" fill={`${[C.blue,C.amber,C.violet,C.teal,C.red][step]}0d`} stroke={[C.blue,C.amber,C.violet,C.teal,C.red][step]} />
    <text x="150" y="370" textAnchor="middle" fontSize="8.8" fontWeight="800" fill={C.ink}>{["위치", "상한", "원인", "변경", "확인"][step]} 단계에서 확인한 결과를 다음 단계에 쓴다</text>
  </svg>;
}

export function PerfLoopViz() {
  return <StepViz steps={LOOP_STEPS}>{step => <><LoopMobile step={step} /><LoopDesktop step={step} /></>}</StepViz>;
}

const BOUNDARY_STEPS = [
  { tabLabel: "전체", label: "입력 준비부터 답을 쓰기까지 100 ms가 걸린다", body: "사용자가 기다린 시간을 호스트의 시계로 잰다. 복사와 대기열에서 보낸 시간, 커널과 동기화까지 포함한다." },
  { tabLabel: "제출", label: "실행 요청이 25 μs 만에 돌아와도 계산은 남을 수 있다", body: "비동기 호출은 GPU가 60 ms의 계산을 마치기 전에 돌아올 수 있다. 그림에서는 제출과 대기 구간의 처음 25 μs에 호출이 끝난다고 가정했다." },
  { tabLabel: "커널", label: "같은 스트림의 CUDA 이벤트로 잰 시간은 60 ms다", body: "예비 실행 뒤 시작 이벤트와 커널, 종료 이벤트를 차례대로 넣고 끝날 때까지 기다린다. 이 구간에는 복사와 호스트 준비 시간이 빠진다." },
  { tabLabel: "공통 시간", label: "연산량과 전송량을 같은 60 ms로 나눈다", body: "120 GFLOP과 160 GB를 각각 0.06초로 나눈다. 같은 구간의 시간을 써야 그 구간의 연산 속도와 대역폭을 비교할 수 있다." },
] as const;

const TIMELINE = [
  { label: "준비", ms: 10, color: C.amber },
  { label: "H2D", ms: 10, color: C.blue },
  { label: "제출·대기", ms: 15, color: C.amber },
  { label: "커널", ms: 60, color: C.violet },
  { label: "출력", ms: 5, color: C.teal },
] as const;

function BoundaryDesktop({ step }: { step: number }) {
  const scale = 6.1;
  const segments = TIMELINE.map((segment, index) => ({
    segment,
    index,
    x:
      54 +
      TIMELINE.slice(0, index).reduce(
        (elapsed, previous) => elapsed + previous.ms * scale,
        0,
      ),
    width: segment.ms * scale,
  }));
  return <svg className="!hidden sm:!block" viewBox="0 0 720 300" role="img" aria-label="100 ms 요청에서 전체와 제출, 커널과 처리량의 측정 구간을 비교한 시간축">
    <text x="54" y="50" fontSize="9" fontWeight="800" fill={C.muted}>0ms</text><text x="664" y="50" textAnchor="end" fontSize="9" fontWeight="800" fill={C.muted}>100 ms</text>
    {segments.map(({ segment, index, x, width }) => { const selected = step === 0 || (step >= 2 && index === 3) || (step === 1 && index === 2); return <g key={segment.label} opacity={selected ? 1 : .25}><rect x={x} y="88" width={width} height="66" fill={`${segment.color}18`} stroke={segment.color}/><text x={x+width/2} y="116" textAnchor="middle" fontSize="9" fontWeight="800" fill={C.ink}>{segment.label}</text><text x={x+width/2} y="137" textAnchor="middle" fontSize="8.5" fill={C.muted}>{segment.ms}ms</text></g>; })}
    {step === 0 && <><path d="M54 175 v12 H664 v-12" fill="none" stroke={C.teal} strokeWidth="1.25"/><text x="359" y="207" textAnchor="middle" fontSize="11" fontWeight="800" fill={C.teal}>전체 · 100 ms</text></>}
    {step === 1 && <><line x1="176.15" y1="72" x2="176.15" y2="166" stroke={C.red} strokeWidth="1.25"/><circle cx="176.15" cy="72" r="3" fill={C.red}/><text x="176.15" y="55" textAnchor="middle" fontSize="10" fontWeight="800" fill={C.red}>제출 25 μs</text><text x="359" y="207" textAnchor="middle" fontSize="9" fill={C.muted}>CPU 반환점 ≠ GPU 완료점</text></>}
    {step >= 2 && <><path d="M267.5 175 v12 H633.5 v-12" fill="none" stroke={step===2?C.violet:C.blue} strokeWidth="1.25"/><text x="450.5" y="207" textAnchor="middle" fontSize="11" fontWeight="800" fill={step===2?C.violet:C.blue}>{step===2?"CUDA 이벤트 · 60 ms":"120 GFLOP와 160 GB의 공통 분모 · 60 ms"}</text></>}
    <rect x="120" y="238" width="480" height="38" rx="9" fill="#f8fafc" stroke={C.line}/><text x="360" y="262" textAnchor="middle" fontSize="9" fontWeight="700" fill={C.muted}>{["사용자가 기다린 시간", "제출에 든 시간", "커널 실행 시간", "같은 구간의 연산 속도와 대역폭"][step]}</text>
  </svg>;
}

function BoundaryMobile({ step }: { step: number }) {
  return <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="모바일용 CUDA 측정 시간축">
    {TIMELINE.map((segment, index) => { const y=20+index*58; const selected=step===0||(step>=2&&index===3)||(step===1&&index===2); return <g key={segment.label} opacity={selected?1:.25}><rect x="48" y={y} width={204} height="42" rx="8" fill={`${segment.color}18`} stroke={segment.color}/><text x="66" y={y+18} fontSize="9.4" fontWeight="800" fill={C.ink}>{segment.label}</text><text x="232" y={y+29} textAnchor="end" fontSize="8.8" fontWeight="700" fill={C.muted}>{segment.ms}ms</text>{index<4&&<line x1="60" y1={y+45} x2="60" y2={y+55} stroke={segment.color}/>}</g>; })}
    <rect x="34" y="328" width="232" height="44" rx="9" fill={`${[C.teal,C.red,C.violet,C.blue][step]}0d`} stroke={[C.teal,C.red,C.violet,C.blue][step]}/><text x="150" y="347" textAnchor="middle" fontSize="8.8" fontWeight="800" fill={C.ink}>{["전체 100 ms", "제출 25 μs ≠ 완료", "커널 실행 60 ms", "F와 Q도 60 ms로 나눔"][step]}</text><text x="150" y="362" textAnchor="middle" fontSize="8.3" fill={C.muted}>구하려는 값에 따라 측정 구간이 달라진다</text>
  </svg>;
}

export function MetricBoundaryViz() {
  return <StepViz steps={BOUNDARY_STEPS}>{step => <><BoundaryMobile step={step}/><BoundaryDesktop step={step}/></>}</StepViz>;
}

const LEDGER_STEPS = [
  { tabLabel: "요청", label: "한 커널의 L2 요청량을 200 GB라고 하자", body: "계산을 설명하기 위한 값이다. 요청한 양과 섹터 단위로 처리한 양, DRAM에서 실제로 오간 양을 구분한다." },
  { tabLabel: "적중률", label: "L2에서 20%를 찾으면 80%가 DRAM으로 간다고 보자", body: "쓰기 되돌림과 압축, 다른 장치와의 전송은 빼고 계산한다. 이때 DRAM 전송량은 약 (1 − 0.2) × 200 = 160 GB다." },
  { tabLabel: "대역폭", label: "160 GB를 60 ms로 나누면 약 2.67 TB/s다", body: "60 ms는 0.06초다. 160 GB를 0.06초로 나눈 결과를 상한 3 TB/s와 같은 단위로 바꾼다." },
  { tabLabel: "사용률", label: "2.67 TB/s는 상한 3 TB/s의 약 89%다", body: "메모리가 속도를 제한할 가능성이 크다. 인접한 주소를 모아 읽지 못했는지, 같은 값을 다시 쓰지 못했는지는 더 따져야 한다." },
  { tabLabel: "상한", label: "120 GFLOP을 160 GB로 나누면 0.75 FLOP/B다", body: "메모리가 허용하는 상한은 0.75 × 3 = 2.25 TFLOP/s다. 120 GFLOP을 0.06초로 나눈 2 TFLOP/s가 이 상한에 가깝다." },
] as const;

function LedgerDesktop({step}:{step:number}) {
  const rows=[["L2 요청량","200 GB"],["실패 비율","1−0.20 = 0.80"],["DRAM 전송량","160 GB"],["경과 시간","0.06 s"],["대역폭","2.67 TB/s"]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 330" role="img" aria-label="L2 요청과 적중률로 DRAM 전송량과 대역폭, 성능 상한 계산">
    <rect x="44" y="54" width="172" height="94" rx="14" fill={`${C.blue}10`} stroke={C.blue}/><text x="130" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill={C.blue}>L2</text><text x="130" y="116" textAnchor="middle" fontSize="10" fill={C.ink}>200GB requested</text>
    <path d="M224 101 H326" fill="none" stroke={C.amber} strokeWidth="1.25"/><circle cx="326" cy="101" r="3" fill={C.amber}/><text x="275" y="84" textAnchor="middle" fontSize="9" fontWeight="800" fill={C.amber}>80% miss</text>
    <rect x="334" y="54" width="172" height="94" rx="14" fill={`${C.violet}10`} stroke={C.violet}/><text x="420" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill={C.violet}>HBM</text><text x="420" y="116" textAnchor="middle" fontSize="10" fill={C.ink}>160 GB actual</text>
    <path d="M514 101 H616" fill="none" stroke={C.red} strokeWidth="1.25"/><circle cx="616" cy="101" r="3" fill={C.red}/><text x="565" y="84" textAnchor="middle" fontSize="9" fontWeight="800" fill={C.red}>÷ 60 ms</text>
    <circle cx="646" cy="101" r="34" fill={`${C.red}10`} stroke={C.red}/><text x="646" y="98" textAnchor="middle" fontSize="10" fontWeight="800" fill={C.red}>89%</text><text x="646" y="114" textAnchor="middle" fontSize="8" fill={C.muted}>of peak</text>
    {rows.map(([name,value],index)=>{const x=44+index*132;const active=index<=step;return <g key={name} opacity={active?1:.3}><rect x={x} y="202" width="112" height="58" rx="9" fill={index===step?`${[C.blue,C.amber,C.violet,C.teal,C.red][index]}10`:"#f8fafc"} stroke={index===step?[C.blue,C.amber,C.violet,C.teal,C.red][index]:C.line}/><text x={x+56} y="224" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={C.ink}>{name}</text><text x={x+56} y="245" textAnchor="middle" fontSize="9" fontWeight="800" fill={index===step?[C.blue,C.amber,C.violet,C.teal,C.red][index]:C.muted}>{value}</text>{index<4&&<><line x1={x+116} y1="231" x2={x+128} y2="231" stroke={C.line}/><circle cx={x+128} cy="231" r="2" fill={C.line}/></>}</g>})}
    <text x="360" y="302" textAnchor="middle" fontSize="9.2" fontWeight="800" fill={step===4?C.violet:C.muted}>{step===4?"I=0.75 FLOP/B · 메모리 상한=2.25 TFLOP/s · 관측값=2 TFLOP/s":"같은 커널의 경과 시간으로 계산한다"}</text>
  </svg>;
}

function LedgerMobile({step}:{step:number}) {
  const rows=[["L2 요청량","200GB"],["실패","80%"],["DRAM 전송량","160 GB"],["경과 시간","60 ms"],["대역폭","2.67 TB/s · 상한의 89%"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="모바일용 DRAM 처리량 계산">
    {rows.map(([name,value],index)=>{const y=18+index*66;const color=[C.blue,C.amber,C.violet,C.teal,C.red][index];return <g key={name} opacity={index<=step?1:.35}><rect x="34" y={y} width="232" height="48" rx="9" fill={index===step?`${color}10`:"#f8fafc"} stroke={index===step?color:C.line}/><text x="54" y={y+20} fontSize="9.2" fontWeight="800" fill={C.ink}>{name}</text><text x="246" y={y+35} textAnchor="end" fontSize="8.7" fontWeight="800" fill={index===step?color:C.muted}>{value}</text>{index<4&&<><line x1="46" y1={y+52} x2="46" y2={y+62} stroke={color}/><circle cx="46" cy={y+62} r="2" fill={color}/></>}</g>})}
    <text x="150" y="371" textAnchor="middle" fontSize="8.6" fontWeight="800" fill={step===4?C.violet:C.muted}>{step===4?"I=.75 · 상한=2.25 · 관측값=2 TFLOP/s":"설명을 위한 가정"}</text>
  </svg>;
}

export function BottleneckLedgerViz(){return <StepViz steps={LEDGER_STEPS}>{step=><><LedgerMobile step={step}/><LedgerDesktop step={step}/></>}</StepViz>}

const TRIAGE_STEPS=[
  { tabLabel: "위치", label: "Nsight Systems에서 100 ms 중 커널의 60 ms를 찾는다", body: "어느 커널을 살필지 정하려면 시스템 전체의 시간축부터 본다." },
  { tabLabel: "조건", label: "Nsight Compute의 클록과 캐시, 반복 실행 조건을 대조한다", body: "2026년 Compute Triage Guide의 첫 단계인 Decision 0에 해당한다. 조건이 다른 보고서끼리 백분율을 바로 비교하지 않는다." },
  { tabLabel: "분류", label: "그리드가 충분히 큰지 보고 지연 시간과 처리량을 구분한다", body: "Speed Of Light에서 연산과 메모리의 사용률이 모두 낮으면 명령을 내보내지 못하는지 확인한다. 한쪽이 높으면 해당 경로나 메모리 동작을 살핀다." },
  { tabLabel: "대조", label: "DRAM 89%와 L2 적중률 20%를 함께 읽는다", body: "데이터를 다시 쓰지 못하고 있는지 살핀다. 세부 지표와 섹터 수, 해당 코드가 이 설명과 맞는지 확인한다." },
  { tabLabel: "변경", label: "타일 안에서의 재사용만 바꾸고 다시 잰다", body: "병목이 달라지면 그 조건부터 다시 확인한다. 관련 지표가 나아져도 시간이 줄지 않으면 변경을 채택하지 않는다." },
] as const;

function TriageDesktop({step}:{step:number}){
  const nodes=[{x:80,y:126,t:"Systems",c:C.blue},{x:220,y:126,t:"조건",c:C.red},{x:360,y:126,t:"분류",c:C.amber},{x:500,y:126,t:"대조",c:C.violet},{x:640,y:126,t:"변경",c:C.teal}] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 300" role="img" aria-label="Nsight Systems와 Compute 진단 의사결정 흐름">
    {nodes.slice(0,-1).map((node,index)=><g key={node.t}><line x1={node.x+42} y1="126" x2={nodes[index+1].x-46} y2="126" stroke={node.c} strokeWidth="1.25"/><circle cx={nodes[index+1].x-46} cy="126" r="2.5" fill={node.c}/></g>)}
    {nodes.map((node,index)=>{const active=index===step;return <g key={node.t} opacity={index>step?.35:1}>{index===1?<rect x={node.x-33} y="93" width="66" height="66" rx="8" transform={`rotate(45 ${node.x} 126)`} fill={active?`${node.c}18`:"#f8fafc"} stroke={index<=step?node.c:C.line}/>:<circle cx={node.x} cy="126" r="38" fill={active?`${node.c}18`:"#f8fafc"} stroke={index<=step?node.c:C.line}/>}<text x={node.x} y="130" textAnchor="middle" fontSize="9" fontWeight="800" fill={active?node.c:C.ink}>{node.t}</text></g>})}
    <path d="M360 168 v36 h-80" fill="none" stroke={C.line}/><circle cx="280" cy="204" r="2" fill={C.line}/><text x="266" y="208" textAnchor="end" fontSize="8.5" fill={C.muted}>both low → latency branch</text>
    <path d="M360 168 v66 h80" fill="none" stroke={C.line}/><circle cx="440" cy="234" r="2" fill={C.line}/><text x="454" y="238" fontSize="8.5" fill={C.muted}>memory high → memory branch</text>
    <rect x="154" y="260" width="412" height="28" rx="8" fill={`${nodes[step].c}0d`} stroke={nodes[step].c}/><text x="360" y="278" textAnchor="middle" fontSize="8.8" fontWeight="800" fill={C.ink}>{["어디를 볼지 선택", "측정 조건 대조", "지연 시간과 처리량 구분", "두 지표로 원인 좁히기", "한 조건을 바꾸고 시간 재기"][step]}</text>
  </svg>;
}

function TriageMobile({step}:{step:number}){
  const rows=[["Systems","100 ms → 커널 60 ms"],["조건","클록 · 캐시 · 반복 실행"],["분류","지연 시간과 처리량"],["대조","DRAM 89% + L2 적중률 20%"],["변경","타일 재사용을 바꿔 재측정"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="모바일용 Nsight 진단 흐름">{rows.map(([a,b],index)=>{const y=18+index*68,color=[C.blue,C.red,C.amber,C.violet,C.teal][index];return <g key={a} opacity={index>step?.35:1}><circle cx="54" cy={y+24} r="20" fill={index===step?`${color}18`:"#f8fafc"} stroke={index<=step?color:C.line}/><text x="54" y={y+28} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={color}>{index+1}</text><text x="91" y={y+21} fontSize="9.5" fontWeight="800" fill={index===step?color:C.ink}>{a}</text><text x="91" y={y+39} fontSize="8.5" fill={C.muted}>{b}</text>{index<4&&<><line x1="54" y1={y+46} x2="54" y2={y+64} stroke={color}/><circle cx="54" cy={y+64} r="2" fill={color}/></>}</g>})}</svg>;
}

export function ProfilerDecisionViz(){return <StepViz steps={TRIAGE_STEPS}>{step=><><TriageMobile step={step}/><TriageDesktop step={step}/></>}</StepViz>}

const RELEASE_STEPS=[
  { tabLabel: "결과", label: "답이 기준값과 허용 오차 안에서 일치하는지 확인한다", body: "답이 다르면 성능이 좋아도 채택할 수 없다. 입력 크기가 0과 1, 홀수일 때와 처리 단위의 배수가 아닐 때도 확인한다." },
  { tabLabel: "실측", label: "분석 도구를 끄고 100 ms가 70 ms로 줄었는지 잰다", body: "Nsight Compute가 실행을 반복하거나 클록과 캐시를 조절하고 작업을 하나씩 실행한 영향이 최종 시간에 섞이지 않게 한다." },
  { tabLabel: "분포", label: "중앙값과 p95, 원래 분포를 함께 본다", body: "예를 들어 중앙값은 100 ms에서 70 ms로, p95는 120 ms에서 84 ms로 낮아졌다면 두 지표가 모두 개선된 것이다." },
  { tabLabel: "범위", label: "대표 입력과 동시 실행 조건을 시험하고 되돌릴 기준을 둔다", body: "한 GPU와 입력에서 얻은 이득을 다른 조건으로 확대하지 않는다. GPU 구조가 달라지면 병목부터 다시 확인한다." },
] as const;

function ReleaseDesktop({step}:{step:number}){const nodes=[["결과","기준값과 일치",C.blue],["도구 끄기","100 → 70 ms",C.teal],["분포","p95 120 → 84ms",C.amber],["입력별","적용 · 복구",C.violet]] as const;return <svg className="!hidden sm:!block" viewBox="0 0 720 280" role="img" aria-label="CUDA 성능 후보의 배포 관문">{nodes.map(([a,b,color],i)=>{const x=42+i*168;return <g key={a} opacity={i>step?.35:1}><circle cx={x+64} cy="112" r="48" fill={i===step?`${color}14`:"#f8fafc"} stroke={i<=step?color:C.line}/><text x={x+64} y="105" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={i===step?color:C.ink}>{a}</text><text x={x+64} y="126" textAnchor="middle" fontSize="8.5" fill={C.muted}>{b}</text>{i<3&&<><line x1={x+116} y1="112" x2={x+162} y2="112" stroke={color}/><circle cx={x+162} cy="112" r="2.5" fill={color}/></>}</g>})}<path d="M106 188 H610" stroke={C.line}/><text x="358" y="218" textAnchor="middle" fontSize="10" fontWeight="800" fill={step===3?C.violet:C.muted}>{step===3?"시험한 조건 안에서만 적용한다":"앞 단계에서 실패하면 멈춘다"}</text></svg>}
function ReleaseMobile({step}:{step:number}){const rows=[["결과","기준값과 일치"],["도구 끄기","100 → 70 ms"],["분포","p95 120 → 84ms"],["입력별","적용 · 복구"]] as const;return <svg className="block sm:!hidden" viewBox="0 0 300 340" role="img" aria-label="모바일용 CUDA 성능 배포 관문">{rows.map(([a,b],i)=>{const y=18+i*72,color=[C.blue,C.teal,C.amber,C.violet][i];return <g key={a} opacity={i>step?.35:1}><circle cx="56" cy={y+25} r="21" fill={i===step?`${color}14`:"#f8fafc"} stroke={i<=step?color:C.line}/><text x="56" y={y+29} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={color}>{i+1}</text><text x="94" y={y+21} fontSize="9.4" fontWeight="800" fill={i===step?color:C.ink}>{a}</text><text x="94" y={y+40} fontSize="8.6" fill={C.muted}>{b}</text>{i<3&&<><line x1="56" y1={y+48} x2="56" y2={y+68} stroke={color}/><circle cx="56" cy={y+68} r="2" fill={color}/></>}</g>})}<text x="150" y="324" textAnchor="middle" fontSize="8.8" fontWeight="800" fill={step===3?C.violet:C.muted}>{step===3?"시험한 범위만 적용":"실패하면 멈춘다"}</text></svg>}
export function PerfReleaseViz(){return <StepViz steps={RELEASE_STEPS}>{step=><><ReleaseMobile step={step}/><ReleaseDesktop step={step}/></>}</StepViz>}
