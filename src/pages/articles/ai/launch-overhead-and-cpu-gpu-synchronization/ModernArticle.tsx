import {Link} from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import {CitationBlock} from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {CodeSidebar,CodeViewButton,useCodeSidebar} from "@/components/code";
import {codeRefs,fileTrees,projectMetas} from "./codeRefs";
import SubmissionTimelineViz from "./viz/SubmissionTimelineViz";
import SyncScopeStreamsViz from "./viz/SyncScopeStreamsViz";
import InflightDepthViz from "./viz/InflightDepthViz";
import ValueNeedBranchViz from "./viz/ValueNeedBranchViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {ASYNC_FLOW,EOS_FLOW,FINITE_FLOW,GRAPH_FLOW,LIMITS_FLOW,NAMES_FLOW,NUMPY_FLOW,OBSERVATION_FLOW,PICTURE_FLOW,REVIEW_FLOW,WAITING_FLOW} from "./viz/section-flows.shorts";
import FirstRoundTraceViz from "./viz/FirstRoundTraceViz";
import StartRuleViz from "./viz/StartRuleViz";
import SubmissionShapesViz from "./viz/SubmissionShapesViz";
import IntervalBottleneckViz from "./viz/IntervalBottleneckViz";
import FirstVsRepeatViz from "./viz/FirstVsRepeatViz";
import MeasureSpanViz from "./viz/MeasureSpanViz";
import ItemReadPathViz from "./viz/ItemReadPathViz";
import EventPathsViz from "./viz/EventPathsViz";
import CopyLifetimeViz from "./viz/CopyLifetimeViz";
import ReplaySameEndViz from "./viz/ReplaySameEndViz";
import {ExecutionKernelMapReturn,ExecutionKernelSeriesLocator} from "../shared/ExecutionKernelSeriesLocator";
const prose="prose prose-neutral max-w-none dark:prose-invert";
export default function LaunchOverheadArticle(){const sidebar=useCodeSidebar();const code=(key:string,label:string)=><div className="my-6"><CodeViewButton label={label} onClick={()=>sidebar.open(key,codeRefs[key])}/></div>;return <><ExecutionKernelSeriesLocator current="submission"/><div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">1. 계산이 빨라도 다음 일을 기다릴 수 있다</h2><SubmissionTimelineViz/><div className={prose}>
<p>빠른 계산 장치를 붙였는데도 결과가 기대만큼 빨리 나오지 않을 때가 있다. 일을 정해 전달하는 쪽이 다음 지시를 준비하는 사이에 계산하는 쪽이 비어 있기 때문일 수 있다. 반대로 계산이 길면 전달을 빨리 해도 마지막 결과가 나오는 시각은 거의 그대로다. 바꿀 곳은 어느 쪽이 기다리는지를 본 다음에야 보인다.</p>
<p>그래서 준비하는 쪽과 계산하는 쪽의 시계를 나란히 놓고, 일을 전달한 시각, 계산이 끝난 시각, 다음 결과가 나올 때까지의 간격을 따로 읽어 보자. 같은 연산을 세 번 반복하면서 기다리는 위치만 바꾸면 세 시간의 차이가 드러난다.</p>
<p>기다림을 무조건 없애자는 것은 아니다. 이미 정해진 다음 일은 미리 전달해도 되는지, 아니면 앞의 답을 실제로 읽어야 다음 일을 고를 수 있는지를 가려야 한다. 그 구분이 라이브러리의 어떤 호출로 나타나는지는 마지막에 확인한다.</p>
</div></section>
<section id="black-box" data-teach-level="B" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">2. 전달한 일과 끝난 일은 따로 적는다</h2><ValueNeedBranchViz /><div className={prose}>
<p>큰 흐름은 세 부분이다. 준비하는 쪽이 다음 작업을 정해 전달하면 그 작업은 순서를 기다리고, 계산하는 쪽이 앞의 결과를 받아 실행한다. 지시를 받았다고 답이 생기지는 않으니, 답을 읽으려는 쪽은 그 답을 만드는 계산까지 끝났는지 확인해야 한다.</p>

<p>다음 작업이 앞 결과에 2를 곱하는 일이라고 해 보자. 준비하는 쪽은 앞 결과의 숫자를 직접 알 필요가 없고, 결과가 놓일 자리와 그 뒤에 실행하라는 순서만 전달하면 된다. 앞 결과는 계산하는 쪽이 실제로 2를 곱할 때 읽는다.</p>
<p>“앞 결과가 18이면 멈추고 아니면 계속한다”는 결정은 사정이 다르다. 준비하는 쪽이 이 결정을 내린다면 18인지 알 때까지 다음 작업을 확정할 수 없다. 계산에 데이터가 필요한 때와 다음 지시를 고르려고 데이터가 필요한 때를 나눠 보면 어떤 기다림을 겹칠 수 있는지가 드러난다.</p>
</div></section>
<section id="case" data-teach-level="0" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">3. 같은 두 연산 세 회</h2><FirstRoundTraceViz /><div className={prose}>
<p>(가정) 처음 값 3에 1을 더하고 2를 곱한다. 첫 회는 3 → 4 → 8이고, 같은 두 연산을 다시 하면 8 → 9 → 18, 세 번째는 18 → 19 → 38이 된다. 세 회를 모두 하기로 미리 정했으므로 준비하는 쪽은 중간 숫자를 읽지 않고도 다음 지시를 고를 수 있다고 가정한다.</p>
<p>한 회를 준비하는 데 2 μs, 연산 하나의 지시를 전달하는 데 3 μs가 든다고 두고, 계산 하나는 2 μs다. 지시가 완전히 전달된 뒤에야 계산을 시작할 수 있다. 두 계산은 앞뒤 관계가 있어 동시에 돌리지 않지만, 전달과 계산은 겹칠 수 있다.</p>

<p>첫 회에서 준비는 0–2 μs, 첫 지시 전달은 2–5 μs다. 첫 계산이 5–7 μs에 돌아 4를 만드는데, 두 번째 지시는 5–8 μs에 전달하니 이 계산과 겹친다. 두 번째 계산은 8 μs에 시작해 10 μs에 답 8을 내놓는다.</p>
<p>전달하는 쪽은 두 번째 지시를 다 보낸 8 μs부터 다음 회를 준비해도 된다. 앞 계산은 10 μs에야 끝나지만 다음 계산이 쓸 결과의 자리는 이미 정해져 있어서, 값 8을 아직 직접 읽지 못했다는 이유만으로 다음 지시를 만들지 못하는 것은 아니다.</p>
<p>여기서 8이라는 숫자는 두 번 나온다. 데이터 8은 첫 회의 답이고 8 μs는 두 번째 지시를 다 보낸 시각인데, 숫자가 같은 것은 우연일 뿐이다. 데이터 8을 쓸 수 있는 시각은 10 μs다. 그래서 값의 변화와 시간표는 따로 따라간다.</p>
</div></section>
<section id="picture" data-teach-level="1" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">4. 빈 구간이 말해 주는 기다림의 위치</h2><ShortExplainer spec={PICTURE_FLOW}/><div className={prose}>
<p>세 회의 지시를 미리 보내면 각 회의 답은 10·18·26 μs에 나온다. 준비하는 쪽은 24 μs에 일을 다 전달하고 계산하는 쪽은 26 μs에 끝나는데, 계산 여섯 개에 실제로 쓴 시간의 합은 12 μs다. 세 숫자는 저마다 다른 구간을 센 것이다.</p>
<p>매회 답을 확인한 뒤에 다음 준비를 시작하면 완료 시각은 10·20·30 μs가 된다. 첫 회의 8 μs부터 다음 준비를 하던 구간이 사라져 10 μs부터 준비하고, 두 번째 회가 끝난 20 μs에도 같은 일이 되풀이된다. 연산과 답은 같은데 마지막 완료만 4 μs 늦다.</p>
<p>이미 정해진 두 연산의 목록을 한 번에 전달할 수도 있다고 가정해 보자. 목록 전달 비용만 1 μs로 바꾸면 첫 회는 0–2 μs에 준비하고 2–3 μs에 목록을 보내며, 계산은 3–5·5–7 μs에 이어진다. 계산 두 개가 하나로 합쳐진 것은 아니다.</p>
<p>그 목록을 미리 보내는 세 회는 7·11·15 μs에 끝나고, 매회 끝날 때까지 기다리면 7·14·21 μs다. 기다림이 남아도 하나씩 전달하며 기다리던 30 μs보다는 빠르다. 어느 비용을 줄였는지 보려면 기다림의 유무와 전달 방식이라는 두 조건을 따로 바꿔야 한다.</p>
</div></section>
<section id="why" data-teach-level="2" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">5. 두 시계를 맞추는 규칙</h2><StartRuleViz /><div className={prose}>
<p>계산을 시작하는 조건은 두 가지다. 지시가 도착해야 하고 앞 계산도 끝나야 한다. 첫 회의 두 번째 계산은 앞 결과가 7 μs에 준비되지만 지시가 8 μs에 도착한다. 늦은 쪽인 8 μs까지 기다리는 규칙 덕분에 결과가 올바르게 나온다.</p>
<p>목록을 함께 전달하면 두 지시가 모두 3 μs에 도착해 있다. 그래도 두 번째 계산은 첫 결과가 나오는 5 μs부터다. 빨리 전달한다고 앞뒤 계산의 순서가 없어지지는 않으며, 전달이 충분히 빠르면 기다림의 원인이 계산 쪽으로 옮겨 간다.</p>
<p>준비하는 쪽이 답을 읽을 때도 규칙이 필요하다. 첫 회의 답 8을 8 μs에 읽으려 하면 계산이 아직 끝나지 않아 10 μs까지 기다려야 올바른 값을 얻는다. 읽는 일을 줄이고 싶다면 그 값 없이 다음 일을 정할 수 있는지부터 확인한다.</p>
<p>모든 지시를 끝없이 앞서 보낼 수 있다고 본 것도 한계다. 실제 프로그램은 처리 중인 요청과 그 요청이 쓰는 공간을 남겨 둘 수 있는 양이 정해져 있어, 일을 너무 많이 앞서 보냈다면 완료를 기다려 자리를 돌려받아야 한다. 이 기다림이 계산 순서를 어겨도 된다는 허가는 아니다.</p>
<p>작은 사례에서 필요한 부품의 역할은 이제 정해졌다. 일을 전달하는 경로, 순서를 보존하는 실행열, 완료를 확인하는 지점이다. 다음부터는 각각을 실제 이름으로 부르며 같은 여섯 계산이 언제 실행되는지 다시 추적해 보자.</p>
</div></section>
<section id="names" data-teach-level="3" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">6. 역할에 CPU와 GPU의 이름 붙이기</h2><ShortExplainer spec={NAMES_FLOW}/><div className={prose}>
<p>준비하고 지시를 전달하는 쪽이 이 사례의 CPU이고, 실제 연산을 실행하는 쪽이 GPU다. GPU에 전달하는 실행 단위는 kernel이라고 부른다. CPU에서 호출이 돌아온 일과 GPU kernel이 끝난 일은 별개의 사건이다.</p>
</div><TermBreakdown title="역할 → 이름 → 이 글의 숫자" items={[
{term:"Host launch overhead",description:"Host는 여기서 CPU 쪽이다. Kernel 실행을 요청하는 호출 경로가 쓰는 시간을 가리키며, 어디까지 잴지 경계부터 정해야 한다.",example:"가정한 kernel당 전달 시간 3 μs",boundary:"Python 준비·dispatcher·driver 중 무엇을 넣었는지에 따라 값이 달라진다. 모든 크기와 환경에서 일정한 상수는 아니다."},
{term:"CUDA stream",description:"GPU 작업의 앞뒤 실행 순서를 나타내는 실행열이다. 같은 stream에서는 뒤 작업이 앞 작업의 결과를 이어 쓸 수 있다.",example:"+1 뒤에 ×2, 세 회를 같은 순서로 제출",boundary:"서로 다른 stream 사이에는 필요한 데이터 의존성을 따로 연결해야 한다."},
{term:"CPU–GPU synchronization",description:"여기서는 CPU가 GPU 작업의 완료를 확인하며 기다리는 지점을 가리킨다. GPU 작업끼리 순서를 잇는 동기화도 있으니 주체를 함께 말한다.",example:"매회 답을 읽고 다음 준비를 시작",boundary:"Stream 하나를 기다리는 호출과 장치 전체를 기다리는 호출은 범위가 다르다."},
{term:"CPU submission bottleneck",description:"CPU가 다음 작업을 전달하는 속도가 전체 반복의 진행 속도를 묶어 두는 상태다.",example:"한 회 준비·전달 8 μs, GPU 계산 합계 4 μs",boundary:"첫 결과 지연과 장기 반복 간격은 따로 계산한다."},
{term:"GPU starvation",description:"다음에 필요한 작업이 아직 준비되지 않아 GPU 실행열이 비는 현상이다.",example:"첫 회 7–8 μs에는 다음 지시가 아직 도착하지 않음",boundary:"GPU가 빈 시간을 봤다는 것만으로 CPU가 원인이라고 확정할 수는 없다."},
{term:"CUDA Graph replay",description:"미리 준비해 둔 작업과 의존성의 기록을 다시 제출하는 실행이다. 이 사례에서는 두 kernel의 제출을 묶는다.",example:"가정한 목록 제출 1 μs와 실제 계산 두 개",boundary:"기록과 주소의 계약은 CUDA Graph 글에서 다룬다. Replay한다고 kernel fusion이 자동으로 따라오는 것은 아니다."}
]}/><ContentBoundary article="launch-overhead-and-cpu-gpu-synchronization"/></section>
<section id="async-trace" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">7. CPU와 GPU에서 따라가는 같은 세 회</h2><ShortExplainer spec={ASYNC_FLOW}/><div className={prose}>
<p>첫 회의 CPU 준비와 두 launch는 0–2·2–5·5–8 μs이고, GPU는 5–7 μs에 4를, 8–10 μs에 8을 만든다. CPU는 8–10 μs에 다음 회를 준비할 수 있다. 어디에 1을 더하고 어느 결과에 2를 곱할지만 준비하면 되니 값 8을 CPU로 가져올 일은 아직 없다.</p>
<p>두 번째 회의 launch는 10–13·13–16 μs이고 GPU는 13–15 μs에 9를, 16–18 μs에 18을 만든다. 세 번째 회는 CPU가 16–18 μs에 준비하고 18–21·21–24 μs에 launch하며, GPU가 21–23 μs에 19를, 24–26 μs에 38을 만들면 끝난다.</p>
<p>CPU가 한 회를 제출하는 데는 준비 2에 launch 3을 두 번 더한 8 μs가 걸리고, 이 사례의 완료 간격도 8 μs다. GPU 계산 두 개의 합계 4 μs만 봐서는 다음 회가 언제 시작할지 알 수 없는데, 다음 지시가 도착하기를 기다리는 빈 구간이 있어서다.</p>
</div></section>
<section id="waiting-trace" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">8. 값을 읽는 위치가 다음 준비를 늦춘다</h2><ShortExplainer spec={WAITING_FLOW}/><div className={prose}>
<p>이번에는 첫 회 뒤에 CPU가 답을 읽게 바꿔 보자. 추가 복사와 대기 호출 자체의 비용을 0으로 둔 모형에서도 CPU는 10 μs까지 기다린다. 다음 회 준비가 10–12 μs로 밀리면서 launch는 12–15·15–18 μs, GPU 계산은 15–17·18–20 μs가 된다.</p>
<p>두 번째 답을 읽고 나서 세 번째를 준비하면 마지막 결과는 30 μs에 나온다. CPU에서 보이는 대기 시간의 일부는 GPU가 필요한 계산을 마치는 시간이라, 대기 호출 한 줄을 지운다고 그 계산이 사라지지는 않는다. 전체 시간은 다음 준비를 그 계산과 겹칠 수 있을 때 줄어든다.</p>
<p>추론 실행기라면 요청을 고르는 일과 결과를 전달할 형태로 바꾸는 일에도 CPU 시간이 든다. 이런 작업이 실행을 제한하는 상태가 runtime CPU bottleneck이다. 샘플링은 실행기마다 CPU와 GPU 중 어디서 하는지가 다를 수 있으니, 모든 sampler 시간을 CPU 비용에 넣으면 안 된다.</p>
</div></section>
<section id="graph-comparison" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">9. 묶어 제출해도 남는 비용</h2><ShortExplainer spec={GRAPH_FLOW}/><div className={prose}>
<p>CUDA Graph로 두 kernel을 묶어 제출하는 시간을 1 μs라고 해 보자. 0–2 μs에 첫 준비, 2–3 μs에 제출하면 GPU는 3–5·5–7 μs에 계산하고, CPU는 3–5 μs에 다음 회를 준비해 5–6 μs에 다음 기록을 낸다. 두 번째 회가 도는 구간은 앞 계산이 끝나는 7 μs부터 11 μs까지다.</p>
<p>세 번째 기록은 8–9 μs에 제출되고 GPU는 11–15 μs에 계산한다. CPU 제출이 끝난 9 μs를 전체 완료시간이라고 보고하면 아직 실행하지 않은 구간이 빠진다. Graph replay latency라고 적을 때도 host 호출의 길이인지 마지막 GPU 작업 완료까지인지 경계를 밝혀야 한다.</p>
<p>매회 완료를 기다리는 graph 실행은 7·14·21 μs에 끝난다. 동기화가 있어도 eager의 10·20·30 μs보다 빠르지만, 미리 제출한 graph의 마지막 완료 15 μs까지는 줄이지 못한다. 남은 비용은 CPU 준비, 제출, 결과 대기를 따로 봐야 찾을 수 있다.</p>
</div><SubmissionShapesViz /><div className={prose}>
<p>Fusion은 kernel을 합쳐 전달 횟수와 중간 데이터 이동 등을 바꾸고, batch는 한 작업에 넣는 데이터 양을 바꾼다. Graph는 이 사례처럼 kernel을 그대로 둔 채 반복 제출 경로를 줄일 수 있다. 셋을 모두 “kernel당 CPU 비용은 같고 분모만 커진다”로 설명하면 바뀐 실행 내용과 새 비용을 놓친다.</p>
</div></section>
<section id="finite-and-steady" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">10. 첫 완료시간과 반복 간격은 다른 식</h2><ShortExplainer spec={FINITE_FLOW}/><div className={prose}>
<p>같은 일을 여러 번 해도 첫 결과는 첫 launch를 기다려야 한다. 준비 시간을 S, kernel 수를 N, kernel당 제출 시간을 L, 실행 시간을 E라고 가정하자. j번째 제출이 S+jL에 끝나면 그 계산은 이 시각과 앞 계산 완료 중 늦은 때에 시작한다.</p>
</div><ExplainedFormula question="빈 실행열에 제출한 한 회는 정확히 언제 끝날까?" idea="첫 계산은 준비와 첫 제출을 마친 뒤에 시작한다. 그다음 계산부터의 간격은 제출 L과 실행 E 중 긴 쪽이다." formula={String.raw`r_j=S+jL,\quad e_j=\max(r_j,e_{j-1})+E,\quad T_1=S+L+E+(N-1)\max(L,E)`} annotatedFormula={String.raw`\begin{aligned}r_j&=S+jL\\e_0&=0\\e_j&=\max(r_j,e_{j-1})+E\\T_1&=\underbrace{S+L+E}_{\text{첫 계산 완료}}\\&\quad +(N-1)\max(L,E)\end{aligned}`} operations={[{expression:String.raw`\max(r_j,e_{j-1})`,annotation:"지시와 앞 결과가 모두 준비된 때를 고름"},{expression:String.raw`\begin{gathered}S+L+E\\[4pt]+(N-1)\max(L,E)\end{gathered}`,annotation:"첫 완료에 나머지 동일 계산의 간격을 더함"}]} terms={[{symbol:"S,L,E",name:"세 시간",description:"회별 CPU 준비, kernel당 CPU 제출, kernel당 GPU 실행 시간이다. 모두 같은 시간 단위를 쓴다."},{symbol:"N,j",name:"계산 개수와 순서",description:"N은 양의 정수이고 j는 1부터 N까지다."},{symbol:"r_j,e_j,T_1",name:"제출과 완료",description:"j번째 제출 완료, j번째 실행 완료, 빈 실행열에서 첫 회 전체 완료다."}]} assumptions={["실행시간이 E로 같은 kernel N개가 단일 stream에 순서대로 들어간다.","지시는 제출이 끝날 때 도착하며, 초기화·복사·동기화 호출 자체의 추가 비용은 뺀다."]} interpretation="S=2, L=3, E=2, N=2이면 첫 완료는 2+3+2+3=10 μs다. 매회 이 완료를 기다린다면 같은 10 μs를 다시 쓴다."/>
<IntervalBottleneckViz /><div className={prose}><p>미리 정해진 일을 끝없이 앞서 제출할 수 있는 이상 모형이라면 장기 평균 완료 간격은 max(S+NL, NE)다. CPU의 한 회 제출량과 GPU의 한 회 실행량 중 큰 쪽이 처리율을 묶기 때문이다. 이 식은 첫 결과 지연을 말하지 않으며, 시간 변동, 다음 답을 보고 고르는 분기, 유한한 미완료 작업 한도가 생기면 그대로 쓰지 못한다.</p>
<p>우리 사례는 CPU 8 μs와 GPU 4 μs를 견주어 간격이 8 μs다. Graph의 장기 간격은 max(S+G, NE)여서 G=1이면 max(3,4)=4 μs다. 첫 graph 완료는 S+G+NE=7 μs이므로 세 회 완료가 7·11·15 μs로 나온다.</p>
</div><ProgressiveDetail title="300개 kernel 사례에서는 첫 실행도 항상 빨라질까?" preview="가정한 graph 제출 비용이 첫 eager 제출보다 크면 첫 결과는 늦고 반복 간격은 짧아질 수 있다." defaultOpen>
<FirstVsRepeatViz />
<p>(가정) S=1 ms, N=300, L=0.005 ms이고 각 kernel의 E는 2/300 ms로 같다. E가 L보다 크므로 첫 완료는 1+0.005+2=3.005 ms다. 미리 제출한 반복 간격은 max(2.5,2)=2.5 ms여서 세 회 완료가 3.005·5.505·8.005 ms가 된다.</p>
<p>Graph 제출 G를 0.06 ms로 두면 첫 완료는 1+0.06+2=3.06 ms다. 첫 결과는 0.055 ms 늦지만 반복 간격이 max(1.06,2)=2 ms라서 세 회 완료는 3.06·5.06·7.06 ms다. 매회 완료를 기다리면 eager 3.005 ms와 graph 3.06 ms가 되풀이되니, 이 조건에서는 graph가 더 느리다.</p>
<p>처음부터 GPU 계산 합계를 4 ms로 바꾸면 첫 eager 완료는 5.005 ms다. 제출 비용 1.5 ms가 장기 처리율을 제한하지 않는다고 첫 제출 지연까지 모두 숨는 것은 아니다. 실제 token 간격에는 샘플링과 전송 등도 들어갈 수 있으니, 이 모형의 완료 간격을 그대로 사용자의 TPOT라고 부르지 않는다.</p>
</ProgressiveDetail></section>
<section id="measurement" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">11. 측정의 시작과 끝부터 표시하기</h2><MeasureSpanViz /><div className={prose}>
<p>기본 eager 세 회를 동기화 없는 CPU 타이머로 제출 직전부터 마지막 호출 반환까지 재면 24 μs가 나온다. 마지막 결과가 완료될 때까지 기다려 재면 26 μs이고, GPU kernel 시간의 합은 12 μs다. 더 작은 숫자를 얻었다고 같은 작업을 더 빨리 마쳤다고 주장할 수는 없다.</p>
<p>전체 0–26 μs 가운데 GPU가 계산한 비율은 12/26=6/13, 약 46.15%다. 첫 준비의 영향을 뺀 이 모형의 반복 구간에서는 회마다 4/8=50%이고, 준비 없이 제출 L=5 μs·실행 E=4 μs만 반복하는 별도 모형의 장기 비율은 4/5=80%다. 구간과 조건이 다른 비율은 섞지 않는다.</p>
<p>CUDA event로는 실행열에 기록한 두 시점 사이의 경과시간을 잴 수 있다. 그 사이에 GPU가 다음 지시나 의존성을 기다린 시간도 들어갈 수 있어 kernel 실행시간의 합과 같다고 가정하지 않는다. 완료를 확인한 다음 시간을 읽고, CPU 벽시계와 event가 각각 어느 범위를 재는지 적어 둔다.</p>
<p>실제 비교는 초기화와 준비 실행을 마친 뒤에 같은 입력·같은 batch·같은 출력 조건에서 한다. 첫 graph 준비와 첫 replay는 반복 replay와 따로 재고 필요한 반복 횟수도 남긴다. Profiler는 호출과 빈 구간의 관계를 보여 주지만 짧은 호출 자체를 느리게 만들 수 있어, 전체 완료시간 측정과 함께 읽는다.</p>
</div><CitationBlock type="code" citeKey={1} source="NVIDIA CUDA Runtime 13.4 · Event Management / PyTorch 2.14 CUDA semantics" href="https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__EVENT.html">Event는 기록 사이의 경과시간을 계산한다. 이 글의 24·26·12 μs는 실측이 아닌 설명용 시간표이며 event API로 잰 결과가 아니다.</CitationBlock></section>
<section id="source-item" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">12. 한 값을 읽는 호출은 어디서 기다릴까?</h2><ItemReadPathViz /><div className={prose}>
<p>실제 PyTorch 2.14.0의 <code>item</code>부터 읽어 보자. 원문 revision은 <code>2b3ec34829036a65cd9d1398ea72a0167dc37470</code>으로 고정했다. 이 함수는 원소가 하나인지 검사한 뒤 일반 tensor를 <code>_local_scalar_dense</code>로 넘긴다. 희소·양자화 tensor에는 별도 분기가 있으므로 여기서는 일반 CUDA scalar 하나를 다룬다.</p>
</div>{code("item","PyTorch · item에서 한 원소 확인과 분기")}<div className={prose}>
<p>CUDA 구현은 CPU에 원소 하나를 담을 공간을 만들고, 현재 stream에서 GPU 값을 그곳으로 복사한다. 이 공간은 복사에 쓰기 좋게 페이지를 고정한 pinned memory로, 원문의 size는 1이고 pin_memory는 true다. 복사가 끝나면 그 한 원소를 읽어 CPU 쪽 Scalar로 돌려준다.</p>
<p>핵심은 복사 helper의 이름이 아니라 그 안의 두 줄이다. CUDA 분기는 <code>cudaMemcpyAsync</code>를 부른 다음 <code>cudaStreamSynchronize</code>를 부른다. 비동기 복사를 제출해도 곧바로 그 stream을 기다린 뒤에야 읽게 되어 있다. 원문 앞쪽에는 ROCm 조건 분기도 있고, 일부 장치의 직접 읽기 경로 역시 stream 완료 확인을 거친다.</p>
</div>{code("scalar","PyTorch · 한 값을 옮기는 CPU 자리와 현재 stream")}{code("copy-sync","PyTorch · 비동기 복사 뒤 실제 완료 대기")}<div className={prose}>
<p>우리 사례의 첫 회를 같은 stream에 올린 뒤 8 μs에 <code>.item()</code>을 부른다고 해 보자. 값 8은 10 μs에 만들어지니 적어도 그 계산이 끝날 때까지 기다려야 한다. 기본 모형은 복사와 호출 자체의 추가 비용을 0으로 두었으며, 실제 호출 시간을 2 μs로 쟀다는 뜻은 아니다.</p>
</div><CitationBlock type="code" citeKey={2} source="PyTorch v2.14.0 · Scalar.cpp, CUDAScalar.cu, CUDAFunctions.h" href="https://github.com/pytorch/pytorch/blob/2b3ec34829036a65cd9d1398ea72a0167dc37470/aten/src/ATen/native/cuda/CUDAScalar.cu#L57-L69">일반 CUDA scalar를 읽는 경로를 전체 원문 파일과 함께 보존했다. 현재 stream의 올바른 데이터 의존성이 이미 설정돼 있다고 가정한다.</CitationBlock></section>
<section id="source-scope" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">13. 기다리는 범위와 기다리는 주체</h2><SyncScopeStreamsViz /><div className={prose}>
<p>(가정) 앞서 추적한 실행열 A의 마지막 계산은 26 μs에 끝나고, 독립 실행열 B에는 50 μs에 끝나는 작업이 있다. 추가 호출 비용을 무시하면 A만 기다린 CPU는 26 μs에 움직이지만 장치 전체의 선행 작업을 기다리면 B 때문에 50 μs까지 멈춘다. A가 B에 의존한다면 A의 기다림에도 그 영향이 번지므로 “독립” 조건이 필요하다.</p>
<p><code>torch.cuda.synchronize()</code>의 Python 원문은 대상 장치를 골라 native 함수를 부른다. 그 연결 함수는 <code>device_synchronize</code>로 내려가고 끝에는 <code>cudaDeviceSynchronize</code>가 있다. <code>.item()</code>에서 본 stream 단위 호출과는 범위가 다르다.</p>
</div>{code("device-python","PyTorch · 선택한 장치의 모든 stream 완료 대기")}{code("device-native","PyTorch · device_synchronize의 CUDA 호출")}<div className={prose}>
<p><code>A.wait_stream(B)</code>는 CPU가 B의 답을 읽는 호출이 아니다. B에 완료 표시인 event를 기록하고 A의 이후 작업이 그 표시를 기다리게 잇는 일이라, CPU는 이후 코드를 계속 진행할 수 있다. 호출 뒤에 B에 새로 추가한 작업까지 자동으로 기다리는 것도 아니다.</p>
<p>그러니 “동기화가 queue를 모두 비운다”는 설명은 너무 넓다. 어떤 CPU 대기는 A의 선행 작업만 대상으로 하고, 어떤 의존성은 CPU를 세우지 않고 GPU 실행열끼리 잇는다. wait라는 단어를 만나면 누가 무엇의 완료를 기다리는지부터 확인한다.</p>
</div>{code("stream-wait","PyTorch · wait_stream의 기록과 의존성 연결")}</section>
<section id="source-events" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">14. wait와 synchronize가 각각 호출하는 네이티브 함수</h2><EventPathsViz /><div className={prose}>
<p>Event는 어느 실행 지점까지 끝났는지 표시하는 객체다. Python <code>event.wait(A)</code>가 native의 wait에 A를 넘기면 연결된 C++ 함수가 <code>CUDAEvent.block(A)</code>를 부르고, 그 안의 <code>cudaStreamWaitEvent</code>가 A의 작업 순서를 잇는다. block이라는 메서드 이름만 보고 CPU를 세운다고 판단하면 이 경로를 잘못 읽는다.</p>
</div>{code("event-python","PyTorch · Event의 record·wait·synchronize")}{code("event-native","PyTorch · Python 메서드와 C++ 연결")}{code("event-wait","PyTorch · block이 실행열에 넣는 의존성")}<div className={prose}>
<p><code>event.synchronize()</code>는 다른 경로로 간다. 이미 만든 event라면 <code>cudaEventSynchronize</code>를 불러 그 지점이 완료될 때까지 CPU가 기다린다. A의 마지막 작업 뒤에 기록한 event는 이 가정에서 26 μs까지의 A를 가리키며, 별개의 B가 50 μs까지 돌고 있다고 그 범위가 장치 전체로 넓어지지는 않는다.</p>
<p>Event를 만들 때의 <code>blocking=True</code>는 이 host 대기의 방식을 고르는 flag다. CUDA 문서는 CPU를 재우는 blocking 방식과 busy-wait 방식을 구별한다. 이 옵션이 <code>event.wait(A)</code>를 결과를 읽는 CPU 대기로 바꾸지는 않는다. 고정한 Python class의 짧은 생성자 설명보다 실제 연결 함수와 CUDA API의 범위를 함께 읽어야 한다.</p>
</div>{code("event-sync","PyTorch · CPU가 event 완료를 기다리는 경로")}<CitationBlock type="code" citeKey={3} source="CUDA Runtime 13.4 · cudaEventCreateWithFlags / cudaEventSynchronize" href="https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__EVENT.html">blocking flag는 cudaEventSynchronize를 호출한 host thread가 기다리는 방식을 정한다. Stream 의존성과 host 완료 대기를 구분하는 근거다.</CitationBlock></section>
<section id="source-numpy" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">15. CPU가 값을 읽는지는 원문 분기로 확인</h2><ShortExplainer spec={NUMPY_FLOW}/><div className={prose}>
<p>CUDA tensor에 기본 <code>.numpy()</code>를 부르면 알아서 CPU 값을 가져올 것처럼 생각하기 쉽다. 그러나 고정한 원문의 <code>force=False</code> 분기는 tensor가 CPU에 있는지 검사하고, CUDA tensor라면 여기서 오류를 낸다. 이 호출을 암묵적 동기화 목록에 그냥 넣으면 동작을 잘못 설명하게 된다.</p>
<p><code>force=True</code>면 그 검사를 건너뛰고 <code>detach().cpu().resolve_conj().resolve_neg()</code> 경로로 준비한다. GPU 값 38을 NumPy에서 읽으려면 그 값이 준비되고 CPU로 옮겨지는 과정이 필요하다. 반환 배열이 늘 원래 CUDA tensor의 저장 공간을 공유하는 것도 아니다.</p>
</div>{code("numpy","PyTorch · NumPy의 기본 거부와 force 변환 경로")}<div className={prose}>
<p>값을 보이려는 <code>print(tensor)</code>나 scalar의 참·거짓 판정도 데이터 읽기를 요구할 수 있다. shape처럼 이미 CPU에 있는 메타데이터를 확인하는 일까지 GPU 결과 읽기로 세면 안 된다. 함수 이름만 늘어놓기보다 해당 입력의 값이 CPU로 넘어오는 경로를 확인하는 편이 정확하다.</p>
</div><CitationBlock type="code" citeKey={4} source="PyTorch 2.14 · Tensor.numpy / pinned tensor_numpy.cpp" href="https://docs.pytorch.org/docs/2.14/generated/torch.Tensor.numpy.html">기본 변환의 CPU 조건과 force=True의 CPU 변환을 구별한다. 공식 문서의 설명을 실제 tensor_to_numpy 분기와 대조했다.</CitationBlock></section>
<section id="copy-overlap" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">16. 복사를 예약한 것과 끝난 것은 다르다</h2><CopyLifetimeViz /><div className={prose}>
<p>메모리 복사도 제출과 완료를 나눠 봐야 한다. <code>non_blocking=True</code>로 CPU가 일찍 돌아왔다고 GPU가 쓸 입력이 이미 다 도착한 것은 아니다. 같은 stream의 뒤 계산은 복사 순서를 지키지만, 다른 stream에서 그 입력을 읽으려면 필요한 의존성을 연결해야 한다.</p>
<p>복사와 독립 계산이 실제로 겹치려면 두 작업을 함께 처리할 하드웨어 여유가 있어야 한다. PyTorch 공식 예시는 pinned CPU 메모리, 별도 stream, 사용할 수 있는 복사 엔진이라는 조건에서 겹침을 보여 준다. pinned와 non_blocking 두 옵션만 적는다고 모든 코드의 겹침이 보장되지는 않는다.</p>
</div><div className={prose}>
<p>수명도 따져야 한다. CPU에서 GPU로 옮기는 pinned 원본을 복사가 끝나기 전에 덮어쓰면 GPU가 잘못된 값을 받을 수 있고, GPU에서 CPU로 비동기 복사한 결과는 완료를 확인하기 전에 CPU 계산에 쓰면 안 된다. CPU 호출이 돌아온 것이 각 버퍼를 안전하게 읽고 쓰는 시각을 알려 주지는 않는다.</p>
<p>pageable 메모리를 <code>pin_memory()</code>로 바꾸는 호출 자체에도 CPU 복사 비용이 든다. 매번 직전에 고정하면 이득이 없어질 수도 있어, 미리 준비한 pinned 버퍼를 쓰는 경우와 비용을 나눠 잰다. 이 역시 해당 입력과 실행 조건에서 잰 값으로 판단한다.</p>
</div><ProgressiveDetail title="cudaMemcpy는 언제 CPU에 돌아올까?" preview="방향과 host 메모리 종류에 따라 반환 조건이 다르다. pageable 복사를 전부 같은 동작으로 설명할 수는 없다.">
<p>CUDA 13.4 문서를 보면 동기 형태의 pageable host→device 복사는 먼저 stream을 동기화하고 staging 버퍼로 옮긴 뒤 반환할 수 있다. 최종 GPU 전송까지 늘 끝났다는 뜻은 아니다. Pinned host→device의 동기 형태와 device→host의 동기 형태도 문서의 각 조건을 따로 확인한다.</p>
<p>Async API도 pageable 메모리의 staging 때문에 host를 기다리게 할 수 있다. 함수명에 Async가 있으면 어느 조건에서든 즉시 돌아온다는 전제가 틀린 까닭이다. 어떤 호출을 썼는지에 더해 메모리 종류와 전송 방향을 함께 기록해야 한다.</p>
</ProgressiveDetail><CitationBlock type="code" citeKey={5} source="PyTorch · pin_memory와 non_blocking 튜토리얼" href="https://docs.pytorch.org/tutorials/intermediate/pinmem_nonblock.html">별도 stream에서의 복사 겹침, pin_memory 호출 비용, 비동기 복사 중 원본 변경과 미완료 결과 읽기의 조건을 확인했다. 튜토리얼의 성능 수치를 다른 장치로 일반화하지 않는다.</CitationBlock><CitationBlock type="code" citeKey={6} source="CUDA Runtime 13.4 · API synchronization behavior" href="https://docs.nvidia.com/cuda/cuda-runtime-api/api-sync-behavior.html">동기·비동기라는 이름만으로 host 반환 조건을 단정하지 않고 방향과 pageable/pinned 조건을 대조하는 근거다.</CitationBlock></section>
<section id="source-observation" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">17. 원문 Python 호출은 어디로 내려갈까?</h2><ShortExplainer spec={OBSERVATION_FLOW}/><div className={prose}>
<p>고정한 <code>streams.py</code>의 Stream과 Event class 전체 AST를 손대지 않고 뽑아 CPython 3.12.13에서 실행했다. CUDA를 부르는 native base class는 호출을 기록하는 대체 객체로 두었다. 그러니 이 관찰은 Python 메서드가 어떤 인수를 어느 메서드로 넘기는지를 보여 줄 뿐, GPU 완료 시각을 검증하는 실행은 아니다.</p>
<p><code>A.wait_stream(B)</code>를 부르자 B의 native event record, A의 native event wait가 이 순서로 기록에 남았다. 이어 현재 stream을 A로 두고 <code>event.record()</code>를 부르니 A가 전달됐다. 원문이 생략한 stream 인수에 현재 stream을 넣는 경로를 실제로 실행해 얻은 결과다.</p>
<p><code>blocking=True</code>로 만든 event에서도 <code>event.wait(A)</code>는 native event wait를, <code>event.synchronize()</code>는 native event synchronize를 불렀다. 대체 객체가 GPU 대기를 구현한 것은 아니므로 네이티브 의미는 앞 절의 C++와 CUDA API에서 확인한다. 가정한 26·50 μs를 이 관찰의 측정 결과로 붙이지 않는다.</p>
</div>{code("observation","원문 호출 관찰 · 실제 실행과 대체한 경계")}</section>
<section id="queue-capacity" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">18. 미완료 작업을 몇 회까지 남길까?</h2><InflightDepthViz /><div className={prose}>
<p>미리 제출하면 GPU가 기다리는 시간은 줄지만 처리 중인 일의 수가 늘어난다. (별도 가정) 프로그램이 다음 회를 준비하기 전에 미완료 회 수를 검사해 최대 D개만 남긴다고 두자. 이 D는 실제 CUDA driver의 공통 queue 크기가 아니라 여기서 만든 프로그램의 제한이다.</p>
<p>Graph 사례에서 D=1이면 첫 회가 7 μs에 끝나야 다음 준비를 한다. 완료는 7·14·21 μs로 매회 기다리던 경우와 같고 마지막 제출은 17 μs에 끝난다. 마지막에 CPU가 결과를 읽도록 강제하지는 않았으므로 CPU 제출 종료 17과 전체 완료 21은 여전히 다르다.</p>
<p>D=2이면 두 회를 제출한 6 μs에 미완료 회가 둘이어서, 가장 이른 완료 7 μs까지 기다렸다가 세 번째를 준비한다. 7–9 μs에 준비하고 9–10 μs에 제출한 뒤 GPU는 앞 회가 끝난 11 μs부터 실행하니 최종 완료는 15 μs 그대로다. CPU 제출 종료만 제한 없는 9에서 10 μs로 늦고 GPU 완료는 늦지 않는 사례다.</p>
</div><div className={prose}>
<p>대기를 구현할 때는 시계를 과거로 되돌리면 안 된다. 현재 시각과 가장 이른 완료 중 큰 값으로 전진하고, 그 시각까지 끝난 항목을 지운다. 실행 시작 시각을 가져와 CPU 시각에 무조건 대입해서는 이 제한을 올바르게 계산할 수 없다.</p>
</div></section>
<section id="eos" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">19. 종료 판정을 늦추면 의미도 바뀔 수 있다</h2><ShortExplainer spec={EOS_FLOW}/><div className={prose}>
<p>지금까지는 세 회를 모두 하기로 미리 정했다. 이번에는 두 번째 답 18을 보면 끝내야 하는 요청이라고 가정해 보자. 세 번째까지 이미 제출했다면 38은 계산되지만 사용자에게 내보내면 안 된다. 38을 응답에서 빼도 세 번째 계산과 그 영향은 남는다.</p>
<p>추가 작업이 공유 상태를 갱신하거나 난수를 소비하거나 메모리를 계속 잡고 있을 수 있다. 종료를 한 회 늦게 읽는 설계라면 어떤 결과를 유효하다고 표시할지와 추가 작업의 부작용을 함께 통제해야 한다. “판정을 GPU로 옮긴다”는 말도 그 판정이 이후 작업의 실행과 출력에 어떻게 이어지는지까지 설명해야 해결책이 된다.</p>
<p>그래서 로그용으로 불필요하게 값을 읽는 일은 빈도를 줄이면 되지만, 다음 행동을 결정하는 값 읽기는 의미를 보존하도록 다시 설계해야 할 수 있다. 앞 결과를 CPU가 알 필요 없다는 기본 사례의 전제를 실제 서빙의 종료 조건과 먼저 대조한다.</p>
</div></section>
<section id="replay-diagnosis" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">20. 시간이 같아도 같은 경로는 아니다</h2><ReplaySameEndViz /><div className={prose}>
<p>Graph를 켰는데 시간이 같으면 측정 범위와 실제 경로부터 확인한다. (다른 가정) 준비 S=2 μs, 제출 L=1 μs, 계산 E=3 μs, kernel 두 개, graph 제출 G=1 μs로 바꿔 보자. eager와 graph 모두 세 회의 완료가 9·15·21 μs다. CPU 제출은 12에서 9 μs로 줄지만 GPU 계산이 속도를 제한해 마지막 완료는 같다.</p>
<p>이 반례가 있으니 “켜도 느리니 graph가 선택되지 않았다”고 확정할 수 없다. Host의 graph 제출 호출, 실제로 고른 실행 경로, GPU에서 돈 작업, 결과 일치를 함께 본다. Graph 한 번에 여러 kernel이 들어갈 수 있으니 GPU kernel 행이 여러 개라는 것도 fallback의 증거가 아니다.</p>
<p>구분할 것은 캡처 중 허용되지 않는 호출로 난 오류, 재생은 됐지만 주소나 경로가 맞지 않아 잘못 나온 결과, 실행 조건이 맞지 않아 graph 경로를 고르지 않은 경우다. 세 현상이 어떤 빈도로 생기는지는 이 글에서 측정하지 않았다. 조건이 맞지 않으면 늘 조용한 fallback으로 끝나는 것도 아니다.</p>
<p>주소와 수명, 준비한 크기와 실제 입력, mode 선택의 구체적인 계약은 <Link to="/cs/ai/cuda-graph-capture#implementation">CUDA Graph의 실행 조건 추적</Link>에서 확인한다. 캡처 밖에서 만든 tensor도 유효한 주소와 수명을 유지하면 쓸 수 있다. CPU 분기를 전부 금지한다고 하기보다, 캡처 때 고른 경로가 다음 재생에도 맞는지 확인해야 한다.</p>
</div><ProgressiveDetail title="2019년의 2.9·3.8·3.4 μs는 무엇을 쟀을까?" preview="완료 대기를 포함한 반복 평균이다. 평균의 차이를 순수 host 호출시간으로 분해할 수는 없다.">
<p>NVIDIA의 2019년 예시는 V100·CUDA 10.1에서 kernel 20개를 1,000회 반복한다. 계산 자체가 2.9 μs인데 kernel마다 기다리면 평균 9.6 μs, 회마다 기다리면 3.8 μs, graph를 회마다 기다리면 3.4 μs라고 보고한다. 세 값의 차이는 완료 대기와 반복 준비 등이 섞인 그 실험의 결과다.</p>
<p>따라서 3.8−2.9=0.9 μs를 순수 CPU launch 호출시간으로, 20×(3.4−2.9)=10 μs를 순수 graph host 호출시간으로 읽을 수는 없다. 저자가 보고한 준비 약 400 μs와 첫 launch의 약 33% 증가는 그 환경의 초기 비용이다. 모든 최신 장치와 graph 크기에 통하는 법칙이 아니다.</p>
</ProgressiveDetail><CitationBlock type="code" citeKey={7} source="Alan Gray · Getting Started with CUDA Graphs, 2019" href="https://developer.nvidia.com/blog/cuda-graphs/">본문의 원 실험과 반복 loop의 대기 위치를 읽었다. 3.4 μs에는 graph 준비를 한 번 포함한 전체 반복 평균이 들어간다. 이 글의 가정 시간표와 해당 실측은 구분한다.</CitationBlock></section>
<section id="limits" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">21. 빈 시간의 원인과 바꿀 비용</h2><ShortExplainer spec={LIMITS_FLOW}/><div className={prose}>
<p>GPU가 비는 원인은 CPU 제출 말고도 데이터 의존성, 다른 장치와의 통신, 필요한 메모리 준비, 실행 자원 경쟁 등일 수 있다. CPU 호출과 GPU 실행을 한 시간축에 놓고, 빈 구간 앞에서 무엇이 아직 준비되지 않았는지 확인한다. 짧은 kernel이 많다는 정보만으로 모든 빈틈을 launch 비용이라 부르지 않는다.</p>
<p>Host launch overhead를 잴 때는 Python 인수 준비와 dispatcher를 포함하는지, 낮은 수준의 API 호출만 재는지 적는다. Kernel 데이터 크기를 바꿔 고정되는 부분이 보여도 호출 경로, CPU 상태, 인수와 driver 조건에 따라 달라질 수 있다. kernel 크기와 무조건 독립인 고정 상수로 일반화하지 않는다.</p>
<p>캡처 전에는 eager 실행으로 필요한 초기화를 마치는데, 이렇게 첫 실행 비용을 미리 치르는 절차가 graph warmup이다. 기동 때의 준비 실행, graph 기록과 실행 객체 준비, 첫 replay, 반복 replay를 따로 남긴다. 준비한 크기가 많아지면 기동 시간과 메모리 비용이 늘 수 있다.</p>
<p>모든 크기의 첫 replay를 어느 시점에 수행하는지는 실제 실행기를 확인해야 한다. <code>CUDA_LAUNCH_BLOCKING=1</code>은 오류 위치를 좁히는 디버깅 조건이므로 그 상태에서 잰 시간을 정상 비동기 성능으로 보고하지 않는다.</p>
<p>이 시간표를 적용하기 전에 세 가지를 확인한다. 앞에서 구한 값을 CPU로 가져오지 않고도 다음 지시를 만들 수 있을까? 어느 실행열이 끝날 때까지 기다릴까? 결과와 부작용은 그대로일까? 이 조건을 확인한 뒤에야 <Link to="/cs/ai/inference-optimization-layers">추론 최적화의 각 층</Link>에서 줄일 비용과 늘어난 비용을 견줄 수 있다.</p>
</div></section>
<section id="review" data-teach-level="review" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">22. 다음 실행 예측해 보기</h2><ShortExplainer spec={REVIEW_FLOW}/><ReviewPrompts questions={[
"기본 사례에서 매회 답을 읽어도 두 작업을 묶어 제출하면 마지막 완료가 30에서 21 μs로 줄어드는 이유는 무엇일까? (답: 9절)",
"A의 답은 26 μs에 준비되고 독립 B는 50 μs까지 일한다. A의 stream을 기다리는 것과 장치를 기다리는 것은 언제 다를까? (답: 13절)",
"GPU가 계산을 더 오래 하는 반례에서 CPU 제출을 줄여도 마지막 완료 21 μs가 같은 이유는 무엇일까? 이 결과로 graph fallback을 확정할 수 있을까? (답: 20절)"
]}/></section>
</div><ExecutionKernelMapReturn current="submission"/><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={projectMetas}/></>;}
