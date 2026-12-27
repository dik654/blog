import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";

function cc70RegisterBound(registers:number,threads:number){
 const perWarp=Math.ceil(registers*32/256)*256;
 const warpCapacity=4*Math.floor(16384/perWarp);
 const warpsPerBlock=Math.ceil(threads/32);
 const blocks=Math.min(Math.floor(warpCapacity/warpsPerBlock),Math.floor(64/warpsPerBlock),32);
 return {perWarp,warpCapacity,warpsPerBlock,blocks,warps:blocks*warpsPerBlock,percent:100*blocks*warpsPerBlock/64};
}
const inputs=[[37,128],[37,320],[96,256]] as const;
const labels=["37칸 · 128명","37칸 · 320명","96칸 · 256명"];
const notes=["32명씩 쓸 수 있는 자리가 48개다. 네 자리씩 쓰는 일은 12묶음을 놓을 수 있다.","열 자리씩 묶으면 네 묶음이 들어간다. 여덟 자리만 남아서 다음 묶음을 놓을 수 없다.","한 사람이 96칸을 쓰면 32명씩 쓸 수 있는 자리는 20개다. 여덟 자리씩 묶으면 두 묶음에 16자리를 쓴다."];
export default function AllocationPackingViz(){const scenes=useAnimatedScenes(3,2400);const [r,t]=inputs[scenes.active];const x=cc70RegisterBound(r,t);return <figure data-viz="register-allocation" className="my-8 border-y border-border py-4">
<figcaption className="mb-3 text-sm leading-6">한 작업장에 있는 64자리 중 몇 자리를 함께 쓸 수 있을까? 작은 사각형 하나는 32명분이다.</figcaption>
<div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group" aria-label="저장량과 묶음 크기의 배치 계산" onKeyDown={scenes.onKeyDown} className="flex h-[min(650px,calc(100svh-140px))] min-h-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary">
<div className="min-h-0 flex-1 overflow-y-auto py-2">
<p className="text-sm font-semibold">{labels[scenes.active]}</p>
<div className="my-4 grid grid-cols-4 gap-4" aria-label={`${x.warps}개 사용, ${x.warpCapacity-x.warps}개 묶음 때문에 남음`}>
{[0,1,2,3].map(part=><div key={part}><p className="mb-2 text-center text-xs">공간 {part+1}</p><div className="grid grid-cols-2 gap-1">{Array.from({length:16},(_,i)=><span key={i} className={`flex h-5 items-center justify-center border text-[10px] ${i<x.warps/4?'border-primary bg-primary/15':i<x.warpCapacity/4?'border-primary border-dashed':'border-border bg-muted/20'}`}>{i<x.warps/4?'●':i<x.warpCapacity/4?'○':'—'}</span>)}</div></div>)}
</div>
<p className="text-xs leading-6">● 사용 · ○ 남았지만 묶음이 못 들어감 · — 저장량 한도</p>
<p className="mt-3 font-mono text-sm">{x.blocks}묶음 × {x.warpsPerBlock}자리 = {x.warps}/64 → {x.percent}%</p>
<p className="mt-3 min-h-24 text-sm leading-6">{notes[scenes.active]}</p>
</div><AnimatedSceneControls {...scenes} labels={labels}/>
</div></figure>}
export function RegisterOccupancyCurve(){const data=Array.from({length:128},(_,i)=>({r:i+1,p:cc70RegisterBound(i+1,128).percent}));return <figure className="my-8 border-y border-border py-4"><figcaption className="mb-4 text-sm leading-6">128명씩 묶을 때 필요한 저장량이 늘어도 비율이 매번 줄지는 않는다. 배정 단위의 경계에서 계단처럼 떨어진다. 등급 7.0에서 레지스터와 워프, 블록 수의 한도만 계산했다.</figcaption><div className="h-64 w-full" aria-label="스레드당 레지스터 수를 1개부터 128개까지 바꿀 때 나타나는 조건부 점유율 변화"><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{left:0,right:14,top:8,bottom:14}}><CartesianGrid vertical={false} stroke="var(--border)"/><XAxis dataKey="r" type="number" domain={[1,128]} ticks={[1,32,64,96,128]} label={{value:"한 사람당 저장 칸",position:"insideBottom",offset:-10}} tick={{fontSize:11}}/><YAxis domain={[0,100]} width={36} ticks={[0,25,50,75,100]} unit="%" tick={{fontSize:11}}/><Tooltip formatter={v=>[`${v}%`,'배치 비율']} labelFormatter={v=>`${v}칸/명`}/><Line type="stepAfter" dataKey="p" stroke="var(--primary)" strokeWidth={1.25} dot={false} isAnimationActive={false}/></LineChart></ResponsiveContainer></div></figure>}
