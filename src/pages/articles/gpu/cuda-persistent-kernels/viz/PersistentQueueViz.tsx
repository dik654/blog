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

const LIFE_STEPS = [
  { tabLabel: "일반 실행", label: "일반 커널은 작업 묶음마다 띄운다", body: "묶음이 끝나면 격자도 사라진다. 작은 작업이 자주 오면 CPU의 실행 요청과 커널 시작이 반복된다." },
  { tabLabel: "상주 시작", label: "상주 커널은 작업할 블록을 한 번에 띄운다", body: "프로그램은 격자의 크기를 정한다. 어느 블록이 어느 SM에 놓일지는 하드웨어가 정한다." },
  { tabLabel: "번호표", label: "블록은 대기열에서 번호표를 받아 작업 하나를 맡는다", body: "번호표는 중복 처리를 막는다. 작업의 성공 여부나 결과는 아직 알 수 없다." },
  { tabLabel: "완료", label: "블록은 결과를 쓴 뒤 완료를 알리고 대기열로 돌아간다", body: "한 작업이 끝나도 커널은 남아 있다. 한 격자 안에서 다음 일을 받아 처리할 수 있다." },
  { tabLabel: "비우기", label: "입력을 닫고 대기 중인 일과 진행 중인 일이 모두 없으면 블록이 끝난다", body: "실행 요청이 줄어드는 대신 누가 작업을 맡을지, 가득 찬 대기열을 어떻게 처리할지, 언제 결과를 읽고 종료할지 직접 정해야 한다." },
] as const;

function LifeDesktop({ step }: { step: number }) {
  const nodes = [
    { x: 72, label: "CPU", sub: "작업 등록", c: C.blue },
    { x: 216, label: "대기열", sub: "16칸", c: C.amber },
    { x: 360, label: "블록", sub: "4개", c: C.violet },
    { x: 504, label: "결과", sub: "완료", c: C.teal },
    { x: 648, label: "종료", sub: "총 4개", c: C.red },
  ] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 310" role="img" aria-label="일반 커널과 상주 커널에서 블록이 일하는 시간 비교">
    <text x="42" y="42" fontSize="13" fontWeight="800" fill={C.muted}>일반 실행</text>
    {[0, 1, 2].map((i) => <g key={i}><rect x={118 + i * 176} y="22" width="124" height="38" rx="8" fill="#f8fafc" stroke={C.line}/><text x={180 + i * 176} y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>실행 {i + 1} → 종료</text></g>)}
    {nodes.slice(0, -1).map((node, i) => <g key={node.label} opacity={i < step ? 1 : .28}><line x1={node.x + 36} y1="145" x2={nodes[i + 1].x - 36} y2="145" stroke={node.c} strokeWidth="1.25"/><circle cx={nodes[i + 1].x - 36} cy="145" r="2.5" fill={node.c}/></g>)}
    {nodes.map((node, i) => <g key={node.label} opacity={i <= step ? 1 : .3}>
      <circle cx={node.x} cy="145" r="36" fill={i === step ? `${node.c}18` : "#f8fafc"} stroke={i <= step ? node.c : C.line} strokeWidth="1.25"/>
      <text x={node.x} y="141" textAnchor="middle" fontSize="13" fontWeight="800" fill={i === step ? node.c : C.ink}>{node.label}</text>
      <text x={node.x} y="158" textAnchor="middle" fontSize="13" fill={C.muted}>{node.sub}</text>
    </g>)}
    <path d="M504 181 C504 232 360 232 360 181" fill="none" stroke={step >= 3 && step < 4 ? C.teal : C.line} strokeWidth="1.25"/>
    <circle cx="360" cy="181" r="2.5" fill={step >= 3 && step < 4 ? C.teal : C.line}/>
    <text x="432" y="247" textAnchor="middle" fontSize="13" fontWeight="700" fill={step >= 3 && step < 4 ? C.teal : C.muted}>다음 일 받기</text>
    <rect x="126" y="266" width="468" height="28" rx="8" fill={`${nodes[step].c}0d`} stroke={nodes[step].c}/>
    <text x="360" y="284" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["작업이 끝나면 격자도 사라진다", "격자는 유지된다", "번호표로 담당을 정한다", "완료를 알리고 다음 일을 받는다", "닫기 → 비우기 → 종료"][step]}</text>
  </svg>;
}

function LifeMobile({ step }: { step: number }) {
  const rows = [["CPU", "작업 등록"], ["대기열", "16칸"], ["블록", "상주 블록 4개"], ["결과", "완료"], ["종료", "작업 블록 4개"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 410" role="img" aria-label="상주 블록의 작업과 종료 순서">
    {rows.map(([label, sub], i) => { const y = 16 + i * 70; const color = [C.blue, C.amber, C.violet, C.teal, C.red][i]; return <g key={label} opacity={i <= step ? 1 : .3}>
      <circle cx="58" cy={y + 25} r="21" fill={i === step ? `${color}18` : "#f8fafc"} stroke={i <= step ? color : C.line}/>
      <text x="58" y={y + 29} textAnchor="middle" fontSize="13" fontWeight="800" fill={color}>{i + 1}</text>
      <text x="96" y={y + 21} fontSize="13" fontWeight="800" fill={i === step ? color : C.ink}>{label}</text>
      <text x="96" y={y + 39} fontSize="13" fill={C.muted}>{sub}</text>
      {i < 4 && <><line x1="58" y1={y + 46} x2="58" y2={y + 74} stroke={color}/><circle cx="58" cy={y + 74} r="2" fill={color}/></>}
    </g>; })}
    <rect x="36" y="370" width="228" height="27" rx="8" fill={`${[C.blue, C.amber, C.violet, C.teal, C.red][step]}0d`} stroke={[C.blue, C.amber, C.violet, C.teal, C.red][step]}/>
    <text x="150" y="388" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["매번 실행", "격자 한 번", "작업 배정", "결과 공개", "안전 종료"][step]}</text>
  </svg>;
}

export function PersistentLifecycleViz() {
  return <StepViz steps={LIFE_STEPS}>{step => <><LifeMobile step={step}/><LifeDesktop step={step}/></>}</StepViz>;
}

const RESIDENCY_STEPS = [
  { tabLabel: "레지스터", label: "레지스터만 따지면 한 SM에 8블록까지 놓인다", body: "이 예에서는 SM의 레지스터 65,536개를 블록당 8,192개로 나눈다. 65,536 ÷ 8,192 = 8이다." },
  { tabLabel: "공유 메모리", label: "공유 메모리로는 한 SM에 4블록까지 놓인다", body: "한 SM의 64KiB를 블록당 16KiB로 나누면 4다. 공유 메모리가 레지스터보다 먼저 소진된다." },
  { tabLabel: "최솟값", label: "하드웨어 한도 16과 자원별 한도 8과 4 중 가장 작은 값은 4다", body: "어느 한 자원이라도 모자라면 다음 블록이 함께 일할 수 없다." },
  { tabLabel: "전체 상한", label: "SM 네 개에서 최대 16블록이 함께 일한다", body: "한 SM에 4블록씩 놓으면 4 × 4 = 16이다. 이 수는 계산으로 구한 상한이다." },
  { tabLabel: "4개 선택", label: "다른 일도 할 수 있게 격자 전체에 블록을 4개만 둔다", body: "프로그램은 격자 크기를 고른다. 실제 배치와 순서는 하드웨어가 정하므로 특정 SM에 특정 블록이 놓여야만 동작하게 만들면 안 된다." },
] as const;

function ResidencyDesktop({ step }: { step: number }) {
  const cards = [["레지스터", "65,536 ÷ 8,192", "8"], ["공유 메모리", "64KiB ÷ 16KiB", "4"], ["장치 한도", "SM당 블록", "16"]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 320" role="img" aria-label="레지스터와 공유 메모리, 장치 한도로 상주 블록 수 계산">
    {cards.map(([name, calc, value], i) => { const x = 54 + i * 210; const active = i <= Math.min(step, 2); const color = [C.blue, C.amber, C.violet][i]; return <g key={name} opacity={active ? 1 : .3}>
      <rect x={x} y="48" width="176" height="92" rx="12" fill={i === step ? `${color}16` : "#f8fafc"} stroke={active ? color : C.line}/>
      <text x={x + 88} y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill={color}>{name}</text>
      <text x={x + 88} y="98" textAnchor="middle" fontSize="13" fill={C.muted}>{calc}</text>
      <text x={x + 88} y="125" textAnchor="middle" fontSize="16" fontWeight="900" fill={C.ink}>{value}</text>
    </g>; })}
    <line x1="142" y1="140" x2="275" y2="196" stroke={C.blue}/><circle cx="275" cy="196" r="2.5" fill={C.blue}/>
    <line x1="352" y1="140" x2="360" y2="196" stroke={C.amber}/><circle cx="360" cy="196" r="2.5" fill={C.amber}/>
    <line x1="562" y1="140" x2="445" y2="196" stroke={C.violet}/><circle cx="445" cy="196" r="2.5" fill={C.violet}/>
    <rect x="224" y="196" width="272" height="50" rx="10" fill={step >= 2 ? `${C.teal}12` : "#f8fafc"} stroke={step >= 2 ? C.teal : C.line}/>
    <text x="360" y="217" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>min(8, 4, 16) = SM당 4블록</text>
    <text x="360" y="235" textAnchor="middle" fontSize="13" fill={C.muted}>{step >= 3 ? "SM 4개에 최대 16블록" : "먼저 소진되는 자원이 상한을 정한다"}</text>
    <rect x="210" y="270" width="300" height="30" rx="8" fill={step === 4 ? `${C.red}10` : "#f8fafc"} stroke={step === 4 ? C.red : C.line}/>
    <text x="360" y="289" textAnchor="middle" fontSize="13" fontWeight="800" fill={step === 4 ? C.red : C.muted}>{step === 4 ? "블록 4개 · SM 배치는 미정" : "상한과 실제 배정은 다를 수 있다"}</text>
  </svg>;
}

function ResidencyMobile({ step }: { step: number }) {
  const rows = [["레지스터", "65,536÷8,192", "8"], ["공유 메모리", "64KiB ÷ 16KiB", "4"], ["장치 한도", "SM당 상한", "16"], ["최솟값", "min(8,4,16)", "4 / SM"], ["실제 선택", "SM 네 개", "블록 4개"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 410" role="img" aria-label="상주 블록 수의 상한과 실제 선택 비교">
    {rows.map(([name, calc, value], i) => { const y = 14 + i * 72; const color = [C.blue, C.amber, C.violet, C.teal, C.red][i]; return <g key={name} opacity={i <= step ? 1 : .3}>
      <rect x="34" y={y} width="232" height="52" rx="9" fill={i === step ? `${color}12` : "#f8fafc"} stroke={i <= step ? color : C.line}/>
      <text x="52" y={y + 20} fontSize="13" fontWeight="800" fill={color}>{name}</text>
      <text x="52" y={y + 39} fontSize="13" fill={C.muted}>{calc}</text>
      <text x="246" y={y + 33} textAnchor="end" fontSize="13" fontWeight="900" fill={C.ink}>{value}</text>
      {i < 4 && <><line x1="48" y1={y + 52} x2="48" y2={y + 72} stroke={color}/><circle cx="48" cy={y + 72} r="2" fill={color}/></>}
    </g>; })}
    <text x="150" y="393" textAnchor="middle" fontSize="13" fontWeight="800" fill={step === 4 ? C.red : C.muted}>{step === 4 ? "상한 16에서 4만 선택" : "실제 점유율은 API로 확인한다"}</text>
  </svg>;
}

export function ResidencyBudgetViz() {
  return <StepViz steps={RESIDENCY_STEPS}>{step => <><ResidencyMobile step={step}/><ResidencyDesktop step={step}/></>}</StepViz>;
}

const QUEUE_STEPS = [
  { tabLabel: "도착 300건", label: "초당 평균 300건이 들어온다", body: "평균만 봐서는 한꺼번에 몰린 요청을 감당할지, 오래 기다리는 일이 생길지 알 수 없다." },
  { tabLabel: "처리 400건", label: "블록 네 개가 각각 초당 100건씩 처리하면 초당 400건이다", body: "4 × 100 = 400이므로 이용률은 300 ÷ 400 = 75%다." },
  { tabLabel: "동시 도착", label: "16칸 중 12칸이 찼을 때 6건이 오면 4건만 들어간다", body: "비어 있는 네 칸을 채우고 나머지 2건은 정해 둔 규칙에 따라 기다리게 하거나 거절하거나 일반 실행으로 넘긴다." },
  { tabLabel: "긴 대기 확인", label: "평균에 여유가 있어도 대기열 길이의 95백분위수와 최댓값, 거절 건수를 확인한다", body: "도착률이 처리율보다 작아야 한다는 조건은 장기 평균에 적용한다. 요청이 몰리거나 작업 크기와 자원 경쟁이 달라지면 결과도 달라진다." },
] as const;

function QueueDesktop({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 720 310" role="img" aria-label="평균 도착률과 처리 능력, 대기열에 남은 자리 계산">
    <rect x="48" y="52" width="150" height="70" rx="12" fill={`${C.blue}10`} stroke={C.blue}/><text x="123" y="79" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.blue}>도착</text><text x="123" y="104" textAnchor="middle" fontSize="14" fontWeight="900" fill={C.ink}>λ = 300/s</text>
    <line x1="208" y1="87" x2="262" y2="87" stroke={C.blue} strokeWidth="1.25"/><circle cx="262" cy="87" r="2.5" fill={C.blue}/>
    <rect x="270" y="40" width="180" height="94" rx="12" fill={step >= 1 ? `${C.violet}10` : "#f8fafc"} stroke={step >= 1 ? C.violet : C.line}/><text x="360" y="70" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.violet}>작업 블록</text><text x="360" y="96" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>4 × 100/s = 400/s</text><text x="360" y="117" textAnchor="middle" fontSize="13" fill={C.muted}>이용률 300÷400 = 75%</text>
    <line x1="458" y1="87" x2="512" y2="87" stroke={C.violet} strokeWidth="1.25"/><circle cx="512" cy="87" r="2.5" fill={C.violet}/>
    <rect x="520" y="52" width="150" height="70" rx="12" fill={`${C.teal}10`} stroke={C.teal}/><text x="595" y="79" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.teal}>처리 여유</text><text x="595" y="104" textAnchor="middle" fontSize="14" fontWeight="900" fill={C.ink}>100/s</text>
    <text x="54" y="174" fontSize="13" fontWeight="800" fill={C.muted}>대기열 16칸</text>
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={54 + i * 38} y="190" width="30" height="34" rx="5" fill={i < 12 ? `${C.amber}20` : step >= 2 ? `${C.red}12` : "#f8fafc"} stroke={i < 12 ? C.amber : i < 16 && step >= 2 ? C.red : C.line}/>) }
    {step >= 2 && <><path d="M510 250 H642" fill="none" stroke={C.red} strokeWidth="1.25"/><circle cx="642" cy="250" r="2.5" fill={C.red}/><text x="576" y="242" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.red}>4건 접수 · 2건 초과</text></>}
    <rect x="174" y="270" width="372" height="27" rx="8" fill={step === 3 ? `${C.red}0d` : "#f8fafc"} stroke={step === 3 ? C.red : C.line}/><text x="360" y="288" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["λ = 300/s", "Cμ = 400/s", "16칸이 찼을 때의 처리", "95백분위수와 최대 길이, 거절 건수"][step]}</text>
  </svg>;
}

function QueueMobile({ step }: { step: number }) {
  const rows = [["도착", "초당 300건"], ["처리 능력", "4×100 = 400/s"], ["이용률", "300÷400 = 75%"], ["동시 도착", "4건 접수 · 2건 초과"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 370" role="img" aria-label="대기열의 처리율과 한꺼번에 들어온 요청 수 계산">
    {rows.map(([a, b], i) => { const y = 16 + i * 70; const color = [C.blue, C.violet, C.teal, C.red][i]; return <g key={a} opacity={i <= step ? 1 : .3}><rect x="34" y={y} width="232" height="50" rx="9" fill={i === step ? `${color}12` : "#f8fafc"} stroke={i <= step ? color : C.line}/><text x="52" y={y + 20} fontSize="13" fontWeight="800" fill={color}>{a}</text><text x="246" y={y + 34} textAnchor="end" fontSize="13" fontWeight="800" fill={C.ink}>{b}</text>{i < 3 && <><line x1="48" y1={y + 50} x2="48" y2={y + 70} stroke={color}/><circle cx="48" cy={y + 70} r="2" fill={color}/></>}</g>; })}
    <rect x="36" y="314" width="228" height="39" rx="8" fill={`${[C.blue, C.violet, C.teal, C.red][step]}0d`} stroke={[C.blue, C.violet, C.teal, C.red][step]}/><text x="150" y="330" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{step === 3 ? "평균에 여유가 있어도 넘친다" : "블록 네 개의 예"}</text><text x="150" y="347" textAnchor="middle" fontSize="13" fill={C.muted}>대기, 거절, 일반 실행 중 선택</text>
  </svg>;
}

export function QueueBackpressureViz() {
  return <StepViz steps={QUEUE_STEPS}>{step => <><QueueMobile step={step}/><QueueDesktop step={step}/></>}</StepViz>;
}

const ASSIGN_STEPS = [
  { tabLabel: "작업 여덟 개", label: "블록 네 개가 [8, 1, 1, 1, 8, 1, 1, 1]ms짜리 작업을 맡는다", body: "긴 작업 두 개와 짧은 작업 여섯 개를 섞은 예다." },
  { tabLabel: "고정 16ms", label: "간격을 고정하면 긴 작업이 0번 블록에 몰려 16ms가 걸린다", body: "0번은 16ms, 나머지는 각 2ms씩 일한다. 가장 긴 시간을 평균 5.5ms로 나누면 약 2.91이다." },
  { tabLabel: "동적 9ms", label: "먼저 빈 블록이 다음 번호를 받으면 9ms가 걸린다", body: "작업 시간만 따진 예다. 원자 연산을 기다리고 대기열에서 꺼내는 시간은 빼고 셌다." },
  { tabLabel: "번호표 비용", label: "번호표에 0.05ms가 들면 1ms 작업의 5%, 8ms 작업의 0.625%다", body: "여덟 번에 든 시간은 모두 0.4ms다. 같은 주소를 두고 기다리거나 다른 일과 시간이 겹치는 정도는 실제 GPU에서 잰다." },
  { tabLabel: "선택", label: "여러 건씩 받거나 이웃의 일을 가져오면 공용 번호표는 줄지만 다른 비용이 든다", body: "작업 시간이 고르면 미리 나누고 차이가 크면 빈 곳에 준다. 짧고 불규칙하면 묶음이나 블록별 대기열도 후보로 잡아 전체 시간의 95백분위수로 비교한다." },
] as const;

const TASKS = [8, 1, 1, 1, 8, 1, 1, 1] as const;

function AssignmentDesktop({ step }: { step: number }) {
  const staticLoads = [16, 2, 2, 2];
  const dynamicLoads = [8, 9, 3, 2];
  const loads = step >= 2 ? dynamicLoads : staticLoads;
  const max = 16;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 350" role="img" aria-label="작업 시간이 다를 때 고정 배정과 동적 배정, 묶음과 이웃 대기열 방식 비교">
    <text x="44" y="36" fontSize="13" fontWeight="800" fill={C.muted}>작업 시간(ms)</text>
    {TASKS.map((value, i) => <g key={i}><rect x={44 + i * 78} y="50" width="62" height="42" rx="7" fill={value === 8 ? `${C.red}16` : `${C.blue}12`} stroke={value === 8 ? C.red : C.blue}/><text x={75 + i * 78} y="76" textAnchor="middle" fontSize="13" fontWeight="900" fill={value === 8 ? C.red : C.blue}>T{i} · {value}</text></g>)}
    <text x="44" y="130" fontSize="13" fontWeight="800" fill={C.muted}>{step >= 2 ? "빈 블록부터 다음 번호 배정" : "고정 간격으로 미리 배정"}</text>
    {loads.map((value, i) => { const y = 148 + i * 39; const color = value >= 8 ? C.red : [C.blue, C.amber, C.violet, C.teal][i]; return <g key={i}><text x="44" y={y + 18} fontSize="13" fontWeight="800" fill={C.ink}>W{i}</text><rect x="76" y={y} width={value / max * 500} height="24" rx="5" fill={`${color}22`} stroke={color}/><text x={86 + value / max * 500} y={y + 17} fontSize="13" fontWeight="800" fill={color}>{value}ms</text></g>; })}
    <rect x="154" y="316" width="412" height="27" rx="8" fill={`${[C.blue, C.red, C.teal, C.amber, C.violet][step]}0d`} stroke={[C.blue, C.red, C.teal, C.amber, C.violet][step]}/>
    <text x="360" y="334" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["긴 작업 두 개", "고정 16ms · 평균의 2.91배", "동적 9ms", "0.05ms / 1ms = 5%", "분포와 p95로 선택"][step]}</text>
  </svg>;
}

function AssignmentMobile({ step }: { step: number }) {
  const staticRows = [["W0", "T0 8 + T4 8", "16ms"], ["W1", "T1 + T5", "2ms"], ["W2", "T2 + T6", "2ms"], ["W3", "T3 + T7", "2ms"]] as const;
  const dynamicRows = [["W0", "T0", "8ms"], ["W1", "T1 + T4", "9ms"], ["W2", "T2 + T5 + T7", "3ms"], ["W3", "T3 + T6", "2ms"]] as const;
  const rows = step >= 2 ? dynamicRows : staticRows;
  return <svg className="block sm:!hidden" viewBox="0 0 300 390" role="img" aria-label="고정 배정과 빈 블록부터 배정할 때의 작업 시간 비교">
    <text x="34" y="28" fontSize="13" fontWeight="800" fill={C.muted}>작업 [8,1,1,1,8,1,1,1] ms</text>
    {rows.map(([worker, tasks, total], i) => { const y = 48 + i * 61; const color = Number(total.replace("ms", "")) >= 8 ? C.red : [C.blue, C.amber, C.violet, C.teal][i]; return <g key={worker}><rect x="34" y={y} width="232" height="44" rx="8" fill={`${color}0d`} stroke={color}/><text x="50" y={y + 18} fontSize="13" fontWeight="900" fill={color}>{worker}</text><text x="86" y={y + 19} fontSize="13" fill={C.muted}>{tasks}</text><text x="246" y={y + 33} textAnchor="end" fontSize="13" fontWeight="900" fill={C.ink}>{total}</text></g>; })}
    <rect x="35" y="306" width="230" height="56" rx="9" fill={`${[C.blue, C.red, C.teal, C.amber, C.violet][step]}0d`} stroke={[C.blue, C.red, C.teal, C.amber, C.violet][step]}/>
    <text x="150" y="328" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{step < 2 ? "고정 배정 16ms" : "동적 배정 9ms"}</text>
    <text x="150" y="347" textAnchor="middle" fontSize="13" fill={C.muted}>{step === 3 ? "번호표 0.05ms는 짧은 일의 5%" : step === 4 ? "묶음도 95백분위수로 확인" : "작업 시간만 센 예"}</text>
  </svg>;
}

export function WorkAssignmentViz() {
  return <StepViz steps={ASSIGN_STEPS}>{step => <><AssignmentMobile step={step}/><AssignmentDesktop step={step}/></>}</StepViz>;
}

const SHUTDOWN_STEPS = [
  { tabLabel: "입력 닫기", label: "새 작업을 막고 closed=true를 release로 공개한다", body: "모든 블록이 같은 종료 상태를 볼 수 있어야 한다. 종료 표시 한 개를 대기열에 넣으면 한 블록만 가져갈 수 있다." },
  { tabLabel: "대기열 비우기", label: "블록들은 이미 등록된 작업의 신호를 acquire로 읽고 끝까지 처리한다", body: "작업 기술자를 먼저 쓰고 준비 신호나 대기열 끝 위치를 release로 저장해야 내용보다 신호가 먼저 보이는 일을 막는다." },
  { tabLabel: "진행 중 0건", label: "대기열이 비고 처리 중인 작업도 없어질 때까지 완료나 취소를 기록한다", body: "꺼낸 순서와 끝나는 순서가 다를 수 있다. 작업별로 최종 상태를 남긴다." },
  { tabLabel: "종료 4/4", label: "네 블록 모두 종료를 알렸는지 확인한다", body: "종료 표시를 한 블록이 가져가도 다른 블록은 여전히 일을 기다릴 수 있다." },
  { tabLabel: "채택 기준", label: "각 작업이 한 번씩 처리됐는지, 긴 대기와 다른 스트림의 진행, 오류 시 종료까지 기존 방식과 비교한다", body: "실행 요청이 줄어도 오래 기다리는 일이 늘거나 끝낼 때 멈추면 기존 방식으로 돌린다." },
] as const;

function ShutdownDesktop({ step }: { step: number }) {
  const nodes = [["입력 닫기", "release", C.blue], ["대기열", "0건", C.amber], ["진행 중", "0건", C.violet], ["종료", "4 / 4", C.teal], ["채택", "또는 복귀", C.red]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 300" role="img" aria-label="상주 커널이 입력을 닫고 대기열을 비운 뒤 모든 블록이 끝나는 순서">
    {nodes.slice(0, -1).map((node, i) => <g key={node[0]} opacity={i < step ? 1 : .28}><line x1={144 + i * 140} y1="124" x2={192 + i * 140} y2="124" stroke={node[2]} strokeWidth="1.25"/><circle cx={192 + i * 140} cy="124" r="2.5" fill={node[2]}/></g>)}
    {nodes.map(([a, b, color], i) => { const x = 52 + i * 140; return <g key={a} opacity={i <= step ? 1 : .3}><rect x={x} y="82" width="92" height="84" rx="13" fill={i === step ? `${color}16` : "#f8fafc"} stroke={i <= step ? color : C.line}/><text x={x + 46} y="114" textAnchor="middle" fontSize="13" fontWeight="900" fill={color}>{a}</text><text x={x + 46} y="140" textAnchor="middle" fontSize="13" fill={C.muted}>{b}</text></g>; })}
    <path d="M98 166 v58 H518 v-58" fill="none" stroke={step >= 3 ? C.teal : C.line} strokeWidth="1.25"/><circle cx="518" cy="166" r="2.5" fill={step >= 3 ? C.teal : C.line}/><text x="308" y="244" textAnchor="middle" fontSize="13" fontWeight="800" fill={step >= 3 ? C.teal : C.muted}>입력 닫힘 · 대기 0건 · 진행 0건 · 종료 4개</text>
    <rect x="164" y="263" width="392" height="27" rx="8" fill={`${nodes[step][2]}0d`} stroke={nodes[step][2]}/><text x="360" y="281" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["새 작업 금지", "받은 일 처리", "결과나 취소 기록", "네 블록 종료 확인", "정답과 성능 확인"][step]}</text>
  </svg>;
}

function ShutdownMobile({ step }: { step: number }) {
  const rows = [["입력 닫기", "release로 알림"], ["대기열", "0건까지 처리"], ["진행 중", "전부 완료 또는 취소"], ["블록", "종료 4 / 4"], ["도입 판단", "채택하거나 복귀"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 410" role="img" aria-label="상주 커널의 종료 조건">
    {rows.map(([a, b], i) => { const y = 14 + i * 68; const color = [C.blue, C.amber, C.violet, C.teal, C.red][i]; return <g key={a} opacity={i <= step ? 1 : .3}><circle cx="54" cy={y + 24} r="20" fill={i === step ? `${color}16` : "#f8fafc"} stroke={i <= step ? color : C.line}/><text x="54" y={y + 28} textAnchor="middle" fontSize="13" fontWeight="900" fill={color}>{i + 1}</text><text x="91" y={y + 20} fontSize="13" fontWeight="800" fill={i === step ? color : C.ink}>{a}</text><text x="91" y={y + 39} fontSize="13" fill={C.muted}>{b}</text>{i < 4 && <><line x1="54" y1={y + 44} x2="54" y2={y + 72} stroke={color}/><circle cx="54" cy={y + 72} r="2" fill={color}/></>}</g>; })}
    <text x="150" y="388" textAnchor="middle" fontSize="13" fontWeight="800" fill={step === 4 ? C.red : C.muted}>{step === 4 ? "멈춤·누락·장기 대기 시 복귀" : "종료 신호 하나로는 부족"}</text>
  </svg>;
}

export function ShutdownReleaseViz() {
  return <StepViz steps={SHUTDOWN_STEPS}>{step => <><ShutdownMobile step={step}/><ShutdownDesktop step={step}/></>}</StepViz>;
}
