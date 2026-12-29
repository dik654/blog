import StepViz from "@/components/ui/step-viz";

const C={blue:"#2563eb",violet:"#7c3aed",amber:"#d97706",teal:"#0f766e",red:"#dc2626",ink:"#0f172a",muted:"#64748b",line:"#cbd5e1"} as const;
const tint=(color:string,alpha="12")=>color+alpha;
const palette=[C.blue,C.amber,C.violet,C.teal,C.red] as const;

function MobileRows({step,rows,note}:{step:number;rows:readonly (readonly [string,string,string])[];note:string}){
  return <svg className="block sm:!hidden" viewBox="0 0 300 405" role="img" aria-label={note}>{rows.map(([a,b,c],i)=>{const y=14+i*69,color=palette[i];return <g key={a} opacity={i<=step?1:.3}><rect x="35" y={y} width="230" height="50" rx="9" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/><text x="51" y={y+19} fontSize="12" fontWeight="900" fill={color}>{a}</text><text x="51" y={y+38} fontSize="12" fill={C.muted}>{b}</text><text x="245" y={y+31} textAnchor="end" fontSize="12" fontWeight="900" fill={C.ink}>{c}</text></g>})}<text x="150" y="383" textAnchor="middle" fontSize="12" fontWeight="800" fill={C.ink}>{note}</text></svg>;
}

const HIERARCHY=[
  {tabLabel:"행렬 크기",label:"FP16 입력을 곱해 512×640칸을 채운다",body:"한 칸마다 K 방향으로 256쌍을 곱해 FP32로 더한다. 한꺼번에 다룰 크기를 단계마다 줄여 본다."},
  {tabLabel:"블록 20개",label:"128×128칸씩 나누면 블록이 4 × 5 = 20개다",body:"블록 하나가 K 방향으로 32개씩 여덟 차례 계산한다."},
  {tabLabel:"워프 4개",label:"워프 네 개가 블록의 타일을 가로세로 둘씩 나눈다",body:"한 워프가 64×64칸을 맡아 공유 메모리에서 읽은 값을 레지스터에 둔다."},
  {tabLabel:"MMA 64회",label:"한 워프가 64×64×32를 처리하는 데 명령 64번이 든다",body:"m16n8k16은 M 방향 4번, N 방향 8번, K 방향 2번 필요하다. 세 수를 곱하면 64다."},
  {tabLabel:"5번 레인",label:"한 명령의 결과 128개를 레인마다 네 개씩 나눠 갖는다",body:"5번 레인은 (1,2), (1,3), (9,2), (9,3)을 맡는다. CuTe는 PTX가 정한 이 규칙을 스레드와 값의 배치로 적는다."},
] as const;

function HierarchyDesktop({step}:{step:number}){
  const nodes=[["GEMM","512×640×256"],["블록 타일","20 = 4×5"],["워프 타일","4 × 64²"],["mma","구간당 64회"],["5번 레인","c0…c3"]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 310" role="img" aria-label="행렬 전체에서 블록과 워프, 명령과 한 레인의 몫으로 좁히는 과정">{nodes.slice(0,-1).map((n,i)=><g key={n[0]} opacity={i<step?1:.25}><line x1={145+i*139} y1="136" x2={179+i*139} y2="136" stroke={palette[i]}/><circle cx={179+i*139} cy="136" r="2.5" fill={palette[i]}/></g>)}{nodes.map(([a,b],i)=>{const x=45+i*139,color=palette[i];return <g key={a} opacity={i<=step?1:.3}>{i===4?<circle cx={x+50} cy="136" r="45" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/>:<rect x={x} y="91" width="100" height="90" rx="13" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/>}<text x={x+50} y="126" textAnchor="middle" fontSize="12" fontWeight="900" fill={color}>{a}</text><text x={x+50} y="152" textAnchor="middle" fontSize="12" fontWeight="800" fill={C.ink}>{b}</text></g>})}<text x="360" y="238" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>{["결과 전체","전역에서 공유 메모리로","공유 메모리에서 레지스터로","텐서 코어 계산","레지스터의 결과 조각"][step]}</text><text x="360" y="265" textAnchor="middle" fontSize="12" fill={C.muted}>같은 값을 돌려 쓸 범위에 맞춰 조각을 나눈다</text></svg>;
}

export default function CutlassGemmHierarchyAndCuteLayoutsViz(){return <StepViz steps={HIERARCHY}>{step=><><MobileRows step={step} rows={[["GEMM","512×640×256","전체"],["CTA","128×128","20개"],["워프","64×64","블록당 4개"],["MMA","16×8×16","64회"],["5번 레인","1, 9행과 2, 3열","네 칸"]]} note="결과 전체에서 한 레인의 네 칸까지 좁힌다"/><HierarchyDesktop step={step}/></>}</StepViz>}

const MMA_COUNT=[
  {tabLabel:"워프의 몫",label:"128×128칸을 워프 네 개가 나눠 64×64칸씩 맡는다",body:"K 방향으로는 네 워프가 똑같이 32만큼 진행한다."},
  {tabLabel:"행 방향",label:"64행을 한 명령의 16행씩 나눈다",body:"M 방향으로 64 ÷ 16 = 4번이다."},
  {tabLabel:"열 방향",label:"64열을 한 명령의 8열씩 나눈다",body:"N 방향으로 64 ÷ 8 = 8번이다."},
  {tabLabel:"깊이",label:"깊이 32를 한 명령의 16씩 나눈다",body:"K 방향으로 32 ÷ 16 = 2번이다. 합치면 4 × 8 × 2 = 64번의 MMA 명령이 필요하다."},
] as const;

function MmaCountDesktop({step}:{step:number}){
  const counts=[["블록 128×128","워프 2×2","64×64"],["M","64÷16","4"],["N","64÷8","8"],["K","32÷16","2"]] as const;
  return <svg className="!hidden sm:!block" viewBox="0 0 720 285" role="img" aria-label="64×64×32를 맡는 워프의 MMA 명령 64번을 세는 과정">{counts.map(([name,calc,result],i)=>{const x=42+i*169,color=palette[i];return <g key={name} opacity={i<=step?1:.3}><rect x={x} y="74" width="140" height="92" rx="13" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/><text x={x+70} y="103" textAnchor="middle" fontSize="12" fontWeight="900" fill={color}>{name}</text><text x={x+70} y="130" textAnchor="middle" fontSize="12" fill={C.muted}>{calc}</text><text x={x+70} y="151" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>{result}</text>{i<3&&<><line x1={x+141} y1="120" x2={x+164} y2="120" stroke={color}/><circle cx={x+164} cy="120" r="2.5" fill={color}/></>}</g>})}<text x="360" y="218" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>{step===3?"한 워프가 한 구간에 4 × 8 × 2 = 64번 계산":"세 방향의 반복 횟수를 따로 센 뒤 곱한다"}</text></svg>;
}

export function MmaCountViz(){return <StepViz steps={MMA_COUNT}>{step=><><MobileRows step={step} rows={[["워프의 몫","128÷2","64×64"],["M 반복","64÷16","4"],["N 반복","64÷8","8"],["K 반복","32÷16","2"]]} note={step===3?"4×8×2 = 64 MMA":"세 방향의 반복 횟수를 차례로 센다"}/><MmaCountDesktop step={step}/></>}</StepViz>}

const MAINLOOP=[
  {tabLabel:"K 8구간",label:"K 방향으로 256개를 32개씩 나누면 여덟 구간이다",body:"한 구간마다 A의 128×32와 B의 32×128을 처리한다."},
  {tabLabel:"A+B 16KiB",label:"한 구간에서 A와 B가 8KiB씩 모두 16KiB다",body:"스레드 128개가 나누면 하나에 A와 B 각각 64바이트다."},
  {tabLabel:"4회씩 복사",label:"한 번에 16바이트를 옮기면 A와 B에 각각 네 번이 든다",body:"스레드 하나가 한 구간에서 요청하는 복사는 4 + 4 = 8번이다."},
  {tabLabel:"MMA 64회",label:"ldmatrix로 읽은 뒤 워프마다 MMA 명령을 64번 낸다",body:"깊이 32를 계산하려면 4 × 8 × 2번이 필요하다."},
  {tabLabel:"마무리",label:"여덟 구간의 계산이 끝나면 누산값을 모아 D에 쓴다",body:"이웃한 주소에 함께 쓸 수 있게 값을 재배치한다. 편향을 더하고 활성화 함수를 적용할 수도 있다."},
] as const;

function MainloopDesktop({step}:{step:number}){
  return <svg className="!hidden sm:!block" viewBox="0 0 720 320" role="img" aria-label="행렬곱의 한 타일에 필요한 여덟 번의 반복과 마무리">{Array.from({length:8},(_,i)=>{const x=58+i*76;return <g key={i} opacity={i<=Math.max(0,step-1)?1:.25}><rect x={x} y="55" width="58" height="44" rx="8" fill={tint(i%2?C.violet:C.blue)} stroke={i%2?C.violet:C.blue}/><text x={x+29} y="82" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>K{i}</text></g>})}<line x1="70" y1="151" x2="650" y2="151" stroke={C.line}/>{[["A 8KiB",C.blue],["B 8KiB",C.amber],["복사 4회씩",C.violet],["MMA 64회",C.teal],["D에 쓰기",C.red]].map(([a,color],i)=>{const x=55+i*139;return <g key={a} opacity={i<=step?1:.3}><circle cx={x+42} cy="190" r="31" fill={i===step?tint(color):"#f8fafc"} stroke={i<=step?color:C.line}/><text x={x+42} y="194" textAnchor="middle" fontSize="12" fontWeight="900" fill={color}>{a}</text>{i<4&&<><line x1={x+74} y1="190" x2={x+101} y2="190" stroke={color}/><circle cx={x+101} cy="190" r="2.5" fill={color}/></>}</g>})}<text x="360" y="270" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>한 스레드가 A와 B를 각각 64바이트씩, 16바이트로 네 번씩 옮긴다</text></svg>;
}

export function MainloopTraceViz(){return <StepViz steps={MAINLOOP}>{step=><><MobileRows step={step} rows={[["K 분할","256÷32","8구간"],["A+B","8+8KiB","16KiB"],["스레드 몫","64+64B","복사 4회씩"],["워프 계산","4×8×2","MMA 64회"],["결과","acc→D","마무리"]]} note="스레드마다 A 네 번과 B 네 번을 복사한다"/><MainloopDesktop step={step}/></>}</StepViz>}

const LAYOUT=[
  {tabLabel:"모양과 간격",label:"CuTe는 모양과 간격으로 위치를 구한다",body:"모양은 좌표의 범위, 간격은 축에서 한 칸 움직일 때 저장 위치의 차이다."},
  {tabLabel:"열 우선",label:"열 우선 배치에서 (2,3)은 2 × 1 + 3 × 4 = 14다",body:"모양은 (4,8)이고 간격은 (1,4)다. 첫 축을 따라 움직일 때 메모리에서도 한 칸씩 옮긴다."},
  {tabLabel:"행 우선",label:"행 우선 배치에서 (2,3)은 2 × 8 + 3 × 1 = 19다",body:"모양과 좌표가 같아도 간격이 (8,1)로 바뀌면 저장 위치가 달라진다."},
  {tabLabel:"합성",label:"B가 고른 번호를 다시 A에 넣으면 A ∘ B다",body:"결과도 레이아웃이므로 다시 합성할 수 있다."},
  {tabLabel:"분할",label:"128×128칸을 16×8씩 나눠 안쪽 좌표와 타일 번호를 묶는다",body:"값을 복사하지 않아도 간격으로 블록과 워프, 명령의 몫을 구별할 수 있다."},
] as const;

function LayoutDesktop({step}:{step:number}){
  return <svg className="!hidden sm:!block" viewBox="0 0 720 320" role="img" aria-label="좌표와 간격으로 위치를 계산한 뒤 타일 안과 밖을 나누는 과정">{Array.from({length:4},(_,r)=>Array.from({length:8},(_,c)=>{const x=74+c*34,y=56+r*34,active=r===2&&c===3;return <g key={r+"-"+c} opacity={step<3?1:.35}><rect x={x} y={y} width="31" height="31" rx="4" fill={active?tint(step===2?C.red:C.blue,"22"):"#f8fafc"} stroke={active?step===2?C.red:C.blue:C.line}/>{active&&<text x={x+15.5} y={y+20} textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>(2,3)</text>}</g>}))}<rect x="407" y="62" width="240" height="122" rx="14" fill="#f8fafc" stroke={palette[step]}/><text x="527" y="92" textAnchor="middle" fontSize="12" fontWeight="900" fill={palette[step]}>{["L(c)=c·stride","열 우선","행 우선","A(B(c))","(안쪽, 번호)"][step]}</text><text x="527" y="132" textAnchor="middle" fontSize="18" fontWeight="900" fill={C.ink}>{["Shape:Stride","14","19","A ∘ B","16×8"][step]}</text><text x="527" y="158" textAnchor="middle" fontSize="12" fill={C.muted}>{["좌표 → 위치","2×1 + 3×4","2×8 + 3×1","합성","분할 후 묶기"][step]}</text><line x1="350" y1="117" x2="397" y2="117" stroke={palette[step]}/><circle cx="397" cy="117" r="3" fill={palette[step]}/><text x="360" y="249" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>4×8칸에서 같은 좌표가 가리키는 자리를 살핀다</text></svg>;
}

export function LayoutMappingViz(){return <StepViz steps={LAYOUT}>{step=><><MobileRows step={step} rows={[["함수","Shape:Stride","좌표 → 위치"],["열 우선","2×1+3×4","14"],["행 우선","2×8+3×1","19"],["합성","A(B(c))","A∘B"],["나누기","128² ÷ (16×8)","칸과 번호"]]} note="간격을 바꾸면 같은 좌표가 다른 자리를 가리킨다"/><LayoutDesktop step={step}/></>}</StepViz>}

const TV=[
  {tabLabel:"16바이트 복사",label:"복사 한 번에 연속된 FP16 값 여덟 개를 옮긴다",body:"16바이트에 들어가는 이 여덟 개가 스레드 하나의 값 묶음이다."},
  {tabLabel:"스레드 128개",label:"스레드 128개를 M 방향 32개와 K 방향 4개로 놓는다",body:"한 차례에 128 × 8 = 1,024개를 옮긴다."},
  {tabLabel:"네 차례",label:"A의 128×32 타일은 1,024개씩 네 차례면 끝난다",body:"스레드 하나가 A의 32개, 곧 64바이트를 16바이트씩 네 번 복사한다."},
  {tabLabel:"B 네 차례",label:"B의 32×128 타일도 4,096개라 스레드마다 네 번 복사한다",body:"A와 B를 합치면 한 단계에서 스레드당 여덟 번이다."},
  {tabLabel:"결과 조각",label:"결과 조각 16×8칸을 32개 레인이 네 칸씩 맡는다",body:"한 워프가 이 배치를 4×8번 반복한다. 레인마다 누산값 128개를 맡는다."},
] as const;

function TvDesktop({step}:{step:number}){
  const bars=[8,128,1024,4096] as const;return <svg className="!hidden sm:!block" viewBox="0 0 720 315" role="img" aria-label="스레드와 값 배치에 따라 A를 네 차례에 걸쳐 옮기는 과정"><text x="360" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>A의 128×32 타일은 FP16 값 4,096개로 8KiB다</text>{bars.map((v,i)=>{const y=62+i*48,color=palette[i];return <g key={v} opacity={i<=Math.min(step,3)?1:.3}><rect x="76" y={y} width={Math.max(64,520*v/4096)} height="28" rx="7" fill={tint(color,"18")} stroke={color}/><text x="86" y={y+19} fontSize="12" fontWeight="900" fill={C.ink}>{["복사당 8개","스레드 128개","한 차례에 1,024개","네 차례에 4,096개"][i]}</text></g>})}<rect x="438" y="246" width="206" height="40" rx="9" fill={step===4?tint(C.red):"#f8fafc"} stroke={step===4?C.red:C.line}/><text x="541" y="270" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>{step===4?"결과 조각은 32개 레인이 4개씩":"한 스레드가 A와 B를 네 번씩 복사"}</text></svg>;
}

export function TvPartitionViz(){return <StepViz steps={TV}>{step=><><MobileRows step={step} rows={[["값","FP16 값 8개","16B"],["스레드","32×4","128"],["한 차례","128×8","1,024"],["A 타일","4,096÷1,024","4회"],["C 조각","32×4","128"]]} note="누가 어느 원소를 맡는지 두 번호로 정한다"/><TvDesktop step={step}/></>}</StepViz>}

const SWIZZLE=[
  {tabLabel:"한 행 128B",label:"한 행에 FP16 값 64개를 놓으면 128바이트다",body:"뱅크가 32개이고 폭이 4바이트라 첫 행이 0번 뱅크에서 시작하면 다음 행도 0번부터다."},
  {tabLabel:"8중 충돌",label:"16바이트씩 여덟 행에서 읽으면 같은 네 뱅크에 요청이 몰린다",body:"ldmatrix가 같은 위치의 묶음을 읽는다. 행은 달라도 뱅크 번호는 같다."},
  {tabLabel:"XOR",label:"행 번호로 실제 묶음 번호를 바꾼다",body:"Swizzle<3,3,3>은 16바이트 묶음 번호의 세 비트와 행 번호의 아래 세 비트를 XOR한다."},
  {tabLabel:"0~7번 묶음",label:"같은 묶음 c를 읽어도 실제 위치는 여덟 곳으로 갈린다",body:"c ⊕ 0부터 c ⊕ 7까지 모두 다르다. 함께 읽는 뱅크가 겹치지 않는다."},
  {tabLabel:"읽기와 쓰기",label:"쓸 때와 읽을 때 같은 배치 규칙을 적용한다",body:"TMA의 설정도 맞아야 한다. 특정 충돌을 줄일 수 있지만 뱅크 자체의 대역폭은 그대로다."},
] as const;

function SwizzleDesktop({step}:{step:number}){
  return <svg className="!hidden sm:!block" viewBox="0 0 720 320" role="img" aria-label="여덟 행의 16바이트 묶음을 뱅크가 겹치지 않게 분산하는 예"><text x="360" y="32" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>행 r에서 0번 묶음을 읽을 때 실제 위치 = 0 ⊕ (r mod 8)</text>{Array.from({length:8},(_,r)=>{const y=54+r*27,chunk=step>=2?r:0,x=92+chunk*66;return <g key={r}><text x="48" y={y+15} fontSize="12" fontWeight="800" fill={C.muted}>r{r}</text><rect x="92" y={y} width="528" height="20" rx="4" fill="#f8fafc" stroke={C.line}/><rect x={x} y={y} width="62" height="20" rx="4" fill={tint(step>=2?C.teal:C.red,"24")} stroke={step>=2?C.teal:C.red}/><text x={x+31} y={y+14} textAnchor="middle" fontSize="12" fontWeight="900" fill={C.ink}>묶음 {chunk}</text></g>})}<text x="360" y="291" textAnchor="middle" fontSize="12" fontWeight="900" fill={step>=2?C.teal:C.red}>{step>=2?"0~7번 묶음에 분산":"여덟 행의 0번 묶음이 같은 네 뱅크에 집중"}</text></svg>;
}

export function SwizzleBanksViz(){return <StepViz steps={SWIZZLE}>{step=><><MobileRows step={step} rows={[["행 크기","64개 × 2B","128B"],["기본","0번 묶음 여덟 행","8중 충돌"],["규칙","c⊕(r mod8)","XOR"],["결과","0~7번 묶음","분산"],["공통 규칙","복사와 읽기","같은 배치"]]} note="논리 좌표는 그대로 두고 실제 위치만 바꾼다"/><SwizzleDesktop step={step}/></>}</StepViz>}
