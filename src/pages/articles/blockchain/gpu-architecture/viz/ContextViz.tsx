import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    tabLabel: "호출 · 4,096블록",
    label: "CPU가 원소 1,048,576개를 계산할 SAXPY 커널을 호출한다",
    body: "블록당 스레드가 256개이면 1,048,576 ÷ 256 = 4,096개 블록이 필요하다. 그리드와 블록은 처리할 원소를 나누는 단위다. 어느 코어가 처리할지는 아직 정해지지 않았다.",
  },
  {
    tabLabel: "배치 · 1블록",
    label: "GPU가 블록 하나를 여유가 있는 SM에 배치한다",
    body: "실행을 마칠 때까지 블록은 그 SM의 레지스터와 필요한 공유 메모리를 쓴다. 스레드 256개는 32개씩 순서대로 묶여 워프 8개가 된다.",
  },
  {
    tabLabel: "읽기 · 워프 0",
    label: "첫 워프가 두 배열의 0번부터 31번까지 읽는다",
    body: "각 레인이 x와 기존 y에서 float형 값을 하나씩 읽으므로 32 × 4 × 2 = 256바이트다. 이를 모두 HBM에서 읽는다고 가정한다. 실제 HBM 전송량은 L1과 L2 캐시 적중 여부와 전송 단위에 따라 달라진다.",
  },
  {
    tabLabel: "FMA · 64 FLOP",
    label: "레지스터에 값이 도착하면 레인마다 y = a × x + y를 계산한다",
    body: "원소 32개에 곱셈과 덧셈을 한 번씩 하므로 연산량은 64 FLOP이다. 값이 늦게 도착하면 스케줄러는 같은 구역에서 명령을 내보낼 준비가 된 다른 워프를 고른다.",
  },
  {
    tabLabel: "저장 · 128 B",
    label: "워프가 결과 32개를 y에 쓴다",
    body: "쓰는 양은 32 × 4 = 128바이트다. 연산 집약도는 64 FLOP ÷ (256 + 128)바이트 = 1/6 FLOP/B다. 상수 a의 전송과 캐시 효과, 쓰기 정책은 따로 살핀다. 다른 워프도 각자 맡은 원소에 이 계산을 반복한다.",
  },
] as const;

const reached = (step: number, index: number) => step >= index;

function MobileTrace({ step }: { step: number }) {
  const rows = [
    ["CPU 호출", "N=1,048,576 · 블록 4,096개"],
    ["SM에 배치", "스레드 256개 · 워프 8개"],
    ["워프 0이 읽기", "x와 y · 256 B"],
    ["레지스터 연산", "레인 32개 · 64 FLOP"],
    ["워프 0이 쓰기", "y · 128 B"],
  ] as const;
  return <svg className="!block sm:!hidden" viewBox="0 0 340 410" role="img" aria-label="CPU의 호출부터 워프 하나가 값을 읽고 곱셈과 덧셈을 수행해 결과를 저장하기까지의 다섯 단계">
    {rows.slice(0,-1).map((_,i)=><g key={i}><line x1="170" y1={70+i*77} x2="170" y2={87+i*77} stroke={reached(step,i+1)?"var(--primary)":"var(--border)"} strokeWidth="1.2"/><polygon points={`166,83 ${174},83 170,89`} fill={reached(step,i+1)?"var(--primary)":"var(--muted-foreground)"}/></g>)}
    {rows.map(([title,detail],i)=><g key={title} opacity={step<i?0.48:1}>
      <rect x="20" y={12+i*77} width="300" height="58" rx="12" fill={step===i?"var(--accent)":"var(--card)"} stroke={step===i?"var(--primary)":"var(--border)"} strokeWidth="1.2"/>
      <circle cx="45" cy={41+i*77} r="13" fill={reached(step,i)?"var(--primary)":"var(--muted)"}/>
      <text x="45" y={45+i*77} textAnchor="middle" fontSize="10" fontWeight="800" fill={reached(step,i)?"var(--primary-foreground)":"var(--muted-foreground)"}>{i+1}</text>
      <text x="69" y={35+i*77} fontSize="12" fontWeight="800" fill="var(--foreground)">{title}</text>
      <text x="69" y={53+i*77} fontSize="10" fill="var(--muted-foreground)">{detail}</text>
    </g>)}
  </svg>;
}

function DesktopTrace({ step }: { step: number }) {
  const nodes = [
    ["CPU", "커널 호출", "블록 4,096개"],
    ["SM", "블록 배치", "워프 8개"],
    ["워프 0", "x와 y 읽기", "256 B"],
    ["레지스터", "FMA 32회", "64 FLOP"],
    ["메모리", "y 쓰기", "128 B"],
  ] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 820 286" role="img" aria-label="CPU의 호출부터 워프 하나가 값을 읽고 곱셈과 덧셈을 수행해 결과를 저장하기까지의 다섯 단계">
    <rect x="15" y="30" width="143" height="194" rx="17" fill="var(--muted)" stroke="var(--border)" opacity="0.55"/>
    <text x="86" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--muted-foreground)">HOST</text>
    <rect x="174" y="30" width="631" height="194" rx="17" fill="var(--muted)" stroke="var(--border)" opacity="0.55"/>
    <text x="489" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--muted-foreground)">GPU · 워프 하나의 실행 경로</text>
    {nodes.slice(0,-1).map((_,i)=><g key={i}><line x1={149+i*159} y1="130" x2={171+i*159} y2="130" stroke={reached(step,i+1)?"var(--primary)":"var(--border)"} strokeWidth="1.2"/><polygon points={`${167+i*159},126 ${175+i*159},130 ${167+i*159},134`} fill={reached(step,i+1)?"var(--primary)":"var(--muted-foreground)"}/></g>)}
    {nodes.map(([title,action,value],i)=>{
      const x=25+i*159;
      return <g key={title} opacity={step<i?0.45:1}>
        <rect x={x} y="76" width="124" height="108" rx="14" fill={step===i?"var(--accent)":"var(--card)"} stroke={step===i?"var(--primary)":"var(--border)"} strokeWidth="1.2"/>
        {i===2&&[0,1,2,3,4,5,6,7].map(l=><circle key={l} cx={x+28+l*10} cy="101" r="3.2" fill="var(--primary)"/>)}
        {i===3&&<text x={x+62} y="105" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--primary)">a×x+y</text>}
        {i!==2&&i!==3&&<rect x={x+36} y="92" width="52" height="18" rx="4" fill="var(--accent)"/>}
        <text x={x+62} y="133" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--foreground)">{title}</text>
        <text x={x+62} y="151" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">{action}</text>
        <text x={x+62} y="169" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--foreground)">{value}</text>
        <circle cx={x+111} cy="88" r="10" fill={reached(step,i)?"var(--primary)":"var(--muted)"}/>
        <text x={x+111} y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={reached(step,i)?"var(--primary-foreground)":"var(--muted-foreground)"}>{i+1}</text>
      </g>;
    })}
    <rect x="238" y="233" width="344" height="38" rx="10" fill="var(--background)" stroke="var(--border)"/>
    <text x="410" y="256" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--foreground)">64 FLOP ÷ 384 B = 1/6 FLOP/B · 캐시 미스 가정</text>
  </svg>;
}

export default function ContextViz() {
  return <StepViz steps={STEPS}>{step=><><MobileTrace step={step}/><DesktopTrace step={step}/></>}</StepViz>;
}
