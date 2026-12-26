import ShortExplainer from "@/components/viz/ShortExplainer";
import { DUPL, LIMITS, NAMES, NOISECODE, PAPER, PICTURE, REVIEW } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import SamplingCaseViz from "./viz/SamplingCaseViz";
import FilterCaseViz from "./viz/FilterCaseViz";
import FlowMapViz from "./viz/FlowMapViz";
import TwoTableViz from "./viz/TwoTableViz";
import BinaryGaugeViz from "./viz/BinaryGaugeViz";
import PenaltyCurveViz from "./viz/PenaltyCurveViz";
import GradientSumViz from "./viz/GradientSumViz";
import NoiseStripViz from "./viz/NoiseStripViz";
import WeightOptimumViz from "./viz/WeightOptimumViz";
import DiscardCurveViz from "./viz/DiscardCurveViz";
import TableLookupViz from "./viz/TableLookupViz";
import UpdateOrderViz from "./viz/UpdateOrderViz";
import ProposalTraceViz from "./viz/ProposalTraceViz";
import KeepCompareViz from "./viz/KeepCompareViz";
import FivePositionViz from "./viz/FivePositionViz";
const prose="prose prose-neutral max-w-none dark:prose-invert";
const rows=[["0","문장 끝","[0,0,0]","[0,0,0]"],["1","red","[1,0,0]","[1,0,1]"],["2","cat","[1,2,0]","[2,0,1]"],["3","saw","[0,1,1]","[0,1,2]"],["4","dog","[0,0,1]","[1,1,0]"]];
export default function Word2VecNegativeSamplingArticle(){const sidebar=useCodeSidebar();const code=(key:string)=><CodeViewButton onClick={()=>sidebar.open(key,codeRefs[key])}/>;return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">1. 관찰 한 번에 모든 단어를 비교해야 할까?</h2><SamplingCaseViz/>
<div className={prose}><p>문장에서 함께 나온 단어를 보고 수의 표를 고친다고 해 보자. 단어 하나를 볼 때마다 사전의 모든 단어와 비교하면 사전이 클수록 일이 는다. 그렇다면 실제로 본 짝 하나와 따로 뽑은 두 짝만 비교해도 학습에 쓸 신호가 만들어질까? 먼저 비교 횟수를 세고 그 비교가 무엇을 뜻하는지 확인한다.</p><p>세 비교의 점수가 똑같이 1이어도 처리 방향은 다르다. 관찰한 짝에는 더 높은 점수를, 추첨으로 만든 짝에는 더 낮은 점수를 요구한다. 점수가 같은데 요구가 반대인 것은 문장에서 얻은 관찰과 따로 한 추첨이 하는 일이 다르기 때문이다.</p><p>이 글은 앞선 <a href="/cs/ai/word2vec">다섯 단어와 두 표</a>를 이어서 쓴다. 작은 계산에서 시작해 어느 줄이 얼마나 바뀌는지 따라가고, 끝에서는 실제 C 코드의 추첨과 갱신을 실행해 같은 단어를 여러 번 뽑거나 관찰한 정답을 다시 뽑았을 때 무엇이 달라지는지 확인한다.</p></div><p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>saw→cat 관찰과 saw→red·dog 추첨의 점수가 모두 1이어도 label은 1·0·0으로 갈릴까?</li><li>세 비교는 입력 saw 행 하나와 대상 cat·red·dog 세 행을 읽을까?</li><li>Negative label 0은 그 단어 쌍이 실제 언어에서 불가능하다는 판정일까?</li></ol><p>답은 <strong>예, 예, 아니요</strong>다. 관찰 경로와 추첨 경로는 같은 점수를 서로 반대 방향으로 학습시킬 수 있다.</p><ContentBoundary article="word2vec-negative-sampling"/>
</section>
<section id="black-box" data-teach-level="B" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">2. 문장과 추첨표는 맡은 일이 다르다</h2>
<FlowMapViz/>
<div className={prose}><p>전체 흐름에는 입구가 둘이다. 하나는 문장을 읽고 가까이 나타난 단어의 짝을 만들고, 다른 하나는 단어별 출현 횟수로 만든 추첨표에서 비교 대상을 고른다. 두 입구가 만든 기록을 합친 뒤, 지금 수의 표가 어느 기록을 잘 구별하는지 점검한다.</p><p>비교의 출발 단어는 두고 도착 단어만 바꾼다. 출발 쪽 줄 하나와 도착 쪽 줄마다 같은 자리끼리 곱해 더하면 점수가 나온다. 그러면 관찰에서 왔는지 추첨에서 왔는지는 어떻게 남길까? 점수에 표시를 붙이고, 표시와 어긋난 만큼 관련된 줄에 고칠 양을 보낸다.</p><p>문장을 줄이는 작업은 이보다 앞에 있다. 너무 자주 나오는 단어의 출현 일부를 먼저 지우면 뒤에 고를 이웃 자체가 바뀐다. 비교 대상을 더하는 추첨과 문장에서 출현을 빼는 작업은 별도 상자로 두자. 하나는 만든 질문에 비교를 붙이고, 다른 하나는 만들 질문의 재료를 바꾼다.</p></div>
</section>
<section id="case" data-teach-level="0" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">3. 같은 다섯 단어에서 세 번만 비교한다</h2><TwoTableViz/>
<div className={prose}><p>(가정) 문장은 <code>red saw cat saw dog</code>이고 위치는 왼쪽부터 0에서 4까지다. 위치 2의 cat과 왼쪽 위치 1의 saw가 가까이 나온 한 건만 고르자. 이 글의 계산은 saw를 입력으로, cat을 대상으로 둔다. 뒤에서 읽을 원본 C의 방향에 맞춘 선택인데, 문장을 왼쪽에서 오른쪽으로 읽는 방향과는 별개다.</p><p>번호 목록은 [문장 끝, red, cat, saw, dog]다. 문장의 번호열은 [1,3,2,3,4]이고 두 saw는 위치가 달라도 같은 번호 3을 갖는다. 아래 두 표도 앞 글과 같은 가정이다. 학습해서 얻은 좋은 수라고 주장하는 것이 아니라, 한 번 고칠 때 무슨 일이 일어나는지 계산할 출발점이다.</p></div>
<div className="my-6 overflow-x-auto"><table className="w-full text-sm"><caption className="mb-3 text-left">가정한 두 표: 한 단어도 역할에 따라 읽는 줄이 다르다</caption><thead><tr>{["번호","단어","입력 역할","비교 대상 역할"].map(x=><th key={x} className="p-2 text-left">{x}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r[0]}>{r.map((x,i)=><td key={i} className="border-t border-border p-2 whitespace-nowrap">{x}</td>)}</tr>)}</tbody></table></div>

<div className={prose}><p>입력 saw의 줄은 [0,1,1], 관찰 대상 cat의 줄은 [2,0,1]이다. 같은 자리끼리 곱해 더하면 0×2+1×0+1×1=1이다. 이 비교에는 문장에서 직접 관찰했다는 표시 1을 붙인다. 표시 1은 지금 점수가 1이라는 것과는 별개라서, 점수가 달라져도 관찰 표시는 그대로다.</p><p>이번에는 비교 대상으로 red와 dog를 하나씩 뽑았다고 하자. red의 줄 [1,0,1]과는 0×1+1×0+1×1=1이고, dog의 줄 [1,1,0]과도 0×1+1×1+1×0=1이다. 이 두 기록에는 추첨에서 왔다는 표시 0을 붙인다. 세 점수는 같아도 첫 비교와 뒤의 두 비교가 받은 표시는 다르다.</p><p>red가 문장에 없었다는 뜻으로 0을 붙인 것은 아니다. red는 실제로 다섯 단어 문장의 맨 앞에 있고, saw와 red가 가까이 나온 위치도 있다. 추첨 기록의 표시는 언어적으로 불가능한 짝을 증명하는 판정이 아니라, 이번 비교가 어느 경로에서 만들어졌는지를 알려 줄 뿐이다.</p><p>읽은 줄을 세어 보자. 입력에서는 saw 한 줄, 대상에서는 cat, red, dog 세 줄이다. 서로 다른 줄은 두 표에 걸쳐 모두 네 개다. 세 비교가 입력 줄을 함께 쓰므로 같은 saw 값을 곱셈에 세 번 써도 입력 줄이 세 개 생기지는 않는다. 점수를 계산한 횟수는 세 번이다.</p><p>문장 오른쪽에도 saw가 있고, 그 위치에서 cat과 만든 관찰은 또 한 건이다. 지금은 한 건의 계산을 선명하게 보려고 왼쪽만 골랐다. 문장 전체를 처리할 때는 오른쪽의 관찰과 그때 새로 고른 비교 대상도 따로 센다. 단어 종류, 출현 한 번, 비교 한 건을 구별해 두면 중복을 다루는 규칙이 쉽게 읽힌다.</p><p>
            번호 0인 문장 끝도 두 표에 자리가 있지만, 이 작은 한 건에서는 비교 대상으로 쓰지 않았다. 저장된 줄이 있다고 모든 단계에서 그 줄을 고른다고 결론 낼 수는 없다. 실제 코드가 번호 0을 뽑았을 때 다른 번호로 바꾸는 장면은 16절에서 본다.
          </p></div>
</section>
<section id="picture" data-teach-level="1" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">4. 관찰 한 건에 비교 두 건을 붙인다</h2><ShortExplainer spec={PICTURE}/>
<div className={prose}><p>첫 장면은 saw에서 cat으로 이어지는 관찰 하나다. 둘째 장면에서는 같은 출발점에 red와 dog의 비교가 붙고, 셋째 장면에서는 세 점수가 모두 1이어도 요구하는 방향이 다른 것을 보인다. 여기까지는 새 단어의 뜻을 외우기보다 어떤 값이 어디서 왔는지를 따라가면 된다.</p></div>
<div className={prose}><p>비교 하나에서 고칠 양을 구했으면 출발 쪽과 도착 쪽 모두에 돌려줘야 한다. cat, red, dog는 서로 다른 대상 줄이라 각자 자기 비교에서 온 양을 받고, saw의 입력 줄은 세 비교에서 온 양을 모두 받는다. 한쪽만 고치고 끝내면 원래 의도한 두 표의 학습과 달라진다.</p><p>추첨 결과가 red, red였다고 바꿔 보자. 비교는 여전히 두 번 늘지만 대상 줄은 같은 red를 두 번 가리킨다. 서로 다른 대상 줄의 수는 줄어도 두 기록의 기여가 사라지지는 않는다. 같은 줄을 한 번 읽어 두 배로 계산할지, 한 번 고친 줄을 다음 비교에서 다시 읽을지는 실행 규칙에 달렸다.</p></div>
</section>
<section id="why" data-teach-level="2" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">5. 계산을 줄이면 묻는 질문도 달라진다</h2><BinaryGaugeViz/>
<div className={prose}><p>후보가 다섯뿐이면 다섯 번 대신 세 번 비교해도 차이가 작다. 사전에 단어가 100,000개이고 따로 뽑는 비교가 두 개라면 이야기가 달라져, 매번 100,000개 점수를 계산하던 일이 관찰 하나와 비교 둘로 준다. 그래도 추첨표를 준비하는 비용이나 문장을 읽는 비용까지 사라지지는 않는다.</p><p>중요한 변화는 질문에 있다. 앞의 방식은 이 입력 뒤에 어떤 단어를 고를지 후보 전체에 확률을 나눴다. 지금은 짝마다 관찰 쪽에서 왔는지 추첨 쪽에서 왔는지를 묻는다. cat의 값을 높게 줘도 red와 dog의 값이 그만큼 줄도록 전체를 묶는 나눗셈은 하지 않는다.</p></div><div className={prose}><p>점수 1을 뒤에서 정의할 변환에 넣으면 약 0.731059다. 같은 세 점수에 각각 적용해 더하면 약 2.193176이 된다. 합이 1을 넘었다고 계산이 틀린 것은 아니다. 서로 다른 이진 질문 셋의 값을 더했기 때문이며, 단어 셋 중 하나를 뽑는 확률로 읽으려던 가정을 고쳐야 한다.</p><p>줄마다 원소가 세 개면 점수 하나에 곱셈 세 번과 덧셈 두 번이 든다. 대상 셋을 평가하면 곱셈 아홉 번과 덧셈 여섯 번, 다섯 후보를 모두 평가하면 열다섯 번과 열 번이다. 이 셈은 점수를 만드는 산술만 센 것이라 값을 읽는 시간과 표를 고치는 계산은 빠져 있다. 무엇을 셌는지 고정해야 같은 숫자로 비용을 비교할 수 있다.</p><p>추첨표를 바꾸면 어떤 비교를 자주 만나는지도 달라진다. red를 자주 뽑으면 saw와 red를 낮추라는 요구가 더 자주 생기고, 비교를 두 개에서 스무 개로 늘려도 이런 요구의 총비중이 바뀐다. 계산량을 줄이는 장치가 무엇을 학습할지 정하는 장치이기도 하다는 점을 먼저 기억해 두자.</p></div>
</section>
<section id="names" data-teach-level="3" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">6. 이제 역할마다 이름을 붙인다</h2><ShortExplainer spec={NAMES}/>
<TermBreakdown title="이미 본 역할에 이름 붙이기" items={[
{term:"Positive pair",description:"문장에서 고른 관찰 쌍이다. 이 글에서는 입력 saw와 대상 cat에 라벨 1을 붙였다."},
{term:"Negative sample",description:"별도 분포에서 뽑아 라벨 0을 붙이는 대상이며 이번에는 red와 dog다.",boundary:"한 번도 관찰된 적 없는 단어 쌍이라는 뜻은 아니다."},
{term:"SGNS",description:"Skip-gram with negative sampling의 줄임말이다. 관찰 쌍과 뽑은 비교 쌍의 이진 손실로 두 표를 학습한다."},
{term:"Noise distribution q",description:"비교 대상을 뽑는 확률이다. 단어별 빈도를 바꿔 만든 추첨표에 해당한다."},
{term:"Subsampling",description:"이웃을 만들기 전에 단어 출현 일부를 버리는 작업이다. 추첨 비교를 더하는 단계와는 다르다."},
{term:"Sigmoid σ",description:"점수 s를 1/(1+exp(−s))로 바꾸는 함수다. 유한한 점수를 0과 1 사이로 옮긴다."}
]}/>
<div className={prose}><p>기호는 짧게 정한다. 입력 줄은 v, 대상 단어 c의 줄은 u_c, 점수는 s_c=u_cᵀv로 쓴다. 관찰에서 온 라벨은 y=1, 추첨에서 온 라벨은 y=0이다. 여기서 얻는 이진 값은 고른 학습 분포에 대한 구별 기준일 뿐, 단어가 문장에 나타날 확률이라고 바꿔 부르지 않는다.</p></div>
</section>
<section id="sgns" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">7. 세 점수를 손실 하나로 모은다</h2>
<PenaltyCurveViz/>
<ExplainedFormula question="관찰 하나와 추첨 둘의 손실은 얼마일까?" idea={<p>관찰은 σ(s)가 클수록, 추첨은 1−σ(s)=σ(−s)가 클수록 벌점이 작다. 확률의 곱을 자연로그로 바꿔 더한 뒤 최소화하도록 부호를 뒤집는다.</p>} formula={String.raw`L=-\ln\sigma(s^+)-\sum_{i=1}^{k}\ln\sigma(-s_i^-)`} annotatedFormula={String.raw`\begin{aligned}\sigma(s)&=\frac1{1+e^{-s}},\quad s_c=u_c^\top v\\L&=\underbrace{-\ln\sigma(s^+)}_{\text{관찰 한 건}}+\underbrace{-\sum_{i=1}^{k}\ln\sigma(-s_i^-)}_{\text{추첨 건별 벌점}}\\L_{\rm case}&=-\ln\sigma(1)-2\ln\sigma(-1)\\&\approx0.313262+2(1.313262)=2.939785\end{aligned}`} operations={[{expression:String.raw`-\ln\sigma(s^+)`,annotation:["관찰한 짝을 낮게 보았을수록","큰 벌점을 부여"]},{expression:String.raw`-\sum_{i=1}^{k}\ln\sigma(-s_i^-)`,annotation:["추첨에서 만든 각 짝의","라벨 0 벌점을 따로 더함"]}]} terms={[{symbol:"s^+,s_i^-",name:"두 종류의 점수",description:"v를 함께 써도 대상 행은 다를 수 있다. 위첨자는 점수의 양수·음수 부호가 아니다."},{symbol:"k",name:"추첨 건수",description:"이상식은 뽑은 k건을 모두 넣는다. 코드의 건너뛰기는 뒤에서 구별한다."},{symbol:"L",name:"합산 손실",description:"이번 관찰 한 건의 라벨 1 항과 라벨 0 항 k개를 합한다."}]} assumptions={["이 절은 수학적 sigmoid와 자연로그를 쓴다.","추첨 결과를 red와 dog로 고정했고 아직 표는 갱신하지 않았다."]} interpretation="점수가 모두 1이어도 cat의 벌점은 약 0.313262, red와 dog의 벌점은 각각 약 1.313262다."/>
<div className={prose}><p>고르지 않은 출력 행에는 이 손실에서 직접 돌아오는 항이 없다. 그래서 쌍 하나의 점수와 갱신 비용은 줄 길이 d에 대해 대략 (k+1)d에 비례한다. 이를 희소한 행 접근이라고 부를 수는 있지만, 쓰는 프로그램의 기울기 저장 형식까지 저절로 희소하다는 뜻은 아니다. 두 표의 저장 공간은 여전히 단어 수에 비례한다.</p></div>
</section>
<section id="gradient" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">8. 오차를 두 표의 해당 행으로 돌려보낸다</h2><GradientSumViz/>
<div className={prose}><p>한 항을 라벨 y로 합쳐 쓰면 ℓ(s,y)=−y lnσ(s)−(1−y)ln(1−σ(s))다. σ의 미분이 σ(1−σ)이므로 첫 로그 항의 미분은 −y(1−σ), 둘째는 (1−y)σ이고, 더하면 σ−y만 남는다. 확률에 매긴 벌점이 점수를 고치는 오차로 바뀌는 지점이다.</p></div>

<ExplainedFormula question="세 오차는 saw 입력 줄로 어떻게 돌아올까?" idea={<p>점수는 두 행의 내적이다. 점수 오차에 맞은편 행을 곱하면 그 행을 바꿀 기울기가 된다. 입력 v는 세 점수가 함께 쓰므로 세 기여를 더한다.</p>} formula={String.raw`\partial_s\ell=\sigma(s)-y,\quad\nabla_vL=\sum_j(\sigma(s_j)-y_j)u_j`} annotatedFormula={String.raw`\begin{aligned}\partial_s\ell&=\underbrace{\sigma(s)-y}_{\text{예측과 라벨의 차이}}\\\nabla_vL&=\underbrace{\sum_j(\sigma(s_j)-y_j)u_j}_{\text{대상 행을 통해 입력에 누적}}\\\nabla_{u_j}\ell_j&=(\sigma(s_j)-y_j)v\\\nabla_vL&=(p-1)[2,0,1]+p[1,0,1]+p[1,1,0]\\&=[4p-2,p,2p-1]\approx[0.924234,0.731059,0.462117]\\v_{\rm next}&=v-0.1\nabla_vL\approx[-0.092423,0.926894,0.953788],\quad p=\sigma(1)\end{aligned}`} operations={[{expression:String.raw`\sigma(s)-y`,annotation:["관찰은 음수, 추첨은 양수인","점수 기울기를 계산"]},{expression:String.raw`\sum_j(\sigma(s_j)-y_j)u_j`,annotation:["세 대상 행을 통과한 기여를","공통 입력에 더함"]}]} terms={[{symbol:"v,u_j",name:"입력과 대상 행",description:"이번에는 v가 saw, 대상이 cat·red·dog다."},{symbol:"j",name:"비교 기록 번호",description:"중복 단어를 뽑으면 같은 행이 여러 기록에 나타난다."},{symbol:"0.1",name:"가정한 학습률",description:"이 절의 이상 기울기에 곱해 한 번 내려가는 크기다."}]} assumptions={["기울기는 모두 갱신 전 표에서 계산한다.","같은 대상 행이 되풀이되면 그 행의 기여도 합쳐야 한다."]} interpretation="cat 출력 기울기는 (p−1)[0,1,1], red와 dog는 각각 p[0,1,1]이다. 내려가는 갱신에서는 기울기의 부호를 뒤집는다."/>
<div className={prose}><p>점수가 서로 독립된 변수라면 관찰 항은 점수를 올리고 추첨 항은 내린다. 실제로는 여러 점수가 같은 행을 함께 쓴다. 다른 비교에서 돌아오는 기여와 유한한 학습률 때문에 관찰 점수가 매번 오른다고 보장할 수 없다. 같은 점수에 반대 라벨이 붙는 가장 작은 경우는 11절에서 본다.</p><p>따로 둔 수치 예도 같은 식으로 읽는다. 관찰 점수가 1, 추첨 점수 둘이 0과 −1이면 손실은 −lnσ(1)−lnσ(0)−lnσ(1)≈1.319671이다. 마지막 σ(1)은 음수 점수 −1의 부호를 한 번 더 뒤집어 얻은 값이다. 이 예의 점수는 앞 표에서 실제로 나온 세 점수와 섞지 않는다.</p></div>
</section>
<section id="noise" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">9. 자주 나온 단어는 얼마나 자주 뽑아야 할까?</h2><NoiseStripViz/>
<div className={prose}><p>이제 비교 대상을 어떻게 고르는지 보자. (가정) 앞의 다섯 단어 문장과 별개인 전체 자료의 출현 횟수를 번호 순서로 [1,1,1,16,1]이라 둔다. saw가 16번, 나머지는 한 번씩이고 총합은 20이며 문장 끝의 횟수도 들어 있다. 원문 코드를 관찰할 때도 이 가정 빈도표를 직접 넣는다.</p></div>

<ExplainedFormula question="빈도 16이 왜 추첨 확률 2/3이 될까?" idea={<p>빈도를 그대로 쓰면 saw의 비중은 16/20이고, 모든 단어를 똑같이 뽑으면 1/5이다. 3/4승은 큰 빈도의 격차를 줄인 다음 그 무게 전체가 합 1이 되도록 나눈다.</p>} formula={String.raw`q(c)=\frac{f(c)^{3/4}}{\sum_u f(u)^{3/4}}`} annotatedFormula={String.raw`\begin{aligned}a_c&=\underbrace{f(c)^{3/4}}_{\text{빈도 격차를 완화}}\\q(c)&=\underbrace{\frac{a_c}{\sum_u a_u}}_{\text{전체 무게로 나눔}}\\f&=[1,1,1,16,1],\quad a=[1,1,1,8,1],\quad\sum_u a_u=12\\q(\mathrm{saw})&=8/12=2/3,\quad q(\mathrm{red})=1/12\\(10000/100)^{3/4}&=100^{3/4}\approx31.6228\end{aligned}`} operations={[{expression:String.raw`f(c)^{3/4}`,annotation:["원 빈도에 1보다 작은 지수를 적용해","큰 항의 상대 비중을 줄임"]},{expression:String.raw`\frac{a_c}{\sum_u a_u}`,annotation:["변환한 무게 전체를 분모로 써서","확률의 합을 1로 만듦"]}]} terms={[{symbol:"f(c)",name:"고정한 빈도",description:"횟수 대신 같은 총합으로 나눈 상대빈도를 써도 정규화한 결과는 같다."},{symbol:"q(c)",name:"이상적인 추첨 확률",description:"한 번 뽑을 때 그 단어가 골라질 확률이다."},{symbol:"3/4",name:"논문에서 선택한 지수",description:"모든 자료에서 최적이라는 수학 법칙은 아니다."}]} assumptions={["빈도는 음수가 아니고 무게의 전체 합은 양수다.","원본 C의 유한 표, 번호 0 바꾸기, 정답 제외를 아직 적용하지 않은 분포다."]} interpretation="10,000 대 100이라는 원래 비율 100:1도 약 31.6:1로 준다. 비율을 구한 뒤에는 나머지 단어의 무게까지 넣어 확률로 나눠야 한다."/>
<div className={prose}><p>q는 라벨 0 안에서 어떤 단어를 얼마나 자주 고를지를, k는 관찰 한 건에 라벨 0 기록을 몇 개 붙일지를 정한다. 둘 다 학습 분포의 일부로 적어 둬야 하지만 같은 역할이라고 부르면 무엇을 바꿨는지 놓치기 쉽다.</p></div>
</section>
<section id="count-prior" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">10. 뽑는 개수는 학습의 비중까지 바꾼다</h2><WeightOptimumViz/>
<div className={prose}><p>관찰 한 건마다 추첨 기록 k개를 모두 같은 무게로 넣는 모형에서 라벨 1의 비중은 1/(k+1)이다. k=5면 1/6, k=20이면 1/21이다. 추첨 항만 세면 네 배지만 관찰 항까지 넣은 내적은 6회에서 21회로 늘어 3.5배다. 실제 실행시간은 표 접근과 준비 비용도 들어 있어 이 비율만으로 정해지지 않는다.</p></div>

<ExplainedFormula question="추첨을 늘리면 최적 점수도 달라질까?" idea={<p>같은 점수 하나를 자유롭게 조절할 수 있다고 가정한다. 그 점수에 관찰 무게 a와 추첨 무게 b가 걸리면 두 요구가 균형을 이루는 곳에서 미분이 0이 된다.</p>} formula={String.raw`L(s)=-a\ln\sigma(s)-b\ln\sigma(-s),\quad s^*=\ln(a/b)`} annotatedFormula={String.raw`\begin{aligned}L(s)&=-a\ln\sigma(s)-b\ln\sigma(-s)\\L'(s)&=\underbrace{(a+b)\sigma(s)-a}_{\text{두 라벨의 기울기 합}}\\\sigma(s^*)&=\frac{a}{a+b},\quad s^*=\underbrace{\ln(a/b)}_{\text{관찰과 추첨 무게의 로그비}}\\a=1,\ b=k&:\quad s^*=-\ln k\\s^*_{20}-s^*_{5}&=-\ln20+\ln5=-\ln4\end{aligned}`} operations={[{expression:String.raw`(a+b)\sigma(s)-a`,annotation:["관찰과 추첨에서 온 기울기를 합해","균형인 지점을 찾음"]},{expression:String.raw`\ln(a/b)`,annotation:["최적 이진 확률의 승산을 뒤집어","최적 점수로 변환"]}]} terms={[{symbol:"a,b",name:"한 점수에 걸린 두 무게",description:"양의 관찰 무게와 양의 추첨 무게다."},{symbol:"s^*",name:"독립 점수의 최소점",description:"이상 모형의 자유 변수 하나에 대한 결과다."},{symbol:"k",name:"관찰당 추첨 개수",description:"조건부 분포가 같은 특수한 예에서 b=k로 둔다."}]} assumptions={["a와 b가 모두 양수이고 점수 s를 다른 점수와 따로 바꿀 수 있다.","함께 쓰는 저차원 벡터의 모든 점수가 동시에 이 값에 닿는다고 보장하지 않는다.","한쪽 무게가 0이면 유한한 최소점이 없이 점수가 한쪽 무한대로 가는 경계를 따로 본다."]} interpretation="k를 바꾸는 것은 같은 목적을 더 정확히 계산하는 일에 그치지 않는다. 추첨의 비중과 이 독립 모형의 최적 점수가 함께 바뀐다."/>
<div className={prose}><p>두 무게가 양수면 이차 미분은 (a+b)σ(s)(1−σ(s))로 양수다. 그래서 위에서 미분이 0인 점은 이 한 변수 문제의 유일한 최소점이다. 다만 다른 점수와 따로 움직일 수 있다는 가정이 있어야 한다.</p><p>q를 바꾸면 단어별 b가, k를 바꾸면 추첨 전체의 무게가 달라진다. 이 균형을 전체 동시 출현 표와 잇는 설명은 <a href="/cs/ai/distributional-semantics">분포 의미론의 행렬 해석</a>에서 이어진다. 여기서는 비교 하나의 목적과 코드가 실제로 넣는 기록의 범위를 구별하는 데 집중한다.</p></div>
</section>
<section id="duplicates" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">11. 같은 단어가 다시 뽑히면?</h2><ShortExplainer spec={DUPL}/>
<div className={prose}><p>추첨에서도 cat이 나올 수 있다. 관찰 cat 한 건과 추첨 cat 한 건을 둘 다 넣으면 같은 점수에 라벨 1과 0이 한 번씩 걸리고, 합친 미분은 2σ(s)−1이다. s=1에서 약 0.462117로 양수라 내려가는 갱신은 이 점수를 낮추려 한다. 두 무게가 같을 때 최적 점수는 0이다. 관찰이라는 이유만으로 점수가 반드시 오른다는 주장의 반례다.</p><p>처리 정책은 여러 가지다. 뽑힌 cat을 그대로 두면 원래 q에서 뽑은 기록의 합을 계산한다. cat이 나오면 버리고 다시 뽑는 정책은 cat을 뺀 조건부 분포를 만든다. 다시 뽑지 않고 건너뛰면 들어가는 음수 기록 수가 준다. 같은 k 설정만 적어 두면 서로 다른 실행을 같은 것으로 오해할 수 있다.</p><p>red가 두 번 뽑혀도 선택지가 있다. 두 번의 기여를 다 넣을 수도, 한 번만 남길 수도 있다. 갱신 전 점수로 두 번 계산한 합과, 첫 갱신 뒤 바뀐 red를 다시 읽는 순차 갱신은 대개 같지 않다. 행을 함께 썼다는 사실과 기록마다 평가한 시점을 함께 적어야 한다. 원본은 16절에서 보듯 중복을 남긴다.</p></div>
</section>
<section id="subsampling" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">12. 문장을 먼저 줄이면 이웃부터 달라진다</h2><FilterCaseViz/>
<div className={prose}><p>같은 문장에서 두 saw와 마지막 dog를 뺐다고 하자. 남은 순서는 red cat이다. 이제 cat의 반경 1에는 red 한 위치만 있다. 원래 cat 옆의 두 saw는 사라지고 두 칸 떨어져 있던 red가 새 이웃이 된다. 자료에서 실제 출현을 지우면 뒤에 생기는 관찰 쌍의 분포와 거리도 바뀐다.</p></div>

<div className={prose}><p>빈도가 큰 단어를 일부 버리는 것은 학습 질문이 너무 흔한 출현에 쏠리는 일을 줄이려는 것이다. 어떤 제거가 좋은지는 자료와 뒤따르는 과제에 달렸다. 빈도가 작다는 이유만으로 모든 문장에서 중요한 단어라고 증명되지 않고, 단어를 많이 버렸다는 이유만으로 품질이 좋아지지도 않는다.</p></div>
<DiscardCurveViz/>
<ExplainedFormula question="논문의 제거 확률은 어떻게 읽을까?" idea={<p>상대빈도 f에 비해 기준 t가 작을수록 덜 남긴다. f가 너무 작아 제거 확률이 음수로 나오면 확률 범위로 제한한 수학적 규칙을 따로 밝혀야 한다.</p>} formula={String.raw`P_{\rm discard}=\max(0,1-\sqrt{t/f}),\quad P_{\rm keep}=\min(1,\sqrt{t/f})`} annotatedFormula={String.raw`\begin{aligned}r&=\underbrace{t/f}_{\text{기준과 상대빈도의 비}}\\P_{\rm discard}&=\underbrace{\max(0,1-\sqrt r)}_{\text{유효 확률로 제한}}\\P_{\rm keep}&=1-P_{\rm discard}=\min(1,\sqrt r)\\t=10^{-5},f=10^{-3}&:\quad r=0.01,\ P_{\rm discard}=0.9\\t=10^{-5},f=10^{-6}&:\quad r=10,\ P_{\rm discard}=0\end{aligned}`} operations={[{expression:String.raw`t/f`,annotation:["같은 단위의 상대빈도를 나누어","제거 강도를 정하는 비율 생성"]},{expression:String.raw`\max(0,1-\sqrt r)`,annotation:["논문 식의 음수 영역을 제한해","버릴 확률로 해석"]}]} terms={[{symbol:"f",name:"상대빈도",description:"단어 횟수를 전체 횟수로 나눈 값이다. 9절의 정규화 분포와 달리 여기에는 실제 비율이 필요하다."},{symbol:"t",name:"선택한 기준",description:"논문은 보통 10⁻⁵ 정도라고 설명한다. 실제 설정값을 적어 둔다."},{symbol:"r",name:"빈도에 대한 비율",description:"f가 작으면 r은 1보다 커질 수도 있다."}]} assumptions={["f와 t는 양수다. 제거를 끄는 설정은 별도 분기로 다룬다.","max는 논문 식을 확률 범위로 읽으려고 둔 명시적 제한이다. 원본 C에 이 max 호출이 있다는 주장은 아니다."]} interpretation="원본 C는 이 식과 다른 유지 비교값을 쓴다. 같은 t/f=.01에서 논문식의 유지 .1과 코드의 .11을 17절에서 대조한다."/>
</section>
<section id="paper-negative-sampling" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">13. 논문의 식과 보고된 실험은 구별한다</h2><ShortExplainer spec={PAPER}/>
<div className={prose}><p>Mikolov 등의 2013년 논문 2.2절 식 (4)는 관찰의 로그항 하나에 추첨 분포의 기대값 k개를 더해 최대화한다. 이 글 7절은 실제로 뽑은 red와 dog를 넣고 부호를 뒤집은 한 번의 최소화 손실이다. 뽑기 전의 평균 목적과 뽑은 뒤의 손실은 이어지지만 같은 표기는 아니다.</p></div>
<ExplainedFormula question="원문 식의 기대값은 이번 세 비교와 어떻게 이어질까?" idea={<p>고정한 표에서 q로 뽑은 음수항을 평균하면 원문의 기대항이 된다. 이번 red와 dog는 그 평균을 추정하는 특정한 추첨 결과다.</p>} formula={String.raw`J=\ln\sigma(u_c^\top v)+\sum_{i=1}^k\mathbb E_{n_i\sim q}\ln\sigma(-u_{n_i}^\top v)`} annotatedFormula={String.raw`\begin{aligned}J&=\ln\sigma(u_c^\top v)+\underbrace{\sum_{i=1}^k\mathbb E_{n_i\sim q}\ln\sigma(-u_{n_i}^\top v)}_{\text{추첨 전 평균 기여}}\\\widehat J&=\ln\sigma(1)+\ln\sigma(-1)+\ln\sigma(-1)\\\widehat J&\approx-2.939785,\quad L=-\widehat J\\\mathbb E[\widehat J]&=J\end{aligned}`} operations={[{expression:String.raw`\sum_{i=1}^k\mathbb E_{n_i\sim q}\ln\sigma(-u_{n_i}^\top v)`,annotation:["추첨에서 만날 항들의 기대값을","k회 분량으로 더함"]}]} terms={[{symbol:"J",name:"논문의 최대화 목적",description:"관찰 쌍과 지금의 표를 고정한 평균 목적이다."},{symbol:String.raw`\widehat J`,name:"특정 추첨의 값",description:"이번에는 red와 dog로 계산했다."},{symbol:String.raw`\mathbb E`,name:"추첨 전 평균",description:"그 분포에서 여러 결과를 얻었을 때의 가중 평균이다."}]} assumptions={["추첨마다의 주변분포가 q이고 항을 건너뛰지 않는다. 기대값의 합에 독립성이 꼭 필요한 것은 아니다.","원본의 번호 바꾸기와 정답 제외를 적용한 실행은 실제로 들어간 분포와 항으로 다시 해석한다."]} interpretation="원문이 표본만 쓴다고 말하는 것은 q의 확률값을 손실 항에 직접 넣지 않는다는 뜻이다. q를 무엇으로 고르든 결과에 영향이 없다는 뜻은 아니다."/>
<div className={prose}><p>2.3절 식 (5)의 제거 규칙과 3/4승은 논문이 고른 방법이다. 3절 표 1은 당시 약 10억 단어의 뉴스 자료, 최소 출현 5회와 약 692,000 단어 목록, 300차원 표현에서 잰 유추 과제 결과다. 거기 제시된 k 범위와 시간·정확도를 모든 자료의 최적값이나 보장으로 넓히지 않는다.</p></div>
<CitationBlock citeKey={1} source="Mikolov et al. · 1310.4546v1 · 2.2–2.3, Eq4–5, Table1" href="https://arxiv.org/html/1310.4546v1#S2.SS2"><p>원문 식 (4)의 기대항에는 같은 세 점수를 넣었다. 식 (5)는 단어 제거 단계에, 표 1은 거기 밝힌 자료와 평가 범위에 적용했다.</p></CitationBlock>
</section>
<section id="source-noise" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">14. 실제 C 코드의 추첨표 만들기</h2><ShortExplainer spec={NOISECODE}/>
<div className={prose}><p>저자 저장소의 <code>20c129af</code> 버전을 고정했다. <code>InitUnigramTable</code>은 실제 빈도의 0.75승을 합한 뒤 100,000,000칸의 정수 표를 채운다. 누적확률에 비례하는 길이만큼 번호를 되풀이해 넣는 방식이다. 관찰에서는 앞의 [1,1,1,16,1]을 넣고 원본 함수를 실제로 호출했다.</p></div>
{code("unigram")}
<div className={prose}><p>실제 표에서 번호 0부터 센 칸 수를 아래에 적었는데, 이상적인 1/12과 2/3에 가깝지만, 정수 칸을 채우는 경계 비교 때문에 똑같은 유리수는 아니다. <code>int</code>가 4바이트인 이 관찰 환경에서는 표만 400,000,000바이트다. 이런 준비 비용까지 비교 한 번의 상수 시간 조회로 뭉뚱그려서는 안 되는 셈이다.</p></div>
<div className="my-5 overflow-x-auto"><table className="w-full text-sm"><thead><tr><th className="p-2 text-left">번호</th><th className="p-2 text-left">이상 무게</th><th className="p-2 text-left">실제 표의 칸 수</th></tr></thead><tbody>{[[0,1,8333335],[1,1,8333333],[2,1,8333334],[3,8,66666666],[4,1,8333332]].map(r=><tr key={r[0]}>{r.map((x,i)=><td key={i} className="border-t p-2">{x}</td>)}</tr>)}</tbody></table></div>
<div className={prose}><p>지금 원문은 문장에서 이웃을 고른 뒤, 이웃의 입력 줄로 가운데 단어를 대상으로 삼는다. 관찰 위치가 cat이고 이웃이 saw일 때 실제 출발 줄이 saw인 까닭이다. 논문이 설명한 가운데→이웃 방향과 구별하려고 이 글의 작은 사례도 saw→cat으로 고정했다.</p></div>
{code("direction")}
</section>
<section id="source-update" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">15. 같은 세 비교를 원본 갱신으로 돌려 보면</h2><TableLookupViz/>
<div className={prose}><p>관찰 코드는 원본에서 쌍 하나를 처리하는 521–542행 블록을 한 글자도 바꾸지 않고 작은 호출 함수에 넣었다. 입력 saw, 정답 cat, 학습률 0.1, 추첨 횟수 2를 지정하고 난수 상태는 43에서 시작한다. 문장 전체의 학습이 아니라 지정한 쌍 하나의 원문 제어와 수 갱신을 확인한 실행이다.</p></div>
{code("proposal")}

<div className={prose}><p>첫 갱신은 정답 cat을 라벨 1로 처리한다. 이어서 실제 상태 갱신과 추첨표 조회에서 red와 dog가 차례로 나온다. 조회 위치는 16,544,202와 92,103,759이고 각각 번호 1과 4가 들어 있다. 3절의 비교 두 건이 원본에서도 실제로 일어나도록 이 시작 상태를 골랐다.</p></div>
{code("update")}
<div className={prose}><p>점수는 세 번 다 1이다. 원본은 수학적 sigmoid를 매번 계산하지 않고 미리 만든 표를 읽는다. 조회식 안의 <code>1000/6/2</code>가 정수 계산으로 83이 되어 점수 1은 581번을 읽고 약 0.725517869를 얻는다. 수학적 σ(1)≈0.731058579와 이 값을 섞으면 작은 차이가 어디서 오는지 놓친다.</p></div>
{code("sigmoid")}
<UpdateOrderViz/>
<div className={prose}><p>원본의 g는 학습률과 감소 방향이 이미 들어간 (라벨−표의 값)×0.1이다. 관찰 cat에서 약 +0.027448213, 두 추첨에서 각각 −0.072551787이다. 옛 출력 줄에 g를 곱해 입력 쪽 고칠 양에 더한 다음 그 출력 줄을 바로 고친다. 입력 saw는 세 비교가 끝난 뒤 모인 양을 한 번 더한다.</p><p>실제 결과에서 saw 입력은 약 [−0.090207145,0.927448213,0.954896450]이다. 이상식을 쓴 8절의 [−0.092423,0.926894,0.953788]과 가깝지만 같지는 않다. 출력 cat은 약 [2,0.027448213,1.027448180]이 됐고, 고르지 않은 출력 saw와 문장 끝 줄은 그대로였다. 같은 단어 saw라도 입력 역할과 출력 역할은 구별해야 한다.</p></div>
{code("observation")}
</section>
<section id="source-policy" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">16. 중복 네 번과 건너뛴 한 번을 따라가면</h2><ProposalTraceViz/>
<div className={prose}><p>두 표를 원래 가정값으로 되돌린 뒤 추첨 횟수를 6, 시작 상태를 0으로 바꾼다. 실제 제안은 dog, saw, saw, saw, saw, cat 순이다. 처음 두 조회에서 표가 준 원래 번호는 0이었는데, 코드는 그 번호를 그대로 쓰지 않고 다른 단어 번호로 바꾼다. 그러니 표의 무게만으로는 최종 비교 대상의 분포를 다 설명할 수 없다.</p></div>
{code("policy")}

<div className={prose}><p>마지막 cat은 이번 정답 번호와 같아서 <code>continue</code>로 건너뛴다. 반복 번호는 그대로 늘어나므로 채워 넣으려는 재추첨은 없다. 음수 갱신은 5회, 양수까지 넣은 내적은 6회다. 서로 다른 출력 줄은 cat, dog, saw 셋이다. 설정값 6, 음수 갱신 수 5, 내적 수 6은 따로 센다.</p><p>출력 saw는 네 번 나오고 매번 바로 바뀐다. 다음 비교는 바뀐 줄을 읽지만 입력 saw는 쌍 하나가 끝날 때까지 이전 값을 지닌다. 관찰 결과 출력 saw는 약 [0,0.626154482,1.626154420], 입력 saw는 약 [−0.017655361,0.606009603,0.332163990]이다. 첫 점수 하나를 계산해 기여를 네 배 한 실행이 아니다.</p><p>원본이 확인하는 것은 이번 정답과 번호가 같은지뿐이다. 그 짝이 자료 어딘가에서 관찰된 적이 있는지 전체 목록을 뒤지지 않는다. 이 구별을 놓치면 관찰된 짝을 음수에서 모두 빼는 알고리즘으로 잘못 알게 된다.</p><p>근사표를 벗어난 점수도 따로 봐야 한다. 원본은 점수가 6보다 크면 확률을 1로, −6보다 작으면 0으로 처리하므로 정확한 sigmoid의 유한 점수 기울기와 같지 않다. 앞의 수치 사례는 이 경계를 넘지 않는다. 이런 근사와 병렬 실행까지 든 실제 학습의 품질은 따로 재야 한다.</p></div>
</section>
<section id="source-filter" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">17. 원본은 다섯 단어 가운데 둘을 남긴다</h2><KeepCompareViz/>
<div className={prose}><p>같은 빈도표에서 전체 횟수는 20이다. saw의 상대빈도는 16/20=0.8, 나머지는 1/20=0.05다. (가정) 기준을 0.008로 두면 saw의 t/f=0.01이다. 논문 식으로 읽은 유지율은 0.1이지만 원본 C가 난수와 견주는 값은 0.11이다.</p></div>
{code("filter")}

<ExplainedFormula question="원본의 0.11은 어느 연산에서 나올까?" idea={<p>실제 코드의 횟수와 전체 횟수를 상대빈도 f로 정리하면 제곱근 항에 t/f가 하나 더 붙는다. 값이 1을 넘으면 0 이상 1 미만의 난수가 이 비교값을 넘을 수 없어 모두 남는다.</p>} formula={String.raw`R=\left(\sqrt{f/t}+1\right)t/f=\sqrt{t/f}+t/f`} annotatedFormula={String.raw`\begin{aligned}R&=\underbrace{\left(\sqrt{f/t}+1\right)t/f}_{\text{원본의 유지 비교값}}\\&=\sqrt{t/f}+t/f\\f=0.8,\ t=0.008&:\quad R=0.1+0.01=0.11\\f=0.05,\ t=0.008&:\quad R=0.4+0.16=0.56\\U&=\underbrace{(\texttt{next\_random}\mathbin{\&}65535)/65536}_{\text{16비트 값에서 만든 비교 난수}}\\\text{버림 조건}&:\ R<U\end{aligned}`} operations={[{expression:String.raw`\left(\sqrt{f/t}+1\right)t/f`,annotation:["원본 횟수 식을 상대빈도로 정리해","제곱근 항과 비율 항을 함께 남김"]},{expression:String.raw`(\texttt{next\_random}\mathbin{\&}65535)/65536`,annotation:["하위 16비트를 사용해","정해진 격자 위 비교값 생성"]}]} terms={[{symbol:"R",name:"코드의 비교값",description:"1을 넘을 수 있으므로 값 자체를 무조건 확률이라고 부르지 않는다."},{symbol:"U",name:"유한 격자의 난수 값",description:"0부터 65535/65536까지의 값이 나올 수 있다."},{symbol:"f,t",name:"빈도와 기준",description:"같은 전체 횟수와 실제 설정으로 계산한다."}]} assumptions={["sample>0인 분기이며 비교는 코드의 float 연산을 따른다.","연속 균등 난수 모형에서는 유지확률이 min(1,R)이지만 실제 격자, 난수 상태, 부동소수점 비교는 따로 적는다."]} interpretation="유효한 확률로 제한한 논문 해석과 원본 C의 비교 분기는 다른 규칙이다. t/f가 같아도 유지 결과는 달라질 수 있다."/>
<FivePositionViz/>
<div className={prose}><p>시작 상태 0에서 다섯 위치에 쓴 비교값은 아래와 같다. 원본 408–414행의 제거와 문장 배열 추가 블록을 그대로 실행하니 번호 1과 2만 남았다. 마지막 dog는 흔한 saw가 아닌데도 이번 난수가 0.56보다 커서 빠졌다. 남을 가능성이 더 크다고 이번 출현이 반드시 남는 것은 아니다.</p></div>
<div className="my-5 overflow-x-auto"><table className="w-full text-sm"><thead><tr>{["위치·단어","비교값 R","하위비트/65536","결과"].map(x=><th key={x} className="p-2 text-left">{x}</th>)}</tr></thead><tbody>{[["0 red","0.56","11/65536","남김"],["1 saw","0.11","59066/65536","버림"],["2 cat","0.56","22845/65536","남김"],["3 saw","0.11","52484/65536","버림"],["4 dog","0.56","58047/65536","버림"]].map(r=><tr key={r[0]}>{r.map((x,i)=><td key={i} className="border-t p-2 whitespace-nowrap">{x}</td>)}</tr>)}</tbody></table></div>
<div className={prose}><p>이 다섯 위치 관찰은 원본의 파일 읽기 전체를 다시 돌린 것이 아니라, 고정한 번호열에 원본 제거 블록을 적용한 범위다. 실제 전체 학습에서는 문장 경계, 단어 제거, 이웃 범위 선택, 음수 추첨이 같은 난수 상태를 차례로 쓴다. 그래서 seed만 같고 분기나 실행 순서가 다르면 같은 표본 열이 나온다고 보장할 수 없다.</p></div>
</section>
<section id="limits" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">18. 같은 실행인지와 좋은 표현인지는 따로 확인한다</h2><ShortExplainer spec={LIMITS}/>
<div className={prose}><p>재현하려면 자료와 단어 분리 방식부터 고정한다. 단어 목록 순서, 두 표의 초기값, 빈도표와 전체 횟수, 입력과 대상의 방향, 이웃 범위와 문장 경계를 함께 적는다. 여기에 추첨 지수와 k, 정답 제외와 중복 정책, 제거 기준과 실제 식, 난수 상태를 쓰는 순서와 스레드 수까지 이어야 같은 실행을 설명할 수 있다.</p><p>단어 제거를 바꾼 실험이라면 단어별 남긴 비율과 거리별 관찰 쌍의 수부터 비교한다. 고친 표를 평가할 때는 같은 계산 예산이나 실제 시간, 들어간 갱신 수를 적고 고른 후속 과제의 성능을 잰다. 바꾼 설정을 유지할 기준과 되돌릴 기준도 비교 전에 정해야 결과를 보고 유리한 조건만 고르지 않는다.</p><p>이 글의 작은 실행은 원본 분기의 뜻과 수치 차이를 확인할 뿐, 좋은 단어 표현을 학습했다거나 특정 하드웨어에서 더 빠르다는 실험이 아니다. q와 k를 바꾸면 학습 목적도 달라지고, 원본의 유한 추첨표·라벨 제외·근사표는 이상식에 조건을 더한다. 원문이 공개돼 있다는 이유만으로 그 실행과 논문 식을 같은 것으로 뭉뚱그리지 않는다.</p></div>

</section>
<section id="review" data-teach-level="8" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">19. 다음 결과를 예측해 보자</h2><ShortExplainer spec={REVIEW}/>
<div className={prose}><p>정답 cat을 추첨에서도 한 번 넣고 두 기록을 같은 무게로 세면 점수 1은 오를까, 내릴까? 합친 미분과 그 이유를 예측해 보자. (답: 11절)</p><p>원본의 추첨 횟수를 6으로 설정했는데 여섯 번째 후보가 정답 cat과 같았다. 채택한 음수 수와, 양수까지 넣은 내적 수는 각각 얼마일까? (답: 16절)</p><p>같은 다섯 위치에 원본 제거 규칙을 적용했더니 red cat만 남았다. cat의 반경 1 이웃과 제거 전후의 관찰 질문은 어떻게 달라질까? (답: 12·17절)</p></div>
</section>
<CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{}}/></div>; }
