import { motion } from "framer-motion";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

type Shape = "document" | "clock" | "target" | "noise" | "gate" | "stack" | "compare" | "seal";
type Item = { label: string; note: string; shape: Shape; accent?: boolean };
type Scene = { label: string; title: string; note: string; items: Item[] };

function Glyph({ item, x }: { item: Item; x: number }) {
  const stroke = item.accent ? "var(--primary)" : "var(--border)";
  const fill = item.accent ? "var(--primary)" : "var(--muted-foreground)";
  return <motion.g initial={{opacity:0,scale:.93}} animate={{opacity:1,scale:1}} transition={{duration:.3}}>
    {item.shape === "document" && <g><path d={`M${x-30} 68 H${x+18} L${x+31} 81 V132 H${x-30} Z`} fill="var(--background)" stroke={stroke} strokeWidth="1.25"/><path d={`M${x+18} 68 V81 H${x+31}`} fill="none" stroke={stroke}/><path d={`M${x-20} 91 H${x+20} M${x-20} 103 H${x+20} M${x-20} 115 H${x+8}`} stroke={stroke}/></g>}
    {item.shape === "clock" && <g><circle cx={x} cy="100" r="31" fill="var(--background)" stroke={stroke} strokeWidth="1.25"/><path d={`M${x} 100 V80 M${x} 100 L${x+15} 109`} stroke={stroke} strokeWidth="1.25" strokeLinecap="round"/></g>}
    {item.shape === "target" && <g><circle cx={x} cy="100" r="31" fill={fill} fillOpacity=".07" stroke={stroke} strokeWidth="1.25"/><circle cx={x} cy="100" r="15" fill="none" stroke={stroke}/><circle cx={x} cy="100" r="3" fill={fill}/></g>}
    {item.shape === "noise" && <g>{[-21,-8,7,21].map((dx,i)=><circle key={dx} cx={x+dx} cy={92+(i%2)*17} r={7+i} fill={fill} fillOpacity={.06+i*.03} stroke={stroke}/>)}</g>}
    {item.shape === "gate" && <path d={`M${x} 66 L${x+36} 100 L${x} 134 L${x-36} 100 Z`} fill={fill} fillOpacity=".07" stroke={stroke} strokeWidth="1.25"/>}
    {item.shape === "stack" && <g>{[0,1,2].map(i=><rect key={i} x={x-31+i*4} y={72+i*10} width="62" height="36" rx="3" fill="var(--background)" stroke={i===2?stroke:"var(--border)"}/>)}</g>}
    {item.shape === "compare" && <g><path d={`M${x-31} 79 H${x+7} V96 H${x-31} Z`} fill={fill} fillOpacity=".1" stroke={stroke}/><path d={`M${x-18} 106 H${x+31} V123 H${x-18} Z`} fill={fill} fillOpacity=".18" stroke={stroke}/></g>}
    {item.shape === "seal" && <g><circle cx={x} cy="100" r="31" fill="var(--background)" stroke={stroke} strokeWidth="1.25"/><path d={`M${x-14} 100 L${x-3} 112 L${x+18} 85`} fill="none" stroke={fill} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></g>}
    <text x={x} y="97" textAnchor="middle" className="fill-foreground text-[10px] font-bold">{item.label}</text>
    <text x={x} y="112" textAnchor="middle" className="fill-muted-foreground text-[8px]">{item.note}</text>
  </motion.g>;
}

function CompetitionSceneViz({id,eyebrow,title,description,scenes}:{id:string;eyebrow:string;title:string;description:string;scenes:Scene[]}) {
  const controls=useAnimatedScenes(scenes.length,2700, { playbackId: id }); const scene=scenes[controls.active]; const gap=270/Math.max(scene.items.length-1,1);
  return <VizFrame title={title} description={description} className="my-8"><div id={id} data-viz tabIndex={0} onKeyDown={controls.onKeyDown} className="min-w-0 overflow-hidden border-y border-border/70 bg-background px-4 py-6 outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-6">
    <p className="text-[11px] font-black uppercase tracking-[.16em] text-primary">{eyebrow} · {String(controls.active+1).padStart(2,"0")}</p>
    <h3 className="mt-2 text-lg font-bold leading-7">{scene.title}</h3>
    <div data-viz-canvas className="min-w-0"><svg viewBox="0 0 360 198" role="img" aria-label={`${scene.label}: ${scene.title}`} className="mx-auto mt-5 block h-auto w-full max-w-[560px] overflow-visible"><defs><marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted-foreground)"/></marker></defs>
      {scene.items.slice(0,-1).map((_,i)=><motion.line key={i} x1={45+i*gap+36} y1="100" x2={45+(i+1)*gap-36} y2="100" stroke="var(--muted-foreground)" strokeWidth="1.25" markerEnd={`url(#${id}-arrow)`} initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:.35,delay:i*.1}}/>)}
      {scene.items.map((item,i)=><Glyph key={`${scene.label}-${i}`} item={item} x={45+i*gap}/>)}
      <path d="M45 160 H315" stroke="var(--border)"/><circle cx={45+controls.active*(270/Math.max(scenes.length-1,1))} cy="160" r="5" fill="var(--primary)"/>
    </svg></div>
    <p className="border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{scene.note}</p>
    <AnimatedSceneControls labels={scenes.map(s=>s.label)} {...controls}/>
  </div></VizFrame>;
}

const v=(id:string,eyebrow:string,title:string,description:string,scenes:Scene[])=><CompetitionSceneViz id={id} eyebrow={eyebrow} title={title} description={description} scenes={scenes}/>;

export const EvaluationContractViz=()=>v("evaluation-contract-modern","Evaluation contract","Prediction 한 행이 평가를 통과하는 경계부터 고정한다","Row→cutoff→target→metric→evaluation role을 장면마다 본다",[
  {label:"Row",title:"Prediction 한 번의 identity를 고정한다",note:"Patient visit인지 image인지부터 정해야 target과 metric denominator가 흔들리지 않는다.",items:[{label:"row",note:"entity·ID",shape:"document",accent:true},{label:"question",note:"one output",shape:"target"}]},
  {label:"Cutoff",title:"Model이 볼 수 있는 마지막 시각을 세운다",note:"Cutoff 뒤에 도착한 feature와 label은 input에 들어갈 수 없다.",items:[{label:"row",note:"identity",shape:"document"},{label:"cutoff",note:"available by",shape:"clock",accent:true}]},
  {label:"Target",title:"무엇을 언제까지 예측하는지 target horizon을 붙인다",note:"같은 row라도 24시간 안의 사건과 30일 안의 사건은 다른 prediction task다.",items:[{label:"cutoff",note:"now",shape:"clock"},{label:"target",note:"future event",shape:"target",accent:true}]},
  {label:"Roles",title:"Local은 선택, public은 제한된 feedback, private는 최종 보고다",note:"평가 결과 하나가 바꿀 수 있는 결정의 역할을 미리 제한한다.",items:[{label:"local",note:"select",shape:"compare"},{label:"public",note:"feedback",shape:"gate"},{label:"private",note:"final",shape:"seal",accent:true}]},
]);

export const SelectionBiasViz=()=>v("selection-bias-modern","Noisy maximum","후보가 늘면 우연히 높게 나온 noise까지 고를 기회가 는다","True mean·noise·argmax·fresh evaluation을 갈라 본다",[
  {label:"Truth",title:"candidate마다 보이지 않는 true score가 있다",note:"true score가 같은 후보도 finite validation에서는 다르게 관측된다.",items:[{label:"μ",note:"true score",shape:"target",accent:true},{label:"ε",note:"noise",shape:"noise"}]},
  {label:"Observe",title:"Observed score는 true score와 validation noise의 합이다",note:"Noise는 model quality가 아니지만 selection criterion 안에는 함께 들어온다.",items:[{label:"μ",note:"quality",shape:"target"},{label:"+ ε",note:"sample noise",shape:"noise",accent:true},{label:"X",note:"observed",shape:"compare"}]},
  {label:"Select",title:"Argmax는 큰 true score와 양의 noise를 함께 좋아한다",note:"후보 수·search adaptivity·validation noise가 커질수록 위험도 커진다.",items:[{label:"scores",note:"many X",shape:"stack"},{label:"argmax",note:"choose peak",shape:"gate",accent:true}]},
  {label:"Verify",title:"선택에 쓰지 않은 data에서 frozen candidate를 다시 본다",note:"Fresh score는 selection noise와 갈라 놓은 마지막 일반화 근거다.",items:[{label:"chosen",note:"frozen",shape:"document"},{label:"fresh",note:"new noise",shape:"seal",accent:true}]},
]);

export const FeatureAvailabilityViz=()=>v("feature-availability-modern","Point in time","과거에 발생한 record와 당시에 쓸 수 있던 record를 구분한다","Event→arrival→cutoff→feature admission의 흐름이다",[
  {label:"Event",title:"현실에서 사건이 일어난 시각을 기록한다",note:"검사 채취·결제·센서 측정 시각은 아직 feature availability가 아닐 수 있다.",items:[{label:"event",note:"occurred",shape:"clock",accent:true},{label:"record",note:"raw source",shape:"document"}]},
  {label:"Arrive",title:"Source가 prediction system에 도착한 시각을 따로 기록한다",note:"Batch sync·승인·집계 지연 때문에 available time은 event time보다 늦을 수 있다.",items:[{label:"event",note:"09:50",shape:"clock"},{label:"arrive",note:"10:20",shape:"clock",accent:true}]},
  {label:"Compare",title:"Available time을 prediction cutoff와 비교한다",note:"10:00 cutoff 뒤 10:20에 도착한 값은 사건이 과거라도 거부한다.",items:[{label:"available",note:"10:20",shape:"clock"},{label:"cutoff",note:"10:00",shape:"gate",accent:true}]},
  {label:"Trace",title:"허용한 feature에서 source record까지 lineage를 남긴다",note:"Join key·window·fallback·revision을 거꾸로 따라가며 future record가 없는지 검사한다.",items:[{label:"feature",note:"value",shape:"document"},{label:"lineage",note:"source IDs",shape:"stack",accent:true}]},
]);

export const BaselineArtifactViz=()=>v("baseline-artifact-modern","First complete system","작은 model보다 먼저 빈틈없는 artifact chain을 만든다","Data→OOF→metric→test→submission을 끊김 없이 잇는다",[
  {label:"Input",title:"Data snapshot과 split manifest를 고정한다",note:"Row·group·time identity가 재현되지 않으면 뒤의 score도 같은 실험이 아니다.",items:[{label:"data",note:"snapshot",shape:"stack"},{label:"split",note:"manifest",shape:"document",accent:true}]},
  {label:"OOF",title:"모든 training row에 unseen prediction 하나씩을 만든다",note:"Coverage 0은 누락, 2는 duplicate이므로 metric을 내기 전에 멈춘다.",items:[{label:"folds",note:"train→valid",shape:"compare"},{label:"OOF",note:"coverage=1",shape:"target",accent:true}]},
  {label:"Measure",title:"OOF prediction에서 metric·fold·slice report를 만든다",note:"Notebook의 숫자가 아니라 input hash에 연결된 machine-readable report를 저장한다.",items:[{label:"OOF",note:"rows",shape:"document"},{label:"metric",note:"global·slice",shape:"compare",accent:true}]},
  {label:"Submit",title:"Test prediction의 row order와 checksum까지 봉인한다",note:"같은 명령이 OOF·test·metric·submission을 다시 만들 수 있어야 baseline이다.",items:[{label:"test",note:"prediction",shape:"document"},{label:"file",note:"checksum",shape:"seal",accent:true}]},
]);

export const PairedExperimentViz=()=>v("paired-experiment-modern","One hypothesis","Failure slice의 변경 하나와 paired evidence까지 receipt 하나로 묶는다","관찰→가설→한 축→같은 fold 비교→gate의 순서다",[
  {label:"Observe",title:"Global score가 아니라 구체적인 failure slice에서 시작한다",note:"Group C recall·긴 sequence latency처럼 눈에 보이는 failure부터 고른다.",items:[{label:"report",note:"slice",shape:"document"},{label:"failure",note:"observed",shape:"target",accent:true}]},
  {label:"Hypothesis",title:"Failure를 만들었다고 의심하는 원인을 한 문장으로 적는다",note:"예상 결과를 설명할 수 없는 변경은 탐색이 아니라 묶음 실험이 된다.",items:[{label:"failure",note:"evidence",shape:"target"},{label:"cause?",note:"testable",shape:"gate",accent:true}]},
  {label:"Pair",title:"같은 fold에서 candidate에서 baseline을 빼 차이를 만든다",note:"서로 다른 fold의 score를 빼면 data difficulty가 model change에 섞인다.",items:[{label:"baseline",note:"same fold",shape:"compare"},{label:"candidate",note:"one change",shape:"compare",accent:true}]},
  {label:"Gate",title:"Quality·slice·latency·memory gate로 채택을 결정한다",note:"Reject도 다음 질문을 좁혀 주는 artifact이며, 결과를 보고 gate를 바꾸면 adaptation이다.",items:[{label:"delta",note:"fold·slice",shape:"document"},{label:"decision",note:"accept/reject",shape:"seal",accent:true}]},
]);

export const SubmissionControlViz=()=>v("submission-control-modern","External feedback","제출 파일과 decision-changing feedback은 서로 다른 ledger에 센다","Submit→observe→adapt count→freeze→manifest의 흐름이다",[
  {label:"Submit",title:"upload가 모두 adaptive feedback은 아니다",note:"Schema 수정·같은 candidate 재실행은 score를 보고 다음 선택을 바꾼 사건과 구분한다.",items:[{label:"file",note:"upload",shape:"document"},{label:"score",note:"observed",shape:"target",accent:true}]},
  {label:"Count",title:"External score가 뒤의 결정을 바꾼 횟수만 budget에 더한다",note:"upload 20번 중 decision-changing feedback이 6번이면 B_used=6이다.",items:[{label:"feedback",note:"changed choice",shape:"noise"},{label:"budget",note:"used 6",shape:"gate",accent:true}]},
  {label:"Freeze",title:"Budget과 종료 조건에서 candidate·recipe를 동결한다",note:"동결한 뒤 새 external score를 보고 다시 고치면 지금의 holdout은 selection data가 된다.",items:[{label:"candidate",note:"frozen",shape:"document"},{label:"gate",note:"stop",shape:"seal",accent:true}]},
  {label:"Manifest",title:"Run부터 row order·checksum·rollback까지 제출에 잇는다",note:"Manifest는 선택을 고쳐 주지 않지만 결과를 재생하고 이전 artifact로 돌아갈 수 있게 한다.",items:[{label:"artifacts",note:"lineage",shape:"stack"},{label:"manifest",note:"sealed",shape:"seal",accent:true}]},
]);
