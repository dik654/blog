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

const tint = (color: string, alpha = "16") => color + alpha;

const OVERVIEW = [
  { tabLabel: "행렬 크기", label: "M과 N, K를 512, 640, 256으로 잡는다", body: "계산과 일 배정에 같은 크기를 적용한다. 속도는 따로 재야 한다." },
  { tabLabel: "출력 타일", label: "128 × 128씩 나누면 20개다", body: "M 방향은 512 ÷ 128 = 4개, N 방향은 640 ÷ 128 = 5개다. 깊이는 64씩 잘라 256 ÷ 64 = 4번 반복한다." },
  { tabLabel: "한 타일", label: "CollectiveMma가 K를 따라 네 번 반복한다", body: "계산하면서 다음 입력을 미리 옮긴다. CollectiveEpilogue는 누산값에 후처리를 적용하고 결과를 쓴다." },
  { tabLabel: "일 배정", label: "블록 8개에 타일 20개의 일을 나눈다", body: "정적 배정에서는 블록이 다음 타일 번호를 직접 구한다. Stream-K에서는 K의 반복 80회를 나눈다." },
  { tabLabel: "속도 측정", label: "입력 크기를 고정하고 후보를 비교한다", body: "단계 수와 클러스터 모양, 배정 방식과 방문 순서를 바꿔 본다. 식으로 비용을 따진 뒤 실제로 시간을 잰다." },
] as const;

function OverviewDesktop({ step }: { step: number }) {
  const nodes = [["행렬", "512×640×256", C.blue], ["타일", "4×5 · K 4회", C.amber], ["계산", "누산과 저장", C.violet], ["배정", "블록 8개", C.teal], ["측정", "같은 크기", C.red]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 300" role="img" aria-label="행렬을 타일 20개로 나눠 블록 8개에 배정하고 실행 시간을 비교하는 순서">
    {nodes.slice(0, -1).map((n, i) => <g key={n[0]} opacity={i < step ? 1 : .28}><line x1={150 + i * 142} y1="126" x2={184 + i * 142} y2="126" stroke={n[2]} strokeWidth="1.25"/><circle cx={184 + i * 142} cy="126" r="2.5" fill={n[2]}/></g>)}
    {nodes.map(([a, b, color], i) => { const x = 42 + i * 142; return <g key={a} opacity={i <= step ? 1 : .3}><rect x={x} y="84" width="108" height="84" rx="14" fill={i === step ? tint(color) : "#f8fafc"} stroke={i <= step ? color : C.line}/><text x={x + 54} y="116" textAnchor="middle" fontSize="13" fontWeight="900" fill={color}>{a}</text><text x={x + 54} y="142" textAnchor="middle" fontSize="13" fill={C.muted}>{b}</text></g>; })}
    <rect x="136" y="220" width="448" height="34" rx="9" fill={tint(nodes[step][2], "0d")} stroke={nodes[step][2]}/><text x="360" y="241" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["입력 크기 고정", "타일 20개와 K 반복 80회", "타일 하나를 계산하는 순서", "블록마다 타일을 배정", "후보를 같은 조건에서 측정"][step]}</text>
  </svg>;
}

function OverviewMobile({ step }: { step: number }) {
  const rows = [["행렬", "512×640×256"], ["타일", "4×5 · K 4회"], ["계산", "누산과 저장"], ["배정", "블록 8개"], ["측정", "같은 크기"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 405" role="img" aria-label="행렬곱을 나누고 실행하는 다섯 단계">
    {rows.map(([a, b], i) => { const y = 14 + i * 69; const color = [C.blue,C.amber,C.violet,C.teal,C.red][i]; return <g key={a} opacity={i <= step ? 1 : .3}><circle cx="55" cy={y + 24} r="20" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/><text x="55" y={y+28} textAnchor="middle" fontSize="13" fontWeight="900" fill={color}>{i+1}</text><text x="92" y={y+20} fontSize="13" fontWeight="800" fill={i===step?color:C.ink}>{a}</text><text x="92" y={y+39} fontSize="13" fill={C.muted}>{b}</text>{i<4&&<><line x1="55" y1={y+46} x2="55" y2={y+65} stroke={color}/><circle cx="55" cy={y+65} r="2" fill={color}/></>}</g>; })}
    <text x="150" y="388" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>같은 행렬로 배정 방식과 속도를 비교한다</text>
  </svg>;
}

export function CutlassOverviewViz() {
  return <StepViz steps={OVERVIEW}>{step => <><OverviewMobile step={step}/><OverviewDesktop step={step}/></>}</StepViz>;
}

const COLLECTIVE = [
  { tabLabel: "배정", label: "스케줄러가 0번 블록에 타일 (0,0)을 준다", body: "컬렉티브는 배정받은 타일의 계산을 맡는다." },
  { tabLabel: "입력 복사", label: "복사를 맡은 워프가 A와 B를 각각 16KiB씩 요청한다", body: "128 × 64 × 2바이트를 다음 버퍼에 담는다. DispatchPolicy가 TMA 요청과 배리어 신호를 주고받을 순서를 정한다." },
  { tabLabel: "네 번 계산", label: "계산을 맡은 워프 그룹이 입력 네 벌을 차례로 받아 더한다", body: "K가 256이고 한 번에 64씩 계산하므로 주 반복문을 네 번 돈다." },
  { tabLabel: "결과 쓰기", label: "CollectiveEpilogue가 결과 D를 쓴다", body: "주 반복문이 건넨 누산 텐서에 편향을 더하거나 활성화 함수를 적용할 수 있다." },
  { tabLabel: "다음 타일", label: "0번 블록이 0번에서 8번, 이어서 16번으로 간다", body: "블록이 8개라서 현재 번호에 8을 더해 다음 타일을 찾는다." },
] as const;

function CollectiveDesktop({ step }: { step: number }) {
  const nodes = [["타일 (0,0)",C.blue],["입력 한 벌",C.amber],["K 반복 4회",C.violet],["결과 D",C.teal],["idx + 8",C.red]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 300" role="img" aria-label="타일을 배정받아 계산하고 D에 쓴 뒤 다음 번호를 찾는 과정">
    {nodes.slice(0,-1).map((n,i)=><g key={n[0]} opacity={i<step?1:.28}><line x1={(i===2?141:146)+i*138} y1="126" x2={(i===1?189:184)+i*138} y2="126" stroke={n[1]} strokeWidth="1.25"/><circle cx={(i===1?189:184)+i*138} cy="126" r="2.5" fill={n[1]}/></g>)}
    {nodes.map(([label,color],i)=>{const x=46+i*138;return <g key={label} opacity={i<=step?1:.3}>{i===2?<circle cx={x+50} cy="126" r="45" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/>:<rect x={x} y="86" width="100" height="80" rx="13" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/>}<text x={x+50} y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill={i===step?color:C.ink}>{label}</text></g>})}
    <rect x="134" y="218" width="452" height="38" rx="9" fill={tint(nodes[step][1],"0d")} stroke={nodes[step][1]}/><text x="360" y="241" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["스케줄러가 타일을 고른다","복사 워프가 다음 입력을 요청한다","계산 워프 그룹이 누산한다","에필로그가 결과를 쓴다","현재 번호에 8을 더한다"][step]}</text>
  </svg>;
}

function CollectiveMobile({step}:{step:number}) {
  const rows=[["타일","(0,0)"],["한 벌","A와 B 각 16KiB"],["주 반복문","K를 따라 네 번"],["에필로그","누산값 → D"],["다음 번호","0 → 8 → 16"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 395" role="img" aria-label="한 타일에서 입력 복사와 누산, 결과 저장의 순서">{rows.map(([a,b],i)=>{const y=14+i*67,color=[C.blue,C.amber,C.violet,C.teal,C.red][i];return <g key={a} opacity={i<=step?1:.3}><rect x="38" y={y} width="224" height="46" rx="9" fill={i===step?tint(color,"14"):"#f8fafc"} stroke={i<=step?color:C.line}/><text x="54" y={y+19} fontSize="13" fontWeight="900" fill={color}>{a}</text><text x="242" y={y+32} textAnchor="end" fontSize="13" fontWeight="800" fill={C.ink}>{b}</text>{i<4&&<><line x1="52" y1={y+49} x2="52" y2={y+63} stroke={color}/><circle cx="52" cy={y+63} r="2" fill={color}/></>}</g>})}<text x="150" y="374" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>결과를 쓰고 다음 타일을 찾는다</text></svg>;
}

export function CollectiveTraceViz(){return <StepViz steps={COLLECTIVE}>{step=><><CollectiveMobile step={step}/><CollectiveDesktop step={step}/></>}</StepViz>}

const STAGES=[
  {tabLabel:"A 입력",label:"A 조각은 128 × 64 × 2바이트로 16KiB다",body:"행과 깊이의 크기를 곱해 원소 수를 구하고 BF16의 2바이트를 곱한다."},
  {tabLabel:"B 입력",label:"B 조각은 64 × 128 × 2바이트로 16KiB다",body:"두 조각을 더하면 한 벌에 32KiB다. 배리어와 정렬에 쓸 공간은 따로 둔다."},
  {tabLabel:"세 벌",label:"버퍼 세 벌은 32 × 3 = 96KiB다",body:"복사를 최대 두 벌 앞서 요청할 수 있다. 실제로 계산과 얼마나 겹칠지는 실행 순서와 K의 길이에 달렸다."},
  {tabLabel:"네 벌",label:"버퍼 네 벌은 32 × 4 = 128KiB다",body:"H100의 블록당 상한 227KiB 안에서 에필로그와 정렬, 배리어 공간까지 확보한다."},
  {tabLabel:"선택",label:"한 블록에 버퍼를 늘리면 함께 머물 블록 수가 줄 수 있다",body:"네 번 도는 동안 처음 채우고 끝에 비우는 시간까지 재서 대기 시간을 얼마나 줄였는지 확인한다."},
] as const;

function StageDesktop({step}:{step:number}) {
  const vals=[16,16,96,128] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 310" role="img" aria-label="버퍼를 세 벌, 네 벌 둘 때 필요한 공유 메모리 크기">
    <rect x="70" y="44" width="580" height="38" rx="8" fill="#f8fafc" stroke={C.line}/><rect x="70" y="44" width={580*128/227} height="38" rx="8" fill={tint(C.violet,"18")} stroke={C.violet}/><text x="360" y="68" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>H100 블록당 227KiB 중 입력 네 벌은 128KiB</text>
    {vals.map((v,i)=>{const x=58+i*166,color=[C.blue,C.amber,C.teal,C.violet][i];return <g key={i} opacity={i<=Math.min(step,3)?1:.3}><rect x={x} y="124" width="136" height="92" rx="12" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/><text x={x+68} y="154" textAnchor="middle" fontSize="13" fontWeight="900" fill={color}>{["A 조각","B 조각","세 벌","네 벌"][i]}</text><text x={x+68} y="188" textAnchor="middle" fontSize="15" fontWeight="900" fill={C.ink}>{v}KiB</text></g>})}
    <rect x="174" y="252" width="372" height="32" rx="8" fill={step===4?tint(C.red,"0d"):"#f8fafc"} stroke={step===4?C.red:C.line}/><text x="360" y="272" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{step===4?"점유율과 K 반복 네 번의 시간을 함께 잰다":"한 벌은 16 + 16 = 32KiB"}</text>
  </svg>;
}

function StageMobile({step}:{step:number}) {
  const rows=[["A","128×64×2B","16KiB"],["B","64×128×2B","16KiB"],["세 벌","32KiB × 3","96KiB"],["네 벌","32KiB × 4","128KiB"],["시간 비교","세 벌과 네 벌","K 반복 4회"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 405" role="img" aria-label="입력 한 벌과 세 벌, 네 벌을 둘 때 필요한 용량">{rows.map(([a,b,v],i)=>{const y=12+i*69,color=[C.blue,C.amber,C.teal,C.violet,C.red][i];return <g key={a} opacity={i<=step?1:.3}><rect x="36" y={y} width="228" height="50" rx="9" fill={i===step?tint(color,"12"):"#f8fafc"} stroke={i<=step?color:C.line}/><text x="52" y={y+19} fontSize="13" fontWeight="900" fill={color}>{a}</text><text x="52" y={y+38} fontSize="13" fill={C.muted}>{b}</text><text x="244" y={y+31} textAnchor="end" fontSize="13" fontWeight="900" fill={C.ink}>{v}</text></g>})}<text x="150" y="382" textAnchor="middle" fontSize="13" fontWeight="800" fill={step===4?C.red:C.muted}>{step===4?"어느 쪽이 빠른지 직접 잰다":"H100의 227KiB 중 예약분을 뺀다"}</text></svg>;
}

export function StageBudgetViz(){return <StepViz steps={STAGES}>{step=><><StageMobile step={step}/><StageDesktop step={step}/></>}</StepViz>}

const SCHEDULER=[
  {tabLabel:"타일 번호",label:"4 × 5 격자에 0번부터 19번까지 붙인다",body:"방문 방향과 타일 번호를 묶는 크기에 따라 번호를 (m,n)으로 푸는 순서가 달라진다. 공유 메모리 주소는 그대로다."},
  {tabLabel:"첫 차례",label:"0~7번 블록이 0~7번 타일을 맡는다",body:"여기서는 한 블록이 한 번에 타일 하나씩 맡는다고 가정한다."},
  {tabLabel:"둘째 차례",label:"각자 8을 더해 8~15번 타일을 맡는다",body:"0번 블록은 0번을 마치고 8번으로 간다. 그다음은 16번이다."},
  {tabLabel:"셋째 차례",label:"16~19번만 남아서 블록 네 개가 쉰다",body:"3 × 8 = 24자리 중 20자리를 쓴다. 약 83.3%가 차고 16.7%가 빈다."},
  {tabLabel:"다시 나누기",label:"타일 수는 그대로 두고 K 반복 80회를 나눠 본다",body:"Stream-K로 빈자리를 줄일 수 있다. 여러 블록이 나눠 계산한 부분합을 다시 합치는 비용도 든다."},
] as const;

function SchedulerDesktop({step}:{step:number}) {
  return <svg className="!hidden sm:!block" viewBox="0 0 720 330" role="img" aria-label="출력 타일 20개를 8개씩 세 차례로 나눠 배정하는 과정">
    {Array.from({length:8},(_,w)=><text key={w} x="42" y={62+w*28} fontSize="13" fontWeight="800" fill={C.muted}>W{w}</text>)}
    {Array.from({length:3},(_,wave)=>Array.from({length:8},(_,w)=>{const tile=wave*8+w;const active=wave<=Math.min(step-1,2)&&step>0;const exists=tile<20;const x=78+wave*188,y=44+w*28;return <g key={wave+"-"+w} opacity={active?1:.24}><rect x={x} y={y} width="156" height="20" rx="4" fill={exists?tint([C.blue,C.violet,C.teal][wave],"18"):"#f8fafc"} stroke={exists?[C.blue,C.violet,C.teal][wave]:C.line} strokeDasharray={exists?undefined:"3 2"}/>{exists&&<text x={x+8} y={y+14} fontSize="13" fontWeight="800" fill={C.ink}>t{tile}</text>}</g>}))}
    <text x="156" y="294" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.blue}>첫 차례</text><text x="344" y="294" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.violet}>둘째 차례</text><text x="532" y="294" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.teal}>셋째 차례 · 네 자리 빔</text>
    <text x="360" y="318" textAnchor="middle" fontSize="13" fontWeight="900" fill={step>=3?C.red:C.muted}>{step>=3?"20 ÷ (3 × 8) ≈ 83.3% · 빈자리 약 16.7%":"다음 타일 번호 = 현재 번호 + 8"}</text>
  </svg>;
}

function SchedulerMobile({step}:{step:number}) {
  const waves=[["첫 차례","t0 … t7","8 / 8"],["둘째 차례","t8 … t15","8 / 8"],["셋째 차례","t16 … t19","4 / 8"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 355" role="img" aria-label="블록 8개에 남는 자리 수">{waves.map(([a,b,c],i)=>{const y=34+i*76,color=[C.blue,C.violet,C.teal][i],active=step>i;return <g key={a} opacity={active?1:.3}><rect x="36" y={y} width="228" height="55" rx="10" fill={active?tint(color,"12"):"#f8fafc"} stroke={active?color:C.line}/><text x="52" y={y+21} fontSize="13" fontWeight="900" fill={color}>{a}</text><text x="52" y={y+41} fontSize="13" fill={C.muted}>{b}</text><text x="244" y={y+34} textAnchor="end" fontSize="13" fontWeight="900" fill={C.ink}>{c}</text></g>})}<rect x="36" y="273" width="228" height="48" rx="9" fill={step>=3?tint(C.red,"0d"):"#f8fafc"} stroke={step>=3?C.red:C.line}/><text x="150" y="294" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>24자리 중 20자리 사용</text><text x="150" y="311" textAnchor="middle" fontSize="13" fill={C.muted}>약 83.3% 사용 · 16.7% 비어 있음</text></svg>;
}

export function TileSchedulerViz(){return <StepViz steps={SCHEDULER}>{step=><><SchedulerMobile step={step}/><SchedulerDesktop step={step}/></>}</StepViz>}

const STREAM_K=[
  {tabLabel:"총 80회",label:"타일 20개에서 네 번씩 총 80회 계산한다",body:"데이터 병렬 방식에서는 타일을 통째로 맡긴다. Stream-K에서는 K의 반복을 모아 나눠 준다."},
  {tabLabel:"10회씩",label:"블록 8개에 80회를 나누면 10회씩 맡는다",body:"가장 오래 걸리던 블록이 12회에서 10회로 줄어든다. 부분합을 합치기 전까지는 약 16.7%를 아낀 셈이다."},
  {tabLabel:"타일 경계",label:"2번과 7번, 12번과 17번 타일이 두 블록에 걸친다",body:"한 타일은 네 번을 계산해야 끝난다. [0,10)과 [10,20) 사이의 경계처럼 4의 배수에서 벗어나면 타일 하나가 갈린다."},
  {tabLabel:"합산",label:"나눠 맡은 타일의 부분합을 쓰고 다시 읽어 더한다",body:"전역 메모리에 쓰고 읽는 시간과 배리어에서 기다리는 시간은 커널과 GPU에 따라 달라진다."},
  {tabLabel:"선택",label:"부분합을 합칠 때 드는 시간보다 더 많이 아껴야 한다",body:"타일 수가 블록 수의 배수이거나 K가 짧다면 타일을 통째로 맡기는 편이 더 단순하고 빠를 수 있다."},
] as const;

function StreamKDesktop({step}:{step:number}) {
  return <svg className="!hidden sm:!block" viewBox="0 0 720 345" role="img" aria-label="Stream-K에서 K 반복 80회를 블록 8개에 나눠 주고 네 타일의 부분합을 더하는 과정">
    <text x="360" y="28" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>20개 × 4회 = 80회 · 블록 8개에 배정</text>
    {Array.from({length:8},(_,w)=>{const y=52+w*29;return <g key={w} opacity={step>=1?1:.28}><text x="36" y={y+15} fontSize="13" fontWeight="800" fill={C.muted}>W{w}</text><rect x="66" y={y} width="580" height="19" rx="4" fill="#f8fafc" stroke={C.line}/><rect x={66+w*72.5} y={y} width="72.5" height="19" rx="4" fill={tint(w%2?C.violet:C.blue,"18")} stroke={w%2?C.violet:C.blue}/><text x={102+w*72.5} y={y+13.5} textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>{w*10}–{w*10+9}</text></g>})}
    {step>=2&&[10,30,50,70].map((boundary,i)=>{const x=66+boundary/80*580;return <g key={boundary}><line x1={x} y1="46" x2={x} y2="287" stroke={C.red} strokeDasharray="3 3"/><circle cx={x} cy="42" r="3" fill={C.red}/><text x={x} y="310" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.red}>나눈 타일 {[2,7,12,17][i]}</text></g>})}
    <text x="360" y="326" textAnchor="middle" fontSize="13" fontWeight="900" fill={step>=3?C.red:C.muted}>{step>=3?"12회에서 10회로 줄인 뒤 부분합을 더하는 시간이 더 든다":"블록마다 10회씩 계산"}</text>
  </svg>;
}

function StreamKMobile({step}:{step:number}) {
  const rows=[["전체 일","20×4","80"],["균등 몫","80÷8","10씩"],["경계","t2·7·12·17","4개 분할"],["새 비용","부분합 더하기","합산"],["판정","절약 시간 > 합칠 시간","선택"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 405" role="img" aria-label="80회를 블록 8개가 나눠 맡을 때 드는 비용">{rows.map(([a,b,c],i)=>{const y=14+i*69,color=[C.blue,C.violet,C.red,C.amber,C.teal][i];return <g key={a} opacity={i<=step?1:.3}><rect x="35" y={y} width="230" height="50" rx="9" fill={i===step?tint(color,"12"):"#f8fafc"} stroke={i<=step?color:C.line}/><text x="51" y={y+19} fontSize="13" fontWeight="900" fill={color}>{a}</text><text x="51" y={y+38} fontSize="13" fill={C.muted}>{b}</text><text x="245" y={y+31} textAnchor="end" fontSize="13" fontWeight="900" fill={C.ink}>{c}</text></g>})}<text x="150" y="383" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>16.7%는 합치는 시간을 뺀 값이다</text></svg>;
}

export default function StreamKBalanceViz(){return <StepViz steps={STREAM_K}>{step=><><StreamKMobile step={step}/><StreamKDesktop step={step}/></>}</StepViz>}

const CLUSTER=[
  {tabLabel:"두 블록",label:"M 방향의 이웃은 서로 다른 A와 같은 B를 쓴다",body:"두 블록을 한 클러스터에 묶는다. 같은 GPC에서 함께 실행할 수 있어야 한다."},
  {tabLabel:"개별 전송",label:"두 블록이 각자 B를 요청하면 두 번 전송한다",body:"블록마다 자기 공유 메모리가 있어서 같은 B를 전역 메모리에서 각각 가져온다."},
  {tabLabel:"동시 전송",label:"TMA가 B를 한 번에 두 블록으로 보낸다",body:"멀티캐스트를 쓰면 두 블록 모두 공유 메모리에 B 타일을 온전히 한 벌씩 받는다."},
  {tabLabel:"제약",label:"B가 두 번에서 한 번으로 줄어도 A는 따로 옮긴다",body:"어느 방향으로 입력을 다시 쓸지, 클러스터를 몇 개나 동시에 올릴 수 있을지와 점유율을 함께 확인한다."},
] as const;

function ClusterDesktop({step}:{step:number}) {
  return <svg className="!hidden sm:!block" viewBox="0 0 720 310" role="img" aria-label="두 블록이 TMA 멀티캐스트로 B 타일을 받는 과정">
    <rect x="62" y="60" width="596" height="172" rx="24" fill="#f8fafc" stroke={C.violet}/><text x="82" y="86" fontSize="13" fontWeight="900" fill={C.violet}>2 × 1 클러스터</text>
    {[0,1].map(i=><g key={i}><rect x={166+i*268} y="111" width="120" height="76" rx="12" fill={tint(i?C.teal:C.blue,"12")} stroke={i?C.teal:C.blue}/><text x={226+i*268} y="141" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>블록 {i}</text><text x={226+i*268} y="164" textAnchor="middle" fontSize="13" fill={C.muted}>A{i} + 같은 B</text></g>)}
    {step<2?[0,1].map(i=><g key={i} opacity={step>=1?1:.28}><line x1="360" y1="42" x2={226+i*268} y2="111" stroke={C.amber}/><circle cx={226+i*268} cy="111" r="3" fill={C.amber}/></g>):<><line x1="360" y1="42" x2="360" y2="91" stroke={C.amber}/><line x1="360" y1="91" x2="226" y2="111" stroke={C.amber}/><line x1="360" y1="91" x2="494" y2="111" stroke={C.amber}/><circle cx="226" cy="111" r="3" fill={C.amber}/><circle cx="494" cy="111" r="3" fill={C.amber}/></>}
    <rect x="292" y="18" width="136" height="32" rx="8" fill={tint(C.amber,"16")} stroke={C.amber}/><text x="360" y="38" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>전역 메모리 B</text>
    <text x="360" y="270" textAnchor="middle" fontSize="13" fontWeight="900" fill={step>=2?C.teal:C.muted}>{step>=2?"두 번 보내던 B를 한 번에 두 블록으로 보낸다":"B는 같고 A는 서로 다르다"}</text>
  </svg>;
}

function ClusterMobile({step}:{step:number}) {
  const rows=[["이웃한 블록","0번과 1번","2 × 1"],["개별 전송","같은 B를 두 번","2회"],["동시 전송","B 한 벌씩 전달","1회"],["확인","함께 올릴 블록 수","점유율"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 350" role="img" aria-label="같은 B를 두 블록에 보내는 두 가지 방법">{rows.map(([a,b,c],i)=>{const y=22+i*69,color=[C.violet,C.blue,C.red,C.teal][i];return <g key={a} opacity={i<=step?1:.3}><rect x="36" y={y} width="228" height="50" rx="9" fill={i===step?tint(color,"12"):"#f8fafc"} stroke={i<=step?color:C.line}/><text x="52" y={y+19} fontSize="13" fontWeight="900" fill={color}>{a}</text><text x="52" y={y+38} fontSize="13" fill={C.muted}>{b}</text><text x="244" y={y+31} textAnchor="end" fontSize="13" fontWeight="900" fill={C.ink}>{c}</text></g>})}<text x="150" y="326" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>두 블록이 B 전체를 한 벌씩 받는다</text></svg>;
}

export function ClusterMulticastViz(){return <StepViz steps={CLUSTER}>{step=><><ClusterMobile step={step}/><ClusterDesktop step={step}/></>}</StepViz>}

const AUTOTUNE=[
  {tabLabel:"후보 16개",label:"두 가지씩 네 번 골라 16가지 조합을 만든다",body:"단계 수와 클러스터 모양, 일 배정 방식과 타일 방문 방향을 고른다. 빌드에 포함된 연산만 실행할 수 있다."},
  {tabLabel:"빌드",label:"현재 GPU와 자료형, 정렬 조건이 맞는 후보를 남긴다",body:"프로파일러가 실행 중에 모든 조합을 만들어 주지는 않는다."},
  {tabLabel:"정확도",label:"같은 입력으로 기준값과 비교한다",body:"허용 오차를 벗어난 커널은 속도 비교에서 제외한다."},
  {tabLabel:"실행 시간",label:"예열한 뒤 반복해서 시간을 재고 p50과 p95를 구한다",body:"한 번에 나온 최솟값만으로는 시간의 변동 폭과 오래 걸리는 요청의 지연을 알기 어렵다."},
  {tabLabel:"선택표",label:"행렬 크기와 자료형, 배치와 장치별로 결과를 기록한다",body:"이 표를 보고 실행할 커널을 고른다. M과 N, K가 달라지면 다른 커널이 더 빠를 수 있다."},
] as const;

function AutotuneDesktop({step}:{step:number}) {
  const nodes=[["2×2×2×2","16"],["빌드","≤16"],["정확도","통과"],["p50·p95","반복 측정"],["입력 크기","커널 선택"]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 300" role="img" aria-label="CUTLASS 프로파일러로 정확도를 확인하고 입력 크기별로 커널을 고르는 순서">
    {nodes.slice(0,-1).map((n,i)=><g key={n[0]} opacity={i<step?1:.25}><line x1={146+i*138} y1="132" x2={184+i*138} y2="132" stroke={C.blue}/><circle cx={184+i*138} cy="132" r="2.5" fill={C.blue}/></g>)}
    {nodes.map(([a,b],i)=>{const x=46+i*138,color=[C.blue,C.violet,C.red,C.amber,C.teal][i];return <g key={a} opacity={i<=step?1:.3}><rect x={x} y="85" width="100" height="94" rx="13" fill={i===step?tint(color,"14"):"#f8fafc"} stroke={i<=step?color:C.line}/><text x={x+50} y="120" textAnchor="middle" fontSize="13" fontWeight="900" fill={color}>{a}</text><text x={x+50} y="151" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>{b}</text></g>})}
    <text x="360" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>{["설명용 조합 수","빌드에 포함된 후보","허용 오차 확인","여러 번 잰 시간","입력 크기별 선택"][step]}</text><text x="360" y="260" textAnchor="middle" fontSize="13" fill={C.muted}>이 예에서 두 가지씩 네 번 골라 후보를 16개로 잡았다</text>
  </svg>;
}

function AutotuneMobile({step}:{step:number}) {
  const rows=[["조합","2⁴","16"],["빌드","포함한 연산","≤16"],["정확도","기준값과 비교","확인"],["성능","예열과 p50·p95","순위"],["저장","입력 크기","선택표"]] as const;
  return <svg className="block sm:!hidden" viewBox="0 0 300 405" role="img" aria-label="후보 16개에서 커널을 고르는 순서">{rows.map(([a,b,c],i)=>{const y=14+i*69,color=[C.blue,C.violet,C.red,C.amber,C.teal][i];return <g key={a} opacity={i<=step?1:.3}><rect x="35" y={y} width="230" height="50" rx="9" fill={i===step?tint(color,"12"):"#f8fafc"} stroke={i<=step?color:C.line}/><text x="51" y={y+19} fontSize="13" fontWeight="900" fill={color}>{a}</text><text x="51" y={y+38} fontSize="13" fill={C.muted}>{b}</text><text x="245" y={y+31} textAnchor="end" fontSize="13" fontWeight="900" fill={C.ink}>{c}</text></g>})}<text x="150" y="383" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink}>정확도를 확인한 뒤 크기별로 고른다</text></svg>;
}

export function AutotuneViz(){return <StepViz steps={AUTOTUNE}>{step=><><AutotuneMobile step={step}/><AutotuneDesktop step={step}/></>}</StepViz>}
