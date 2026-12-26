import {Link} from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import {CitationBlock} from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {CodeSidebar,CodeViewButton,useCodeSidebar} from "@/components/code";
import {codeRefs,fileTrees,projectMetas} from "./codeRefs";
import OptimizationBudgetViz from "./viz/OptimizationBudgetViz";
import CriticalPathViz from "./viz/CriticalPathViz";
import AmdahlCurveViz from "./viz/AmdahlCurveViz";
import BatchShareViz from "./viz/BatchShareViz";
import CombinedChangeViz from "./viz/CombinedChangeViz";
import CumulativeDriftViz from "./viz/CumulativeDriftViz";
import MeasureWindowViz from "./viz/MeasureWindowViz";
import PaybackViz from "./viz/PaybackViz";
import RegressionIntervalViz from "./viz/RegressionIntervalViz";
import ReplicaCeilViz from "./viz/ReplicaCeilViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {BLACKBOX_SHORT,CASE_SHORT,CONFIG_SHORT,COST_SHORT,DECISION_SHORT,LAYERS_SHORT,LIMITS_SHORT,METRICS_SHORT,NAMES_SHORT,OVERVIEW_SHORT,PAPER_SHORT,PROFILE_SHORT,REVIEW_SHORT,WHY_SHORT} from "./viz/sections.shorts";
import { ServingDecisionMapReturn, ServingDecisionSeriesLocator } from "../shared/ServingDecisionSeriesLocator";
const prose="prose prose-neutral max-w-none dark:prose-invert";
export default function OptimizationLayersArticle(){const sidebar=useCodeSidebar();const code=(key:string,label:string)=><div className="my-6"><CodeViewButton label={label} onClick={()=>sidebar.open(key,codeRefs[key])}/></div>;return <><div className="space-y-16">
<ServingDecisionSeriesLocator current="scope" />
<section id="overview" data-teach-level="S" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">1. 무엇이 줄었는지부터 따진다</h2><ShortExplainer spec={OVERVIEW_SHORT} /><div className={prose}>
<p>계산 하나가 두 배 빨라졌다는 소식을 들으면 서비스의 답도 두 배 빨리 나올 것 같다. 그런데 그 계산 앞뒤의 일이 그대로 남아 있으면 전체 시간은 조금밖에 줄지 않는다. 빨라진 덕에 요청을 더 많이 받아도 빌린 장치 수와 시간이 같다면 이번 달 청구액은 그대로일 수도 있다.</p>
<p>그래서 최적화를 고를 때는 질문을 셋으로 나눠야 한다. 사용자가 기다리는 시간은 얼마나 줄었고, 장치가 같은 기간에 처리하는 일은 얼마나 늘었으며, 실제로 내는 돈은 얼마나 달라졌을까? 세 숫자를 하나로 뭉뚱그리면 작은 개선을 부풀리거나 값진 개선을 놓친다.</p>
<p>따라갈 대상은 100 ms가 걸리는 요청 하나다. 그 안의 계산 하나를 줄여 보고 다른 계산까지 함께 바꾼 뒤, 여러 요청이 같은 일을 나눠 쓰는 경우로 넓혀 간다. 끝에서는 실제 설정과 측정 함수가 무엇을 바꾸고 무엇을 세는지 대조하는데, 기법 이름보다 효과를 계산하는 기준을 먼저 세우려는 것이다.</p>
</div></section>
<section id="black-box" data-teach-level="B" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">2. 요청이 들어가 결과와 청구가 나오기까지</h2><ShortExplainer spec={BLACKBOX_SHORT} /><div className={prose}>
<p>한쪽 끝에는 처리할 입력과 답이 갖춰야 할 조건이 있다. 안에서는 입력을 확인하고 관계를 계산한 뒤 값을 바꿔 결과를 내보낸다. 나온 쪽에서 볼 것은 답의 내용과 도착 시각이고, 계산 장치를 얼마나 오래 붙잡았는지는 사용 기록과 청구서를 따로 펼쳐야 알 수 있다.</p>
<p>안쪽 계산을 바꿨다면 같은 입력에서 여전히 허용한 답이 나오는지부터 본다. 답을 대충 만들어 시간을 줄였다면 조건을 바꿔 놓고 비교한 셈이기 때문이다. 일정한 오차를 받아들이기로 했다면 그 범위는 바꾸기 전에 정해 둔다. 계산을 빨리 끝내는 것과 문제를 덜 푸는 것을 같은 개선으로 셀 수는 없다.</p>
</div><MeasureWindowViz /><div className={prose}>
<p>시계를 어디서 켜고 끄는지도 정해야 한다. 요청을 보낸 때부터 결과를 모두 받은 때까지 잴 수도, 안쪽 계산만 잴 수도 있다. 앞에서 기다린 시간을 빼거나 아직 끝나지 않은 일을 제출한 순간에 시계를 멈추면 다른 숫자가 나오므로, 한 비교 안에서는 시작과 끝을 똑같이 둔다.</p>
<p>비용에는 경계가 하나 더 있다. 다른 요청과 묶어 계산했다면 그 장치 시간을 요청마다 통째로 배정할 수 없고, 놀리는 시간이 생겨도 장치를 계속 빌리는 한 그 요금은 남는다. 그러니 요청이 지나간 경로를 먼저 정확히 읽은 다음 사용 기록과 이어 붙인다.</p>
</div></section>
<section id="case" data-teach-level="0" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">3. 100 ms 가운데 40 ms만 바꾸면</h2><ShortExplainer spec={CASE_SHORT} /><div className={prose}>
<p>입력 확인에 15 ms, 관계 계산에 40 ms, 값 변환에 35 ms, 결과 전송에 10 ms가 든다고 하자(가정). 네 일은 겹치지 않고 이 순서로 이어지며, 다른 요청을 기다리는 시간은 없고 출력 조건은 모두 고정한다. 합은 100 ms인데, 특정 모델이나 장치에서 잰 수치는 아니다.</p>
<p>관계 계산만 두 배 빠르게 하면 40 ms가 20 ms가 된다. 15 ms에 입력 확인이 끝나고 새 관계 계산은 35 ms에 끝나며, 값 변환까지 70 ms, 전송까지 80 ms다. 한 부분은 두 배가 됐는데 요청 전체는 100/80=1.25 배에 그친다.</p>
<p>같은 부분을 열 배 빠르게 하면 4 ms만 들지만 나머지 60 ms는 남아서 64 ms에 끝난다. 그 계산을 거의 공짜로 만들어도 60 ms 아래로는 내려가지 않는다. 다른 일을 건드리지 않는 조건이라면 어느 개선이 가장 크게 먹힐지 미리 가늠할 수 있는 이유다.</p>
<p>여기에는 숨겨서는 안 되는 조건이 붙는다. 새 방식 때문에 준비 5 ms가 따로 생기면 두 배 개선의 결과는 80 ms가 아닌 85 ms다. 답이 틀려 같은 요청을 다시 처리해야 한다면 되풀이한 일까지 더한다. 빨라진 부분만 적어서는 전체가 얼마나 나아졌는지 셈할 수 없다.</p>
<p>마지막 전송 10 ms를 100배 빠르게 해 0.1 ms로 만드는 다른 후보도 떠올려 보자. 전송만 보면 훨씬 큰 개선인데 요청 전체는 90.1 ms라서, 관계 계산을 두 배 빠르게 한 80 ms보다 늦다. 100 ms 안에서 어느 부분이 시간을 많이 차지하는지까지 따져야 하는 까닭이다.</p>
</div></section>
<section id="picture" data-teach-level="1" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">4. 줄어든 칸과 남은 칸을 한 축에 놓기</h2><OptimizationBudgetViz /><div className={prose}>
<p>그림의 막대 하나하나는 같은 요청을 나타낸다. 0에서 시작해 네 칸의 길이를 더한 오른쪽 끝이 결과가 도착하는 시각이다. 둘째 칸만 줄이고 나머지 셋을 그대로 두면 사라진 20 ms가 어디에서 나왔는지 눈으로 짚을 수 있다.</p>
<p>둘째 칸이 절반이 된다고 첫째·셋째·넷째 칸까지 줄지는 않고, 거꾸로 새 준비가 붙으면 막대 끝은 다시 오른쪽으로 밀린다. 이름난 기법이든 아니든 두 변화를 모두 적어야 한다. 이 그림은 일이 차례로 이어지는 가장 단순한 장부이고, 동시에 하는 일은 뒤에서 따로 그린다.</p>
<p>막대 하나에 담긴 것은 요청 하나가 겪은 순서다. 여러 요청이 같은 계산을 함께 쓸 때 요청별 막대를 여러 벌 복사해도 계산까지 그만큼 늘지는 않는다. 그래서 기다림을 합할지 실제로 한 일을 셀지 정해야 하는데, 같은 100→80 ms를 요청 20개가 나눠 쓰는 경우에 이 구별이 다시 나온다.</p>
<p>바뀐 뒤에는 비율의 기준도 달라진다. 관계 계산의 새 20 ms는 전체 80 ms의 25%다. 원래 값 40을 새 전체 80으로 나눠 50%라고 하면 바꾸기 전과 후의 시간을 섞은 셈이어서, 다음 개선을 계산할 때는 바뀐 시간표에서 칸을 다시 읽는다.</p>
</div></section>
<section id="why" data-teach-level="2" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">5. 분류표가 시간표를 대신하지 못하는 까닭</h2><ShortExplainer spec={WHY_SHORT} /><div className={prose}>
<p>일을 나눠 맡길 때는 바꿀 대상을 갈라 놓은 분류가 쓸모 있다. 계산 규칙을 바꾸는 사람, 같은 규칙을 장치에서 돌리는 사람, 여러 요청의 차례를 정하는 사람, 여러 장치에 일을 놓는 사람이 함께 일할 수 있기 때문이다. 이런 분류는 누구와 무엇을 고칠지 찾는 지도인 셈이다.</p>
<p>하지만 지도에서 같은 칸에 있는 두 방법이 같은 시간을 줄인다는 보장은 없다. 실행 방법 하나가 관계 계산과 값 변환을 한꺼번에 바꾸기도 하고, 요청을 묶는 방법은 계산량과 기다림을 같이 바꾼다. 담당 영역의 이름만 듣고는 앞의 40 ms가 정해지지 않는다.</p>
<p>그래서 바꾸기 전후를 견주는 시간표가 따로 있어야 한다. 정확히 어느 일이 바뀌었는지, 늘어난 일은 없는지, 동시에 하던 일이 있었는지를 거기에 적는다. 똑같은 20 ms 감소라도 어느 기록에서 나온 숫자인지 알아야 다른 요청의 것과 합칠 수 있다.</p>
<p>결과를 받아들이는 기준 역시 미리 정한다. 답의 허용 오차, 기다림의 한계, 비용을 줄이려는 목표 기간이 여기에 든다. 지연이 이미 허용 범위 안이라고 해서 더 빠른 응답의 가치가 없어지지는 않는데, 그 가치를 돈으로 바꾸려면 사용자의 행동이나 업무 결과와 이어 주는 별도 근거가 필요하다.</p>
<p>작은 사례의 비교는 이제 분명해졌다. 입력과 답 조건은 그대로 두고 전체 시간표에서 40 ms만 20 ms로 바꾼 것이다. 지금부터는 바꾸는 자리와 전체 시간의 관계에 이름을 붙여 가지만, 계산의 출발점은 여전히 같은 100 ms다.</p>
</div></section>
<section id="names" data-teach-level="3" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">6. 바꾸는 자리와 재는 값의 이름</h2><ShortExplainer spec={NAMES_SHORT} /><div className={prose}>
<p>학습을 마친 모델로 답을 계산하는 일을 추론(inference)이라 부른다. 요청을 보내고 답을 받기까지 흐른 시간은 여기서 end-to-end latency(처음부터 끝까지의 지연)라고 하는데, 입력과 재는 경계를 고정하면 앞 사례의 100 ms와 80 ms가 바로 이 값이다.</p>
</div><TermBreakdown title="역할 → 이름 → 사용 범위" items={[
{term:"Model · 모델",description:"계산 구조와 저장된 가중치 표현을 바꾸는 자리다.",example:"양자화·구조 변경",boundary:"출력 품질·메모리·실제 연산 경로가 함께 바뀔 수 있다."},
{term:"Kernel · 커널",description:"계산을 장치에서 실행하는 구현이며, 여기서 GPU가 그 계산 장치다.",example:"관계 계산 40→20 ms를 만드는 구현 교체",boundary:"여러 연산을 합치는 fusion은 시간 구간 하나만 바꾸고 끝나지 않을 수 있다."},
{term:"Runtime · 런타임",description:"실행할 작업의 제출·차례·요청 묶음·기록 관리를 맡는다.",example:"batching은 여러 요청을 묶어 처리한다.",boundary:"런타임을 바꾸면 대기는 물론 계산량과 장치 사용도 달라진다."},
{term:"System · 시스템",description:"여러 장치와 서비스 복사본에 요청과 데이터를 배치하는 범위다.",example:"replica는 요청을 독립적으로 처리하는 서비스 복사본이다.",boundary:"복사본 하나가 GPU 여러 장을 쓸 수 있고 전송·최소 복제수 제약이 있다."},
{term:"CUDA Graph · 작업 그래프",description:"미리 기록한 작업 목록을 다시 실행하는 제출 방식.",example:"하나씩 제출하는 비용을 줄일 수 있다.",boundary:"기록의 주소·수명·크기와 지원 조건이 맞아야 한다."},
{term:"PagedAttention · 블록별 기록",description:"앞서 계산한 기록을 고정 크기 블록에 나눠 관리하는 방식.",example:"필요한 블록은 주소표로 찾는다.",boundary:"마지막 블록의 빈자리와 주소표 비용은 남는다."},
{term:"Prefix caching · 공통 입력 재사용",description:"앞부분이 같은 입력의 계산 기록을 다음 요청에서도 쓴다.",example:"되풀이된 입력의 계산 일부를 건너뛴다.",boundary:"정확히 다시 쓸 수 있는 범위와 일치 조건을 지켜야 한다."},
{term:"Speedup · 가속 배수",description:"같은 일의 변경 전 시간을 변경 후 시간으로 나눈 값.",example:"100/80=1.25 배",boundary:"처리량과 비용의 배수까지 저절로 같아지지는 않는다."},
{term:"ROI · 투자수익률",description:"같은 기간의 편익에서 비용을 뺀 순편익을 그 비용으로 나눈 값.",example:"비용만큼만 편익을 얻으면 0%다.",boundary:"그때 편익/비용 비율은 1이므로 두 정의를 가려 쓴다."}
]}/></section>
<section id="layers" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">7. 네 층은 어디를 고칠지 찾는 지도</h2><ShortExplainer spec={LAYERS_SHORT} /><div className={prose}>
<p>모델 층은 가중치의 정밀도나 계산 구조를 바꾼다. 읽을 바이트와 연산량이 줄기도 하지만 변환 연산이 새로 생기거나 출력 품질이 달라질 수 있다. 작은 파일 크기와 실제 실행 성능을 나눠 확인하는 방법은 <Link to="/cs/ai/quantized-model-deployment">양자화 모델 배포</Link>에 있다.</p>
<p>커널 층에서는 연산 하나의 구현을 갈아 끼우거나 여러 연산을 합친다. 앞 사례라면 관계 계산을 맡은 attention 구현을 바꿨다고 보면 된다. 다만 값 변환의 행렬곱도 이 층에서 바꿀 수 있으니 커널 층이 곧 40 ms는 아니다. 연산 순서와 정밀도가 달라지면 수학식이 같아도 수치 결과를 확인한다.</p>
<p>런타임 층은 작업을 제출하는 방식, 요청 묶음, 저장 공간, 이전 계산의 재사용을 바꾼다. <Link to="/cs/ai/cuda-graph-capture">CUDA Graph</Link>는 기록해 둔 작업을 다시 제출하는 비용을 줄여 준다. 그렇다고 제출 비용이 아예 없어지지는 않으며, 작업 자체의 시간과 주소·크기·수명 조건은 남는다.</p>
<p><Link to="/cs/ai/vllm-paged-attention">PagedAttention</Link>의 고정 크기 블록에는 마지막 블록의 빈자리와 주소표 비용이 따라붙고, <Link to="/cs/ai/prefix-caching-radix-attention">공통 입력 재사용</Link>은 겹치는 계산을 덜어 낼 수 있다. GPU가 바빴다는 사실만으로는 이런 런타임 개선의 여지를 모두 지울 수 없다.</p>
<p>시스템 층에서는 요청과 데이터를 어느 복사본에 보낼지 정한다. <Link to="/cs/ai/disaggregated-prefill-decode-serving">입력 처리와 다음 토큰 계산을 분리</Link>하면 서로의 간섭이 줄 수 있지만 기록 전송과 양쪽 용량 배분이 새 조건으로 붙는다. 분리했다는 사실만으로 어떤 메모리 병목이나 성능 개선이 확정되지는 않는다.</p>
<p>네 층은 설명하려고 나눈 분류일 뿐, 물리적으로 갈라진 네 시간 칸이 아니다. 기법 하나가 여러 층의 결정을 요구하기도 한다. 고칠 자리를 찾았다면 실제 실행 경로에서 바뀌는 구간과 새로 드는 비용을 따로 적는다.</p>
</div><ContentBoundary article="inference-optimization-layers" /></section>
<section id="amdahl" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">8. 손대지 않은 60 ms가 상한을 정한다</h2><AmdahlCurveViz /><div className={prose}>
<p>전체 시간 T 가운데 바꿀 구간의 비율을 p라고 쓰자. 앞 사례에서는 40/100=0.4다. 이 구간을 s배 빠르게 하면 거기에 드는 시간은 pT/s가 되고 나머지 (1−p)T는 그대로 남는다. 둘을 더한 새 시간으로 원래 시간을 나눈 값이 전체 가속 배수인데, 일의 양을 고정한 이 관계를 Amdahl의 법칙이라 부른다.</p>

<p>s=2면 새 시간은 60+20=80 ms, s=10이면 60+4=64 ms다. s를 아무리 키워도 손대지 않은 60 ms는 남으므로 p=0.4인 이 사례의 극한은 100/60=5/3 배에서 멈춘다. p가 1이라면 남는 구간이 없어 이런 유한한 상한을 적용할 수 없다.</p>
</div><ExplainedFormula question="부분의 개선은 전체를 얼마나 바꿀까?" idea="변하지 않은 시간과 빨라진 시간만 더한다. 핵심은 이 합을 써도 되는 직렬·고정 비용 조건이다."
formula={String.raw`T'=T((1-p)+p/s),\quad S=T/T'`}
annotatedFormula={String.raw`\begin{gathered}T'=T\left(\underbrace{1-p}_{\text{남는 비율}}+\underbrace{p/s}_{\text{바뀐 비율}}\right)\\ S=\frac{T}{T'}=\frac{1}{1-p+p/s}\\ \lim_{s\to\infty}S=\frac{1}{1-p}\quad(p<1)\end{gathered}`}
operations={[{expression:"1-p",annotation:["원래 전체에서 바꿀 비율을 빼","변하지 않는 시간의 비율 계산"]},{expression:"p/s",annotation:["바꿀 비율을 개선 배수로 나눠","개선 뒤 시간의 비율 계산"]},{expression:"1/(1-p+p/s)",annotation:["새 시간의 비율을 역수로 바꿔","전체 가속 배수 계산"]}]}
terms={[{symbol:"T,T'",name:"전체 시간",description:"요청·시작·끝을 똑같이 두고 잰 변경 전후의 시간이다."},{symbol:"p",name:"변경 대상 비율",description:"원래 직렬 시간 가운데 바꾸는 구간의 비율이며 0≤p≤1이다."},{symbol:"s,S",name:"부분과 전체의 배수",description:"s는 양수이고 빨라질 때는 s>1이다. S는 전체 시간의 비를 뜻한다."}]}
assumptions={["구간은 겹치지 않고 직렬로 이어진다. 남은 시간과 작업량은 그대로이고 추가 비용이 없다.","측정 경로·batch·shape·출력 조건이 바뀌면 기존의 p와 s를 그대로 가져다 쓰지 않는다."]}
interpretation="100 ms 중 40 ms를 2배로 줄이면 80 ms·1.25배, 10배로 줄여도 64 ms·1.5625배다. 미세 성능 측정은 부분에 대한 근거일 뿐이어서, 전체 효과를 말하려면 그 부분의 비중과 경로가 더 필요하다." />
<div className={prose}><p>부분의 가속 배수만 놓고 후보의 우열을 가를 수도 없다. p=0.1인 구간은 100 배로 줄여도 전체가 1/0.901≈1.110 배인 반면, p=0.5인 구간은 1.5 배만 줄여도 1/0.8333…=1.2 배다. p와 s는 함께 봐야 하고 어느 한쪽이 늘 더 중요하다는 규칙은 없다.</p></div></section>
<section id="interactions" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">9. 두 개선을 합칠 때 바뀌는 조건</h2><CombinedChangeViz /><div className={prose}>
<p>관계 계산을 40→20 ms로 줄이는 변경을 A라고 부르자. 값 변환을 35→21 ms로 줄이는 별도의 변경 B도 있다고 가정한다. 서로 영향을 주지 않으면 15+20+21+10=66 ms다. 여기서 35→21은 설명하려고 정한 가정일 뿐, 다음 절에서 볼 읽기 하한과 계산 하한을 더해 얻은 값이 아니다.</p>

<p>둘을 함께 쓰려고 데이터 표현을 바꾸는 작업 8 ms가 새로 필요해지면 전체는 74 ms다. A와 B를 따로 잰 숫자를 더해 66 ms라고 보고하면 이 비용이 빠진다. B가 겨냥하는 비율도 A를 적용한 뒤에는 원래의 35/100이 아니라 35/80이어서, 두 번째 변경은 새 시간표에서 출발한다.</p>
<p>하드웨어가 읽고 계산하는 방식에 맞춰 알고리즘과 구현을 같이 정하는 일을 hardware-aware co-design이라 한다. <Link to="/cs/ai/flash-attention-io-aware-kernel">FlashAttention</Link>은 필요한 값을 작은 작업 공간에서 다시 쓰도록 계산 순서를 짠 예다. 자세한 원리와 실제 커널은 그 글에서 이어 읽으면 된다.</p>
<p>양자화는 바이트를 줄이면서 변환 연산·커널 선택·품질까지 바꿀 수 있고, 분리 서빙은 간섭과 기록 전송을 함께 건드린다. 같은 입력을 가진 요청을 모으는 배치는 재사용을 늘리는 대신 기다림을 늘릴 수도 있다. 기술 이름 하나에 이득 하나가 고정되어 있지는 않다.</p>
</div></section>
<section id="overlap" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">10. 동시에 한 일은 시간을 더하지 않는다</h2><CriticalPathViz /><div className={prose}>
<p>조건을 바꿔 계산 80 ms와 준비 20 ms가 동시에 시작하고, 둘 다 끝나야 결과를 보낸다고 하자(다른 가정). 전체는 100 ms가 아닌 max(80,20)=80 ms다. 준비를 10 ms로 줄여도 max(80,10)=80 ms 그대로라서, 준비 시간 20을 전체에서 덜어 낼 수 있는 직렬 구간으로 넣으면 예측이 틀린다.</p>
<p>결과를 가장 늦게 준비시키는 의존 경로를 critical path(임계 경로)라고 부른다. 일이 겹칠 때는 각 일의 시작·끝과 의존 관계를 그려야 한다. 한 가지를 줄이면 다른 가지가 새로 꼴찌가 될 수 있으니, 가장 긴 커널 하나를 찾는 것으로 끝나는 문제도 아니다.</p>
<p>메모리에서 값을 읽는 최소 시간 28 ms와 계산에 필요한 최소 시간 7 ms도 저절로 35 ms가 되지는 않는다. 겹칠 수 있는 자원의 하한을 견주는 <Link to="/cs/gpu/gpu-memory-hierarchy-and-roofline#roofline-bound">roofline</Link> 관점에서는 더 큰 28 ms가 하한이다. 읽을 양만 절반이 되고 처리 능력은 그대로면 새 하한은 max(14,7)=14 ms인데, 둘 다 실제 실행 시간을 보장하는 값은 아니다.</p>
<p>위 그림에서는 같은 두 레인 가운데 한쪽만 줄일 때 결과 시각이 어느 레인을 따라가는지 볼 수 있다.</p>

<p>계산량·정밀도·변환 비용까지 달라지는 양자화라면 ‘읽기만 절반’이라는 위의 가정부터 다시 확인해야 한다. 전송을 계산과 겹치는 분리 서빙도 마찬가지다. 하한 두 개, 커널 시간의 합, 사용자가 기다린 시간은 서로 다른 것을 센다.</p>
</div></section>
<section id="work-and-cost" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">11. 요청 20개의 기다림, 계산은 한 번</h2><BatchShareViz /><div className={prose}>
<p>이번에는 요청 20개를 한 번에 처리하는 묶음 작업을 따로 가정해 보자. GPU 하나가 묶음 전체를 혼자 처리하는 작업 시간이 100→80 ms로 줄고 모든 요청의 결과도 그만큼 일찍 도착한다. 요청마다 20 ms를 아꼈으니 기다림 감소를 합하면 20×20=400 request-ms다.</p>

<p>반면 GPU가 덜 일한 시간은 묶음당 20 GPU-ms다. 같은 20 ms를 요청마다 하나씩 배정해 더하면 어떻게 될까? 작업 시간이 20 배로 부풀어 버린다. 하루 200만 요청이 늘 20개씩 묶인다면 10만 묶음이고, 아낀 독점 작업 시간은 2,000 GPU초인 셈. 요청 지연에 요청 수를 곱한 40,000 초는 단위의 뜻부터 다르다.</p>
<p>이렇게 구한 독점 작업 감소도 현금 절감과는 다르다. 하루 종일 같은 수의 GPU를 붙잡아 둔다면 노는 시간이 늘어도 임대료는 그대로일 수 있다. 남은 자리에 일을 더 받는 가치와, 장치를 반납해 청구가 줄어드는 가치는 따로 적는다.</p>
</div></section>
<section id="capacity" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">12. 복사본은 정수로만 줄어든다</h2><ReplicaCeilViz /><div className={prose}>
<p>이번에는 용량 가정이다. 같은 출력과 지연 조건에서 복사본 하나의 처리 용량이 100→125 요청/s로 검증됐다고 하자. 앞의 100 ms를 단순히 뒤집어 얻은 수가 아니다. 복사본마다 GPU 하나를 쓰고 계획에는 그 용량의 80%만 잡으며, 복사본끼리는 독립이고 메모리·최소 복제수 제약은 없다고 둔다.</p>

<p>부하가 180 요청/s면 바꾸기 전에는 한 복사본에 80 요청/s를 맡길 수 있어 셋이 필요하고, 바꾼 뒤에는 100 요청/s를 맡겨 둘이면 된다. 필요한 수를 나눗셈으로 구한 뒤 올림한 결과다. 부하가 160 요청/s면 앞뒤 모두 둘이어서, 똑같은 개선이 복사본 수를 하나도 줄이지 못한다.</p>
<p>부하가 하루 내내 같고, 반납한 GPU 한 개의 요금이 실제로 사라지며, 단가가 시간당 2 달러라고 가정하면 180 요청/s 사례는 하루 24×2=48 달러가 줄어든다. 같은 청구 기준에서 160 요청/s 사례의 절감은 0 달러. 시간당 2 달러는 설명하려고 둔 값이지 어떤 상품의 가격이 아니다.</p>
<p>계획 이용률 80%가 지연 목표를 보장해 주는 법칙은 아니다. 요청 길이와 도착의 쏠림, 장애에 대비한 최소 수, 복사본 하나에 GPU 여러 장이 필요한지, 예약 계약이 있는지에 따라 필요한 수와 청구를 다시 계산한다. 이미 낸 요금과 새 지출을 피한 금액을 같은 절감으로 두 번 세지도 않는다.</p>
</div></section>
<section id="roi" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">13. 비용 회수는 줄어든 청구로 센다</h2><PaybackViz /><div className={prose}>
<p>요청당 20 ms를 비용으로 바꾸려면 조건을 더 빡빡하게 잡아야 한다. 요청 하나마다 겹쳐 배정되지 않은 독점 GPU 작업이 20 ms 줄고 청구량도 실제로 그만큼 준다고 하자(별도 가정). 하루 요청은 200만 건, 단가는 시간당 2 달러다. 20 ms×200만=40,000 GPU초라는 계산은 이 조건에서만 쓴다.</p>

<p>하루 절감액은 40,000/3,600×2=약 22.22 달러, 365일이면 약 8,111.11 달러다. 처음 구현과 검증에 40,000 달러를 쓰고 추가 유지비·할인·성장·잔존가치를 모두 0으로 두면 단순 회수에 1,800일이 걸린다. 같은 조건에서 트래픽만 100 배면 18일인데, 그 규모에서도 묶음과 단가가 같은지는 따로 확인해야 한다.</p>
<p>한 해 편익/비용은 약 0.2028이다. 투자수익률은 순편익을 나누므로 (8,111.11−40,000)/40,000≈−79.72%가 된다. 둘을 똑같이 ROI라고 적으면 손익분기 기준이 1인지 0인지 헷갈리니, 기간과 비용 범위를 식 옆에 남겨 둔다.</p>
<p>이 계산만으로 최적화를 해야 한다거나 말아야 한다고 못 박을 수는 없다. 더 빠른 응답의 업무 가치, 품질, 예상 유지 기간, 위험도 선택에 영향을 준다. 돈으로 바꿀 근거가 없는 편익은 별도 지표로 남기고 임의의 GPU 단가를 곱하지 않는다. 설정 하나 바꾸는 일이라고 검증·운영·되돌림 비용이 0은 아니다.</p>
</div></section>
<section id="source-amdahl" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">14. 원 논문이 짚은 남는 일의 한계</h2><ShortExplainer spec={PAPER_SHORT} /><div className={prose}>
<p>같은 100→80 ms 계산을 원문에 이어 보면, 남은 일이 전체를 붙잡는다는 생각은 Amdahl의 1967년 논문에서 확인할 수 있다. 483쪽은 당시 계산에서 자료 관리가 차지하는 일을 논하며 “The nature of this overhead appears to be sequential”이라고 적는다. 그대로 남는 순차 작업이 전체 향상을 제한한다는 논증이다.</p>
<p>483–485쪽과 484쪽 Figure 1은 직접 확인했다. 앞에서 쓴 p와 s의 일반식은 그 지면에 인쇄된 식을 옮긴 것이 아니라, 같은 논리를 한 구간의 고정 시간 개선에 적용해 여기서 유도한 식이다. 그래서 논문의 식 번호는 붙이지 않는다.</p>
<p>우리 사례에서 남는 일은 입력 확인 15·값 변환 35·전송 10 ms다. 이 60 ms가 그대로인 한 관계 계산을 아무리 줄여도 결과를 60 ms보다 빨리 받을 수 없다. 원문에 나온 당시의 명령어 비율이나 기계 비교를 오늘날 GPU 요청의 실측 비율로 가져다 쓴 것은 아니다.</p>
</div><CitationBlock source="Gene M. Amdahl · AFIPS 1967, pp.483–485" citeKey={1} href="https://www.cs.cmu.edu/~18742/papers/Amdahl1967.pdf" type="paper">순차로 남는 자료 관리와 불규칙성의 비용을 논한 원문이다. 100 ms 사례와 p·s 식은 밝혀 둔 가정에 이 글이 직접 적용한 것이다.</CitationBlock></section>
<section id="source-profile" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">15. 도구의 백분율은 분모부터 읽는다</h2><ShortExplainer spec={PROFILE_SHORT} /><div className={prose}>
<p>GPU 커널이 관계 계산 40 ms와 값 변환 35 ms, 이 둘뿐이라고 가정해 보자. 두 커널 시간만 합친 표에서 관계 계산의 비율은 40/75≈53.33%다. 요청 전체 100 ms에서 본 40%와는 다른 값이다.</p>
<p>NVIDIA Nsight Systems의 Analysis Guide를 보면 <code>cuda_gpu_kern_sum</code>의 <code>Time</code>은 표에 나온 커널들의 <code>Total Time</code> 합을 분모로 삼는다. 응용 프로그램의 전체 경과시간에 대한 비율이 아니라는 설명이다. 이 열을 그대로 Amdahl의 p로 가져오면 앞 사례에서도 분모부터 어긋난다.</p>
<p>실제 추적에서는 다른 요청의 커널, 동시에 실행한 작업까지 가려내야 한다. 시작·끝과 의존 관계가 담긴 시간표를 보고 대상 요청이 기다린 경로를 확인한다. 합계표는 많이 돌아간 일을 찾는 데 쓸모 있지만 그것만으로 줄일 수 있는 전체 시간이 정해지지는 않는다.</p>
</div><CitationBlock source="NVIDIA Nsight Systems · Analysis Guide, cuda_gpu_kern_sum" citeKey={2} href="https://docs.nvidia.com/nsight-systems/AnalysisGuide/index.html#cuda-gpu-kern-sum-nvtx-name-base-mangled-cuda-gpu-kernel-summary">2026-10-05에 확인한 공식 표 정의에 40/75와 40/100의 가정 사례를 적용했다. 실제 GPU 프로파일을 수집한 결과는 아니다.</CitationBlock></section>
<section id="source-config" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">16. 설정 하나가 두 경로를 바꾼다</h2><ShortExplainer spec={CONFIG_SHORT} /><div className={prose}>
<p>설정을 끄고 비교할 때는 실제로 무엇이 꺼지는지 분기를 열어 봐야 한다. vLLM v0.27.1의 커밋 <code>6e448d0e</code>를 고정해 읽으면, <code>enforce_eager=True</code> 분기는 <code>CompilationMode.NONE</code>과 <code>CUDAGraphMode.NONE</code>을 모두 설정한다. 컴파일과 그래프 재실행을 한꺼번에 끄는 비교인 셈이다.</p>
</div>{code("eager","두 모드를 끄는 원문")}
<div className={prose}><p>그러니 이 설정을 켰더니 100 ms로 되돌아왔다고 해서 20 ms 전부를 CUDA Graph의 효과라고 할 수는 없다. 지원되는 조건에서 컴파일은 그대로 두고 그래프만 바꾸는 비교가 필요하며, 최종 설정과 실제로 고른 실행 경로까지 확인한다. 시작 준비 시간과 반복 실행 시간도 나눠 잰다.</p>
<p>같은 원문의 O1·O2 설정은 그래프 방식은 물론 여러 결합 연산과 조율 설정의 기본값까지 묶는다. <code>_apply_optimization_level_defaults</code>는 아직 None인 필드에만 기본값을 채운다. 사용자가 직접 준 값, 하드웨어 조건, 뒤따르는 호환성 검사가 최종 설정을 바꾸므로, O2라는 이름만 보고 내부 기법이 전부 켜졌다고 읽지 않는다.</p>
</div>{code("levels","최적화 단계의 설정 묶음")}{code("defaults","None인 필드에 기본값 적용")}{code("compatibility","컴파일과 그래프 호환성 분기")}
<div className={prose}><p>따로 해 본 관찰에서는 원문의 해당 if 문과 두 enum을 AST 그대로 실행해 본 것이다. 컴파일과 그래프가 켜진 상태에서 시작하면 False는 그 상태를 두고 True는 두 모드를 NONE으로 바꾸는 것이 보였다. 전체 설정 초기화나 GPU 실행까지 한 것은 아니어서, 이 관찰이 최종 배포 설정이나 성능을 검증했다고 말할 수는 없다.</p></div>
<CitationBlock source="vLLM v0.27.1 · config/vllm.py와 config/compilation.py" citeKey={3} href="https://github.com/vllm-project/vllm/blob/6e448d0ea9bf3d88d898b65449ca6dc2aec170ac/vllm/config/vllm.py#L1193-L1200" type="code">원문 전체와 라이선스를 보존했다. 공식 Optimization and Tuning 문서의 enforce-eager 설명도 같은 버전으로 대조했다.</CitationBlock></section>
<section id="source-metrics" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">17. 측정 함수가 세는 것은 요청이다</h2><ShortExplainer spec={METRICS_SHORT} /><div className={prose}>
<p>11절에서 요청 20개가 함께 끝난다고 가정한 기록을 원문의 <code>calculate_metrics</code>에 넣어 봤다. 성공한 요청은 모두 토큰 하나를 돌려주고 100 ms에 결과가 도착한다고 둔다. 호출자가 넘기는 전체 관측 기간도 0.1 초면 처리량은 20/0.1=200 요청/s이고, 80 ms와 0.08 초짜리 기록에서는 250 요청/s가 나온다.</p>
</div>{code("metrics-shape","측정 결과 구조체")}{code("metrics-count","성공한 요청과 지연 수집")}{code("metrics-rate","관측 기간으로 처리량 계산")}
<div className={prose}><p>원문은 완료한 요청 수를 호출자가 넘긴 <code>dur_s</code>로 나눈다. 요청별 지연을 모두 더한 값이 분모가 아니다. 실제 서버를 평가할 때는 부하 생성과 대기가 들어간 어느 기간을 넘겼는지도 확인해야 한다. 여기 쓴 0.1·0.08 초는 넣어 준 가정값이지 새로 잰 성능이 아니다.</p>
<p>완료 지연의 허용값을 90 ms로 주면 원문은 성공한 요청 가운데 조건을 지킨 수만 다시 센다. 100 ms 기록에서는 0개, 80 ms 기록에서는 20개가 통과한다. 비교는 90 ms라는 경계값을 포함해 통과시키며, 지연 조건을 여러 개 지정하면 전부 만족해야 한다.</p>
</div>{code("metrics-goodput","지정한 지연 조건을 모두 검사")}
<div className={prose}><p>이 함수의 성공 표시와 지연 통과는 답의 뜻이 맞는지 평가한 결과가 아니다. 가정 기록 하나의 답 문자열을 WRONG으로 바꾸고 성공 표시·길이·시각을 그대로 뒀더니 지표가 똑같이 나왔다. 품질 평가와 실패·재시도 집계를 따로 해야 하는 이유이며, 이 계산에는 GPU초나 비용을 읽는 필드도 없다.</p>
<p>실행 환경은 CPython 3.12.13과 NumPy 2.2.6이고, 원문의 구조체와 함수 AST는 바꾸지 않았다. 요청 기록은 별도 코드가 만든 가정값이며 네트워크·모델·GPU는 돌리지 않았다. 확인한 범위는 원문 함수가 숫자를 어떻게 집계하는가까지다.</p>
</div>{code("observation","가정 기록을 넣은 실제 관찰 코드")}
<CitationBlock source="vLLM v0.27.1 · benchmarks/serve.py calculate_metrics" citeKey={4} href="https://github.com/vllm-project/vllm/blob/6e448d0ea9bf3d88d898b65449ca6dc2aec170ac/vllm/benchmarks/serve.py#L556-L762" type="code">성공한 요청, 지연 통과, 기간당 처리량을 따로 확인했다. 지연이나 성공 수를 GPU 작업량·청구량으로 바꿔 주는 함수는 아니다.</CitationBlock></section>
<section id="source-cost" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">18. 편익과 비용 식에 같은 숫자를 넣으면</h2><ShortExplainer spec={COST_SHORT} /><div className={prose}>
<p>FinOps Foundation의 Unit Economics 문서는 자원 효율의 단위와 업무 결과의 단위를 가려 놓는다. 같은 페이지의 Value for AI Initiatives에는 ‘Return On Investment = (Financial Benefits – Costs) / Costs * 100’이라는 식이 있는데, 13절에서 구한 한 해 편익과 초기 비용을 여기에 넣어 보자.</p>
</div><ExplainedFormula question="편익/비용과 투자수익률은 어떻게 다를까?" idea="비용을 회수하고 남는 편익이 투자수익률의 분자다. 단순 비율에는 비용을 빼기 전의 편익이 그대로 들어간다."
formula={String.raw`\mathrm{ROI}=\frac{B-C}{C},\qquad \mathrm{BCR}=\frac{B}{C}`}
annotatedFormula={String.raw`\begin{gathered}\mathrm{ROI}=\frac{\underbrace{B-C}_{\text{같은 기간의 순편익}}}{\underbrace{C}_{\text{같은 범위의 비용}}}\\ \mathrm{BCR}=B/C=\mathrm{ROI}+1\\ B=\frac{73000}{9},\quad C=40000\\ \mathrm{ROI}=-\frac{287}{360}\approx-79.72\%\end{gathered}`}
operations={[{expression:"B-C",annotation:["편익에서 비용을 빼","순편익 계산"]},{expression:"(B-C)/C",annotation:["순편익을 투입 비용으로 나눠","투자수익률 계산"]},{expression:"B/C",annotation:["비용을 빼기 전 편익을 나눠","편익/비용 비율과 구별"]}]}
terms={[{symbol:"B",name:"편익",description:"이 사례에서는 실제로 줄어든 365일 GPU 청구액만 넣는다."},{symbol:"C",name:"비용",description:"같은 개선을 구현·검증하는 데 든 초기 40,000 달러다. 사례의 추가 유지비는 0이다."},{symbol:String.raw`\mathrm{BCR}`,name:"편익/비용 비율",description:"여기서 쓰는 표기이며 비용을 회수한 시점에 값이 1이 된다."}]}
assumptions={["요청당 독점 20 ms가 중복 없이 절감되고 청구도 그만큼 준다는 13절의 별도 가정이다.","성장·할인·세금·잔존가치·추가 유지비를 넣지 않은 단순한 예다. 실제 사업의 비용·기간과는 구분한다."]}
interpretation="원문 ROI 식을 퍼센트로 적을 때는 끝에 100을 곱한다. 이 사례의 편익/비용은 약 .2028, ROI는 약 −79.72%다. 20개가 한 계산을 나눠 쓰는 11절 사례에 요청당 20 GPU-ms를 적용하면 안 된다." />
<div className={prose}><p>줄어든 자원 사용량, 앞으로 사지 않아도 될 용량, 지금 줄어든 청구액은 서로 이어져 있어도 같은 지표가 아니다. ‘성공한 업무 한 건당 비용’을 견준다면 무엇을 성공으로 볼지와 반복 시도에 든 비용을 함께 정한다. 비용을 요청 수로 나눌지 끝낸 업무 수로 나눌지도 밝혀 둔다.</p></div>
<CitationBlock source="FinOps Foundation · Unit Economics, Value for AI Initiatives" citeKey={5} href="https://www.finops.org/framework/capabilities/unit-economics/">2026-10-05에 원문 식과 자원·업무 단위의 구별을 확인했다. 예시 금액은 원문이 주장한 성능·가격이 아니라 이 글의 가정이다.</CitationBlock></section>
<section id="regression-gate" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">19. 허용한 악화와 측정 불확실성은 다르다</h2><RegressionIntervalViz /><div className={prose}>
<p>바꾼 뒤에 성능이 나빠지는 것을 regression(회귀)이라고 부른다. 얼마까지 나빠져도 되는지는 제품의 요구가 정하고, 실제 차이를 얼마나 정확히 아는지는 반복 측정이 가른다. 두 기준을 ‘잡음의 두 배’ 같은 숫자 하나로 합치는 보편 규칙은 없다.</p>
<p>다섯 조건을 짝지어 같은 요청 집합의 평균 완료시간을 견줬다고 하자(가정). 기준은 98·100·102·99·101 ms, 바꾼 뒤는 100·103·104·102·103 ms다. 짝마다 바꾼 뒤에서 기준을 빼면 2·3·2·3·2 ms이고 평균 차이는 2.4 ms다. 이 다섯 값을 개별 요청의 꼬리 지연(p99처럼 가장 느린 소수 요청이 겪는 지연) 표본이라고 바꿔 부르면 안 된다.</p>

<p>NIST e-Handbook 7.3.1.2의 paired observations 식은 짝차이 평균에서 t값×차이 표준편차/√N만큼을 더하고 뺀다. 짝차이가 서로 독립인 정규 분포를 따른다고 가정하고 N=5를 넣으면 표본분산 0.3, 표준오차 √0.06≈0.24495 ms가 나온다. 자유도 4의 95% 양측 구간은 약 1.72–3.08 ms다.</p>
</div><ExplainedFormula question="평균 2.4 ms 악화라는 추정은 얼마나 흔들릴까?" idea="같은 조건 안에서 차이를 먼저 구하고, 그 차이들이 퍼진 정도로 평균 차이의 불확실성을 계산한다."
formula={String.raw`\bar d\pm t_{1-\alpha/2,N-1}\frac{s_d}{\sqrt N}`}
annotatedFormula={String.raw`\begin{gathered}\underbrace{\bar d}_{\text{짝차이 평균}}\ \pm\ \underbrace{\Delta}_{\text{오차 폭}}\\ \Delta=\underbrace{t_{1-\alpha/2,N-1}}_{\text{신뢰수준의 값}}\underbrace{\frac{s_d}{\sqrt N}}_{\text{표준오차}}\\ 2.4\pm2.776445\sqrt{0.3/5}\\ \approx[1.72,3.08]\ \mathrm{ms}\end{gathered}`}
operations={[{expression:"d_i=Y_i-Z_i",annotation:["같은 조건의 변경 후에서 기준을 빼","짝차이 계산"]},{expression:String.raw`s_d/\sqrt N`,annotation:["차이들의 표준편차를 표본수의 제곱근으로 나눠","평균 차이의 표준오차 계산"]},{expression:String.raw`\bar d\pm t s_d/\sqrt N`,annotation:["t값만큼의 오차 폭을 양쪽에 적용해","평균 차이의 신뢰구간 구성"]}]}
terms={[{symbol:"Y_i,Z_i",name:"짝지은 관측",description:"같은 조건 i에서 변경 후 실행과 기준 실행이 낸 평균 완료시간이다."},{symbol:String.raw`N,\bar d,s_d`,name:"차이 표본의 통계",description:"짝은 5개, 평균은 2.4 ms, 표본분산은 0.3 ms²다."},{symbol:String.raw`\alpha,t`,name:"신뢰수준과 t값",description:"α=.05이고 자유도 4의 양측값 2.776445를 쓴다."}]}
assumptions={["짝차이들이 서로 독립인 정규 분포 표본이라는 설명용 가정이다. 시간 자기상관이나 실행 순서 편향까지 저절로 풀어 주지는 않는다.","평균 차이의 구간이지 개별 요청 p99의 구간이 아니다. 지표와 조건 여럿을 동시에 판단할 때는 그 선택과 오류 관리도 설계한다."]}
interpretation="허용 악화가 3 ms라면 상한 3.08 ms가 3을 넘으므로 이 구간으로는 3 ms 이내라고 확인할 수 없다. 차이가 0보다 크다는 근거와 허용 범위 안이라는 근거는 서로 다른 판정이다." />
<div className={prose}><p>허용 악화를 3 ms로 미리 정했다면 상한 3.08 ms가 이를 넘으므로, 이 자료만으로는 허용 범위 안이라고 입증하지 못한다. 평균이 3보다 작다고 통과시키지 않는다. 알맞은 반복을 늘리거나 더 고쳐야 할 수 있다. 거꾸로 통계적 차이를 못 찾았다고 두 구현이 동등하다고 결론 내리지도 않는다.</p></div>
<CitationBlock source="NIST/SEMATECH e-Handbook · 7.3.1.2 paired observations" citeKey={6} href="https://www.itl.nist.gov/div898/handbook/prc/section3/prc312.htm">원문의 짝차이 평균 신뢰구간 식에 가정한 다섯 차이를 적용했다. 실행 순서·꼬리 지연·동등성의 자세한 실험 설계는 따로 다룬다.</CitationBlock></section>
<section id="limits" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">20. 한 조건의 성공은 어디까지일까?</h2><ShortExplainer spec={LIMITS_SHORT} /><div className={prose}>
<p>작은 묶음과 큰 묶음을 다 비교하면 서로 다른 병목을 찾는 데 도움이 된다. 그렇다고 어떤 회귀가 꼭 작은 묶음에서만, 다른 회귀가 큰 묶음에서만 나타나는 것은 아니다. 실제 입력 길이·동시 요청·도착률·출력 길이·캐시 상태·장치 조합에서 중요한 조건을 골라야 한다.</p>
<p>시작 준비와 충분히 반복한 실행은 나눠 재고, 오류·취소·재시도를 분모에서 감추지 않는다. 같은 입력과 버전, 드라이버, 전력·클럭 조건을 적어 둔다. 실행 순서는 번갈거나 무작위로 섞고 독립 반복을 확보해 시간에 따른 변화가 한쪽에 몰리지 않게 하며, 측정 도구 자체의 부담도 따로 확인한다.</p>
<p>시간표에서 늘어난 구간은 아직 원인 후보일 뿐이다. 그 구간에 붙은 분류 이름이 곧 근본 원인은 아니다. CPU 시간이 늘었어도 다른 요청의 대기나 GPU 동기화 때문일 수 있다. 변경을 하나씩 되돌리는 대조와 실제로 고른 경로를 통해 가설을 확인한다.</p>
<ProgressiveDetail title="자주 쓰는 기법에도 경계가 있다" preview="그래프의 지원 조건, 입력 재사용, 분리 서빙의 이득은 실제 경로와 부하에 달려 있다."><p>GPU 커널 안의 데이터 분기를 모두 CUDA Graph 금지 대상으로 묶지 않는다. 캡처하는 동안 CPU에서 값을 읽어 경로를 바꾸는 경우와, 기록된 커널 안에서 실행이 갈리는 경우는 다르다. 주소·수명·동적 크기의 구체적인 조건은 그래프를 다룬 글에서 확인한다.</p><p>같은 입력을 한 복사본에 모으면 재사용이 늘 수 있지만, 그런 일을 해 주는 별도 라우터가 없다고 재사용이 불가능하지는 않다. 한 복사본에서 되풀이된 입력도 다시 쓸 수 있다. 빈 캐시에서 구한 정적 적중률로 줄을 세운다고 앞으로의 묶음 순서가 정해지는 것도 아니다.</p><p>입력 처리와 다음 토큰 계산을 분리했다고 해서 모든 묶음 크기에서 가중치 읽기가 병목으로 남지는 않는다. 계산량·기록 읽기·전송·양쪽 큐와 배치를 새로 재야 한다. 구현마다 최대 수치 하나씩을 더해서는 이 비교를 얻을 수 없다.</p></ProgressiveDetail>
</div></section>
<section id="decision" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">21. 다음 변경은 새 시간표에서 시작</h2><ShortExplainer spec={DECISION_SHORT} /><div className={prose}>
<p>같은 입력에서 지킬 답의 조건과 지연 목표를 정하고 지금의 요청 경로를 적는 것이 첫 순서다. 그런 다음 후보마다 바뀌는 일, 새로 붙는 일, 겹침, 필요한 메모리를 써 본다. 직렬 가정이 맞으면 Amdahl 식으로 기대 범위를 구하고, 맞지 않으면 의존 시간표를 다시 계산한다.</p>
<p>이어서 같은 조건의 대조로 지연, 목표를 지킨 처리량, 품질을 확인한다. 비용 판단에는 겹치지 않는 장치 작업량과 실제 청구 규칙을 연결해야 하는데, 설정 이름이나 커널 하나의 배수로는 나머지 숫자를 대신할 수 없기 때문이다. 작은 시험에서 통과한 범위와 아직 확인하지 않은 부하도 남겨 둔다.</p>
</div><CumulativeDriftViz /><div className={prose}>
<p>바꿀 때마다 직전 버전하고만 견주면 작은 악화가 쌓인다. 5%씩 세 번 느려지면 처음에 고정한 기준보다 1.05³−1=15.7625% 나빠진다. 직전 버전보다 10% 넘게 느려지지 않으면 통과시키는 규칙이 있다고 하자(가정). 세 번 모두 통과하니 이 누적은 막지 못하므로, 마지막으로 승인한 기준과 견주는 규칙도 함께 둔다.</p>
<p>배포한 뒤에도 실제 부하와 청구, 성공한 업무의 단위를 다시 본다. 이전 버전으로 돌아갈 설정·모델·코드는 보존해 둔다. 100 ms 사례가 남긴 것은 무엇일까? 줄어든 20 ms가 어디에 있고 무슨 단위인지 안 다음에야 다음 개선과 비용을 계산할 수 있다. 실제 부하 생성과 지표 검증은 <Link to="/cs/ai/serving-benchmark-methodology">서빙 벤치마크</Link>에서 이어 간다.</p>
</div></section>
<section id="review" data-teach-level="review" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">22. 사례를 바꾸어 예측하기</h2><ShortExplainer spec={REVIEW_SHORT} /><ReviewPrompts questions={[
"관계 계산 40 ms를 2 배 빠르게 했는데 새 준비 5 ms가 생겼다면 100 ms 요청은 언제 끝날까? (답: 3절)",
"요청 20개가 함께 100→80 ms에 끝났다. 요청의 기다림 감소를 합한 400 ms를 GPU 작업 절감으로 써도 될까? (답: 11절)",
"허용 악화는 3 ms인데 평균 2.4 ms, 양측 95% 구간 1.72–3.08 ms를 얻었다. 평균만 보고 통과시키면 안 되는 까닭은? (답: 19절)"
]}/></section>
<ServingDecisionMapReturn current="scope" />
</div><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={projectMetas}/></>;}
