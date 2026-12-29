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

const STEPS = [
  {
    tabLabel: "목표 · C₀₀=42",
    label: "먼저 계산할 값 C₀₀를 정한다",
    body: "A₀₀=2, A₀₁=3, B₀₀=5, B₁₀=7, D₀₀=11이라면 C₀₀=11+2×5+3×7=42다. 출력 고정 방식(OS)과 가중치 고정 방식(WS)은 같은 계산을 하되 한 칸에 남겨 두는 값이 다르다.",
  },
  {
    tabLabel: "MAC · 11+2×5",
    label: "MacUnit은 두 수를 곱해 중간 합에 더한다",
    body: "in_a=2, in_b=5, in_c=11을 넣으면 out_d=21이다. 이 식은 조합 논리를 나타낸다. 신호가 언제 도착하고 어느 단계에 레지스터가 있는지는 주변 구성까지 확인해야 한다.",
  },
  {
    tabLabel: "OS · 11→42",
    label: "출력 고정 방식은 C₀₀의 중간 합을 같은 레지스터에 둔다",
    body: "D₀₀=11을 미리 넣고 2와 5, 3과 7을 차례로 받아 11에서 21로, 다시 42로 늘린다. propagate의 선택이 바뀌면 이 값을 out_c로 보낸다. 여기서는 shift=0이다.",
  },
  {
    tabLabel: "WS · 가중치 5",
    label: "가중치 고정 방식은 B₀₀=5를 여러 출력 행에 쓴다",
    body: "0행에서는 중간 합 11에 2×5를 더해 21을 얻는다. 1행에서는 13에 4×5를 더해 33을 얻는다. out_b로 이 값을 보내면 다음 칸에서 다른 가중치를 곱한 항을 더할 수 있다.",
  },
  {
    tabLabel: "경계 · c1↔c2",
    label: "propagate가 바뀌면 c1과 c2가 역할을 바꾼다",
    body: "c1의 값 42를 내보내는 동안 c2에서 다음 출력을 계산한다. prop이 직전의 유효한 값과 달라진 첫 유효 사이클에 flip이 켜진다. 이 예에서는 shift=0이므로 42가 그대로 나간다.",
  },
] as const;

function Arrow({ x1, y1, x2, y2, color = C.blue }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const tip = Math.hypot(x2 - x1, y2 - y1);
  return <g transform={`translate(${x1} ${y1}) rotate(${angle * 180 / Math.PI})`}>
    <line x1={0} y1={0} x2={tip - 8} y2={0} stroke={color} strokeWidth="1.2" />
    <polygon points={`${tip - 8},-4 ${tip - 8},4 ${tip},0`} fill={color} />
  </g>;
}

function Box({ x, y, w, h, title, detail, color = C.line }: { x: number; y: number; w: number; h: number; title: string; detail?: string; color?: string }) {
  return <g><rect x={x} y={y} width={w} height={h} rx="10" fill={`${color}10`} stroke={color}/><text x={x+w/2} y={y+24} textAnchor="middle" fontSize="12" fontWeight="700" fill={color===C.line?C.ink:color}>{title}</text>{detail&&<text x={x+w/2} y={y+43} textAnchor="middle" fontSize="10" fill={C.muted}>{detail}</text>}</g>;
}

function Desktop({ step }: { step: number }) {
  return <svg className="!hidden sm:!block" viewBox="0 0 700 330" role="img" aria-label="제미니의 한 칸에서 출력 고정과 가중치 고정으로 계산한 C₀₀">
    {step===0&&<g>
      <text x="350" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>C = A×B + D에서 C₀₀ 한 칸을 계산한다</text>
      <Box x={34} y={72} w={150} h={74} title="A의 0번 행" detail="[2, 3]" color={C.blue}/>
      <Box x={274} y={72} w={150} h={74} title="B의 0번 열" detail="[5, 7]" color={C.teal}/>
      <Box x={514} y={72} w={150} h={74} title="초기값 D₀₀" detail="11" color={C.amber}/>
      <Arrow x1={184} y1={109} x2={274} y2={109}/><Arrow x1={424} y1={109} x2={514} y2={109} color={C.teal}/>
      <rect x="124" y="205" width="452" height="70" rx="12" fill={`${C.violet}0d`} stroke={C.violet}/>
      <text x="350" y="232" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.violet}>11 + 2×5 + 3×7 = 42</text>
      <text x="350" y="256" textAnchor="middle" fontSize="11" fill={C.muted}>OS는 중간 합을 남긴다. WS는 가중치 5와 7을 남긴다.</text>
    </g>}
    {step===1&&<g>
      <text x="350" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>MacUnit · out_d = in_c + in_a × in_b</text>
      <Box x={30} y={100} w={112} h={62} title="in_a" detail="2 · 입력" color={C.blue}/>
      <Box x={30} y={198} w={112} h={62} title="in_b" detail="5 · 가중치" color={C.teal}/>
      <Box x={30} y={2} w={112} h={62} title="in_c" detail="11 · 중간 합" color={C.amber}/>
      <Arrow x1={142} y1={33} x2={262} y2={116} color={C.amber}/><Arrow x1={142} y1={131} x2={262} y2={145}/><Arrow x1={142} y1={229} x2={262} y2={174} color={C.teal}/>
      <Box x={262} y={98} w={176} h={94} title="MacUnit" detail="11 + 2×5" color={C.violet}/>
      <Arrow x1={438} y1={145} x2={538} y2={145} color={C.violet}/>
      <Box x={538} y={114} w={132} h={62} title="out_d" detail="21" color={C.red}/>
      <text x="350" y="292" textAnchor="middle" fontSize="11" fill={C.muted}>두 방식이 MacUnit 하나를 서로 다른 배선으로 쓴다.</text>
    </g>}
    {step===2&&<g>
      <text x="350" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>OS에서는 C₀₀의 중간 합이 한 칸에 남는다</text>
      <Box x={28} y={90} w={116} h={64} title="초기값 D₀₀" detail="c1 = 11" color={C.amber}/>
      <Arrow x1={144} y1={122} x2={190} y2={122} color={C.amber}/>
      <Box x={190} y={90} w={132} h={64} title="첫째 항" detail="11 + 2×5 = 21" color={C.blue}/>
      <Arrow x1={322} y1={122} x2={368} y2={122}/>
      <Box x={368} y={90} w={132} h={64} title="둘째 항" detail="21 + 3×7 = 42" color={C.violet}/>
      <Arrow x1={500} y1={122} x2={546} y2={122} color={C.violet}/>
      <Box x={546} y={90} w={126} h={64} title="out_c" detail="42 · shift=0" color={C.red}/>
      <Box x={190} y={206} w={310} h={58} title="c2에는 다음 출력의 초기값 D를 넣는다" detail="c1은 누적하고 c2는 값을 내보낸 뒤 다음 값을 받는다" color={C.teal}/>
      <text x="350" y="300" textAnchor="middle" fontSize="11" fill={C.muted}>A와 B가 지나가는 동안 C₀₀의 중간 합은 c1에 남는다.</text>
    </g>}
    {step===3&&<g>
      <text x="350" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>WS에서는 가중치 B₀₀=5를 남기고 다른 출력 행을 받는다</text>
      <Box x={280} y={58} w={140} h={62} title="c1 · 가중치" detail="B₀₀ = 5 고정" color={C.teal}/>
      <Arrow x1={350} y1={120} x2={350} y2={165} color={C.teal}/>
      <Box x={262} y={165} w={176} h={70} title="MacUnit" detail="a × 5 + 중간 합" color={C.violet}/>
      <Box x={18} y={150} w={170} h={62} title="출력 0행" detail="a=2, 중간 합=11" color={C.blue}/>
      <Arrow x1={188} y1={181} x2={262} y2={181}/>
      <Box x={18} y={240} w={170} h={62} title="출력 1행" detail="a=4, 중간 합=13" color={C.blue}/>
      <Arrow x1={188} y1={271} x2={262} y2={218}/>
      <Arrow x1={438} y1={181} x2={520} y2={181} color={C.violet}/>
      <Box x={520} y={145} w={162} h={82} title="out_b" detail="21 · 33 → 다음 PE" color={C.red}/>
      <text x="350" y="318" textAnchor="middle" fontSize="11" fill={C.muted}>위에서 받은 중간 합 b는 in_c에 연결한다.</text>
    </g>}
    {step===4&&<g>
      <text x="350" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>OS 경계 · prop이 0→1로 바뀐 첫 유효 사이클</text>
      <text x="168" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink}>prop=0 · 직전 구간</text>
      <Box x={68} y={100} w={200} h={64} title="c1 · 누적" detail="C₀₀ = 42 완성" color={C.violet}/>
      <Box x={68} y={206} w={200} h={64} title="c2 · 준비" detail="다음 D를 준비" color={C.teal}/>
      <Arrow x1={268} y1={132} x2={432} y2={132} color={C.red}/>
      <text x="350" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.red}>flip=1</text>
      <text x="350" y="148" textAnchor="middle" fontSize="10" fill={C.muted}>shift=0으로 둔다</text>
      <text x="532" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink}>prop=1 · 새 구간</text>
      <Box x={432} y={100} w={200} h={64} title="c1 · 출력" detail="out_c = 42" color={C.red}/>
      <Box x={432} y={206} w={200} h={64} title="c2 · 누적" detail="다음 C를 누적" color={C.blue}/>
      <text x="350" y="306" textAnchor="middle" fontSize="11" fill={C.muted}>두 레지스터는 prop이 바뀔 때 역할을 바꾼다.</text>
    </g>}
  </svg>;
}

function Mobile({ step }: { step: number }) {
  const common = <text x="150" y="462" textAnchor="middle" fontSize="10" fill={C.muted}>PE 한 칸의 신호를 따라가는 그림</text>;
  return <svg className="block sm:!hidden" viewBox="0 0 300 478" role="img" aria-label="모바일용 제미니 처리 요소의 두 가지 계산 방식">
    {step===0&&<g>
      <text x="150" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>C₀₀ 한 칸을 계산한다</text>
      <Box x={30} y={58} w={240} h={62} title="A의 0번 행" detail="[2, 3]" color={C.blue}/><Arrow x1={150} y1={120} x2={150} y2={158}/>
      <Box x={30} y={158} w={240} h={62} title="B의 0번 열" detail="[5, 7]" color={C.teal}/><Arrow x1={62} y1={120} x2={62} y2={270} color={C.amber}/><Arrow x1={238} y1={120} x2={238} y2={270} color={C.blue}/><Arrow x1={150} y1={220} x2={150} y2={258} color={C.teal}/>
      <Box x={30} y={258} w={240} h={62} title="초기값 D₀₀" detail="11" color={C.amber}/>
      <rect x="30" y="358" width="240" height="62" rx="10" fill={`${C.violet}10`} stroke={C.violet}/><text x="150" y="386" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.violet}>11 + 2×5 + 3×7</text><text x="150" y="407" textAnchor="middle" fontSize="11" fill={C.ink}>= 42</text>
    </g>}
    {step===1&&<g>
      <text x="150" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>MacUnit 입력 세 개</text>
      <Box x={28} y={58} w={112} h={62} title="in_c" detail="11 · 중간 합" color={C.amber}/><Box x={160} y={58} w={112} h={62} title="in_a" detail="2 · 입력" color={C.blue}/>
      <Box x={94} y={158} w={112} h={62} title="in_b" detail="5 · 가중치" color={C.teal}/><Arrow x1={62} y1={120} x2={62} y2={270} color={C.amber}/><Arrow x1={238} y1={120} x2={238} y2={270} color={C.blue}/><Arrow x1={150} y1={220} x2={150} y2={270} color={C.teal}/>
      <Box x={55} y={270} w={190} h={74} title="MacUnit" detail="11 + 2×5" color={C.violet}/><Arrow x1={150} y1={344} x2={150} y2={382} color={C.violet}/><Box x={94} y={382} w={112} h={62} title="out_d" detail="21" color={C.red}/>
    </g>}
    {step===2&&<g>
      <text x="150" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>OS · 중간 합을 남긴다</text>
      <Box x={30} y={58} w={240} h={62} title="초기값" detail="c1 = D₀₀ = 11" color={C.amber}/><Arrow x1={150} y1={120} x2={150} y2={150} color={C.amber}/>
      <Box x={30} y={150} w={240} h={62} title="첫째 항" detail="11 + 2×5 = 21" color={C.blue}/><Arrow x1={150} y1={212} x2={150} y2={242}/>
      <Box x={30} y={242} w={240} h={62} title="둘째 항" detail="21 + 3×7 = 42" color={C.violet}/><Arrow x1={150} y1={304} x2={150} y2={334} color={C.violet}/>
      <Box x={30} y={334} w={240} h={62} title="prop 변경 · shift=0" detail="out_c = 42" color={C.red}/><text x="150" y="430" textAnchor="middle" fontSize="10" fill={C.teal}>그동안 c2는 다음 D를 받는다</text>
    </g>}
    {step===3&&<g>
      <text x="150" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>WS · 가중치 5를 남긴다</text>
      <Box x={60} y={58} w={180} h={62} title="c1 = B₀₀" detail="가중치 5" color={C.teal}/><Arrow x1={150} y1={120} x2={150} y2={158} color={C.teal}/>
      <Box x={40} y={158} w={220} h={74} title="0행" detail="a=2, 중간 합=11 → 21" color={C.blue}/><Arrow x1={150} y1={232} x2={150} y2={270}/>
      <Box x={40} y={270} w={220} h={74} title="1행" detail="a=4, 중간 합=13 → 33" color={C.blue}/><Arrow x1={150} y1={344} x2={150} y2={382} color={C.violet}/><Box x={60} y={382} w={180} h={62} title="out_b" detail="다음 PE로 계속" color={C.red}/>
    </g>}
    {step===4&&<g>
      <text x="150" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>prop 0→1 · 경계 한 번</text>
      <Box x={30} y={58} w={240} h={62} title="직전 · c1에 누적" detail="C₀₀ = 42" color={C.violet}/><Arrow x1={150} y1={120} x2={150} y2={158} color={C.red}/>
      <Box x={30} y={158} w={240} h={62} title="flip = 1" detail="여기서는 shift=0" color={C.red}/><Arrow x1={62} y1={120} x2={62} y2={270} color={C.amber}/><Arrow x1={238} y1={120} x2={238} y2={270} color={C.blue}/><Arrow x1={150} y1={220} x2={150} y2={258} color={C.red}/>
      <Box x={30} y={258} w={240} h={62} title="c1 · 출력" detail="out_c = 42" color={C.red}/><Arrow x1={150} y1={320} x2={150} y2={358} color={C.teal}/>
      <Box x={30} y={358} w={240} h={62} title="c2 · 누적" detail="다음 C 누적 시작" color={C.blue}/><text x="150" y="444" textAnchor="middle" fontSize="10" fill={C.muted}>prop이 바뀔 때 역할을 바꾼다</text>
    </g>}
    {common}
  </svg>;
}

export default function GemminiPeMacDataflowViz() {
  return <StepViz steps={STEPS}>{step => <><Mobile step={step}/><Desktop step={step}/></>}</StepViz>;
}
