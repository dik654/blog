import FactorStructureViz from "@/components/articles/factor-structure-viz";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import DirectionRowsViz from "./viz/DirectionRowsViz";
import FlatOffsetViz from "./viz/FlatOffsetViz";
import IdSwapViz from "./viz/IdSwapViz";
import OneHotRowViz from "./viz/OneHotRowViz";
import RadiusReachViz from "./viz/RadiusReachViz";
import RadiusTraceViz from "./viz/RadiusTraceViz";
import WordPairCaseViz from "./viz/WordPairCaseViz";
import { W2V_OVERVIEW_SHORT } from "./viz/overview.shorts";
import { W2V_BLACKBOX_SHORT } from "./viz/blackbox.shorts";
import { W2V_CASE_SHORT } from "./viz/case.shorts";
import { W2V_WHY_SHORT } from "./viz/why.shorts";
import { W2V_NAMES_SHORT } from "./viz/names.shorts";
import { W2V_PAIRTRACE_SHORT } from "./viz/pairtrace.shorts";
import { W2V_PAPER_SHORT } from "./viz/paper.shorts";
import { W2V_TORCH_SHORT } from "./viz/torch.shorts";
import { W2V_READER_SHORT } from "./viz/reader.shorts";
import { W2V_REPLAY_SHORT } from "./viz/replay.shorts";
import { W2V_LIMITS_SHORT } from "./viz/limits.shorts";
const prose="prose prose-neutral max-w-none dark:prose-invert";
const rows=[["0","</s>","[0, 0, 0]","[0, 0, 0]"],["1","red","[1, 0, 0]","[1, 0, 1]"],["2","cat","[1, 2, 0]","[2, 0, 1]"],["3","saw","[0, 1, 1]","[0, 1, 2]"],["4","dog","[0, 0, 1]","[1, 1, 0]"]];
const reviewRows=[["1","cat에서 반경 1로 만든 쌍 2건","중복을 지운 건수","9절"],["2","W[3]·U[2]","저자 C 구현의 가운데 쌍 점수","14절"],["3","cat의 새 번호 3","읽는 행과 함께 복구할 것","17절"]];
export default function Word2VecArticle(){const sidebar=useCodeSidebar();const code=(key:string)=><CodeViewButton onClick={()=>sidebar.open(key,codeRefs[key])}/>;return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">1. 단어 하나를 어떻게 계산할 수 있는 수로 바꿀까?</h2><ShortExplainer spec={W2V_OVERVIEW_SHORT}/><div className={prose}>
<p>검색 프로그램이 cat이라는 글자를 받았다고 해 보자. 글자 자체를 더하거나 빼서는 dog와 어떤 관계인지 알 수 없다. 그래서 각 단어에 몇 개의 수를 맡기고, 실제 문장에서 가까이 등장한 단어를 맞히는 동안 그 수를 고쳐 나간다. 자주 비슷한 이웃을 만난 단어들이 비슷한 계산에 쓰이도록 만드는 출발점이다.</p>
<p>수를 고치는 규칙에 앞서, 어떤 단어의 수를 꺼내 무엇과 짝지을지부터 정해야 한다. 이 앞단을 바꾸면 같은 문장을 읽어도 학습 문제가 달라지기 때문이다. 다섯 단어짜리 문장에 번호를 붙이고 수를 꺼낸 뒤, 원래 프로그램이 실제로 고른 쌍까지 확인한다.</p>
<p>
            먼저 짚을 것은 번호가 단어의 뜻이 아니라는 점이다. 책의 쪽수만 보고는 내용을 알 수 없듯, 단어 번호가 2라고 해서 뜻까지 2인 것은 아니다. 번호는 수가 저장된 자리를 찾는 데 쓰이고, 그 자리에
            들어 있는 값은 학습하며 바뀐다. 둘을 먼저 구별해 두는 것이 이후 계산을 단순하게 만드는 첫걸음이다.
          </p></div><p className="font-semibold">본문을 읽기 전에 세 가지를 예측해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>반경 1에서 가운데 cat은 왼쪽과 오른쪽의 saw를 서로 다른 두 관찰로 만들까?</li><li>입력 cat [1,2,0]과 대상 saw [0,1,2]의 내적은 2일까?</li><li>두 saw가 같은 ID 3의 행을 읽어도 문장 위치와 학습 사례까지 하나로 합쳐질까?</li></ol><p>답은 <strong>예, 예, 아니요</strong>이다. 문장 위치가 관찰을 만들고, 단어 ID는 두 역할 표에서 읽을 행을 고른다.</p><ContentBoundary article="word2vec"/></section>
<section id="black-box" data-teach-level="B" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">2. 문장을 넣으면 단어 두 개와 수 두 줄이 나온다</h2><ShortExplainer spec={W2V_BLACKBOX_SHORT}/><div className={prose}>
<p>전체 흐름은 세 번의 선택이다. 먼저 문장을 단어들로 나누고 각 단어가 가진 번호를 찾는다. 다음으로 지금 보고 있는 위치에서 가까운 이웃을 고른다. 마지막으로 한 단어는 입력 역할의 표에서, 다른 단어는 맞혀야 할 대상 역할의 표에서 수를 읽는다.</p>
<p>그 뒤에는 같은 자리의 수끼리 곱해 더하는 계산이 이어진다. 이 값으로 두 단어의 조합을 평가하고 학습 규칙에 따라 표를 고친다. 여기서는 수를 어디서 가져오는지 분명히 하려고 표를 고정해 두는데, 뒤의 학습 글에서 무엇을 바꾸는지 이해하려면 지금은 꺼내는 값의 출처부터 놓치지 말아야 하기 때문이다.</p>
<p>문장 하나가 점수 하나로 곧장 바뀌지는 않는다. 가까운 이웃이 두 곳이면 선택도 두 번 생기고, 이웃을 더 멀리까지 보면 선택 횟수가 늘며, 중간 단어를 제거하면 가까움 자체가 달라진다. 그래서 출력으로 나온 쌍만 볼 것이 아니라 그 쌍을 만든 선택 과정도 함께 본다.</p></div></section>
<section id="case" data-teach-level="0" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">3. 같은 saw가 두 번 나오는 다섯 단어</h2><ShortExplainer spec={W2V_CASE_SHORT}/><div className={prose}>
<p>(가정) 문장은 <code>red saw cat saw dog</code>이고 끝에 줄바꿈이 하나 있다. 단어를 왼쪽부터 세면 위치는 0, 1, 2, 3, 4이며 가운데 위치 2에 cat이 있다. 문법을 평가하려는 예가 아니라, 같은 글자가 두 위치에 있을 때를 관찰하려고 만든 입력이다.</p>
<p>단어 번호는 위치와 따로 정한다. red는 1, cat은 2, saw는 3, dog는 4이고, 번호 0의 <code>&lt;/s&gt;</code>는 문장의 끝을 표시한다. 문장 안의 번호열은 [1, 3, 2, 3, 4]이며, saw가 두 곳에 있어도 번호는 둘 다 3이다.</p>
<p>아래 두 표도 모두 가정한 값이다. 줄마다 수가 세 개씩 있고, 왼쪽 표는 입력 역할, 오른쪽 표는 맞혀야 할 대상 역할에 쓴다. 같은 cat의 번호 2로 왼쪽을 읽으면 [1, 2, 0], 오른쪽을 읽으면 [2, 0, 1]이다. 같은 번호라도 어느 표를 읽느냐에 따라 값이 다르다.</p></div>
<div className="my-6 overflow-x-auto"><table className="w-full text-sm"><caption className="mb-3 text-left">가정한 두 표: 숫자 행은 0부터 센다</caption><thead><tr>{["번호","단어","입력 역할","예측 대상 역할"].map(x=><th className="p-2 text-left" key={x}>{x}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r[0]}>{r.map((x,i)=><td className="border-t border-border p-2 whitespace-nowrap" key={i}>{x}</td>)}</tr>)}</tbody></table></div><div className={prose}>
<p>cat을 입력으로 두고 바로 오른쪽 saw를 맞힌다고 해 보자. 왼쪽 표에서 cat의 [1, 2, 0]을, 오른쪽 표에서 saw의 [0, 1, 2]를 읽는다. 같은 자리끼리 곱해 더하면 1×0 + 2×1 + 0×2 = 2이다. 이 2는 두 줄을 조합한 점수일 뿐, 두 단어가 동의어라는 판정이나 확률이 아니다.</p>
<p>이번에는 cat의 바로 왼쪽을 본다. 거기도 saw이므로 같은 두 줄을 읽어 점수 2를 얻는다. 계산할 값은 같아도 문장에서 관찰한 위치가 다르기 때문에 두 번의 학습 사례로 센다. 현재 위치와 단어 번호를 따로 적어 두는 이유가 여기서 드러난다.</p></div></section>
<section id="picture" data-teach-level="1" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">4. 보는 범위를 넓히면 선택이 두 개에서 네 개로 는다</h2><WordPairCaseViz/><div className={prose}>
<p>가운데 cat에서 양쪽 한 칸만 보면 위치 1과 3의 saw를 고른다. 양쪽 두 칸까지 보면 위치 0의 red와 위치 4의 dog도 들어오고, cat 자신의 위치 2는 건너뛴다. 위 그림에서는 이 선택과, 그중 한 쌍이 두 표를 읽는 과정을 나누어 볼 수 있다.</p>
<p>범위를 넓혀도 cat의 번호나 표의 크기는 바뀌지 않는다. 달라지는 것은 이번에 함께 계산할 이웃과 그 횟수뿐이다. 두 번째 장면에서 네 위치를 고른 뒤 세 번째 장면에서 saw 한 위치만 따라가 보면, 많은 사례도 같은 작은 선택의 반복임을 알 수 있다.</p></div></section>
<section id="why" data-teach-level="2" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">5. 번호표, 두 역할, 가까운 범위가 각각 필요한 이유</h2><ShortExplainer spec={W2V_WHY_SHORT}/><div className={prose}>
<p>단어마다 저장 위치를 고정하면 문장에서 같은 단어를 다시 만났을 때 같은 줄을 읽을 수 있다. saw의 두 위치마다 새 수를 따로 만들지 않고 번호 3의 줄을 함께 쓰므로, 여러 문장의 경험이 같은 줄에 모일 수 있다.</p>
<p>표를 둘로 두면 입력으로 쓰인 단어와 맞혀야 할 후보에 서로 다른 수를 맡길 수 있다. 이것이 수학적으로 언제나 필수인 것은 아니다. 두 역할의 값을 억지로 같게 묶지 않는 것이 여기서 다루는 모델의 설계일 뿐이다. 다만 어떤 표를 읽었는지 지워 버리면 앞서 계산한 점수의 뜻도 흐려진다.</p>
<p>가까운 범위는 계산 횟수와 관찰 대상을 함께 정한다. 바로 옆 saw는 자주 포함하고 멀리 있는 red와 dog는 일부만 포함할 수 있다. 가까운 단어가 반드시 동의어여서가 아니라, 문장에서 같이 쓰이는 관계를 학습의 단서로 삼겠다는 선택이며, 범위를 바꾸면 배우는 관계도 달라질 수 있다.</p>
<p>이제 문장의 위치가 이웃을 고르고 단어 번호가 수의 줄을 고른다는 구분이 잡혔다. 다음 절에서는 이미 본 물건과 동작에 이름을 붙인 뒤, 같은 다섯 단어를 식과 원문 코드로 옮긴다.</p></div></section>
<section id="names" data-teach-level="3" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">6. 이미 본 역할에 이름 붙이기</h2><ShortExplainer spec={W2V_NAMES_SHORT}/><TermBreakdown title="문장, 번호, 수, 이웃의 대응" items={[
{term:"Vocabulary · 어휘 목록",description:"단어 종류와 정수 ID를 짝지은 대응표다. saw의 두 출현은 모두 ID 3을 쓴다.",boundary:"문장의 위치와 ID는 다른 값이다."},
{term:"Embedding lookup · 임베딩 조회",description:"ID가 가리키는 행을 읽어 여러 수로 이루어진 벡터를 꺼내는 동작이다. cat의 입력 벡터는 [1,2,0]이다."},
{term:"Input/output table · 입력·출력 표",description:"입력 역할의 행과 예측 대상 역할의 행을 따로 보관하는 별도 매개변수다. 이 글은 W와 U라고 쓴다."},
{term:"Context window · 문맥 범위",description:"현재 위치에서 이웃을 찾는 범위다. 반경 1이면 좌우로 한 칸씩 본다."},
{term:"Dynamic window · 매번 바꾸는 반경",description:"최대 반경 안에서 이번에 쓸 반경을 뽑는 방법이다. 가까운 위치가 더 자주 선택될 수 있다."},
{term:"Word–context pair · 단어와 이웃의 쌍",description:"두 위치에서 읽은 단어를 입력과 예측 대상에 배정한 학습 사례다. 위치, 방향, 중복 여부를 함께 확인한다."},
]}/><div className={prose}><p>가운데 단어로 이웃을 예측하는 설명을 Skip-gram이라고 부른다. 뒤에서 원문 C를 볼 때는 구현이 두 역할을 반대 방향으로 배정하는 경우도 확인한다. 그러니 중심 위치라는 말과 입력 표를 읽는 단어라는 말을 무조건 같은 뜻으로 쓰지는 않는다.</p></div></section>
<section id="lookup" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">7. ID 2는 곱셈으로도 같은 행을 고른다</h2><OneHotRowViz/><div className={prose}><p>앞의 번호 선택을 행렬 계산으로 쓰면, 길이 5의 수열에서 번호 2인 자리만 1로 둔다. [0, 0, 1, 0, 0]을 표의 각 행에 곱해 더하면 나머지 행은 모두 사라지고 cat의 행만 남는다. 이를 one-hot 표현이라고 한다. 실제 조회에서는 0인 항의 곱셈을 전부 할 필요가 없다.</p></div>
<ExplainedFormula question="한 자리만 1인 벡터가 왜 W의 한 행을 고를까?" idea={<p>각 행에 붙는 계수가 0 또는 1이다. 선택한 행의 계수만 1이므로 합에도 그 행만 남는다.</p>} formula={String.raw`v_i=e_i^\top W=W[i,:]`} annotatedFormula={String.raw`\begin{aligned}v_i&=\underbrace{e_i^\top W}_{\text{행별 계수를 곱해 더하기}}=W[i,:]\\e_2^\top&=(0,0,1,0,0)\\v_2&=0W[0]+0W[1]+1W[2]\\&\quad+0W[3]+0W[4]=(1,2,0)\end{aligned}`} mobileFormula={String.raw`\begin{gathered}v_i=\underbrace{e_i^\top W}_{\text{행별 계수를 곱해 더하기}}\\[9pt]=W[i,:]\\[9pt]e_2^\top=(0,0,1,0,0)\\[9pt]v_2=0W[0]+0W[1]\\[2pt]{}+1W[2]+0W[3]\\[2pt]{}+0W[4]=(1,2,0)\end{gathered}`} operations={[{expression:String.raw`e_i^\top W`,annotation:["ID i의 자리만 1로 두고","그 행만 합에 남김"]}]} terms={[{symbol:"i",name:"단어 ID",description:"0부터 V−1까지의 행 번호다."},{symbol:"W",name:"입력 표",description:"V개 단어에 각각 d개의 수를 둔 V×d 행렬이다."},{symbol:"e_i",name:"한 자리만 1인 벡터",description:"길이 V이며 ID i의 계수만 1이다."}]} assumptions={["이 조회에서는 표를 미리 고정하고, 행을 읽는 동안 바꾸지 않는다.","가정한 V=5, d=3이며 ID는 표의 범위 안에 있다."]} interpretation="ID 2는 세 수 [1,2,0]을 읽는다. 2라는 번호가 수의 크기나 의미의 거리를 정하지는 않는다."/>
<div className={prose}><p>cat의 번호를 2에서 4로 바꾸더라도 대응하는 행을 함께 4번으로 옮기면 같은 값을 읽는다. ID 차이 1이 의미의 가까움 1을 뜻하지 않는 이유다. 의미를 비교할 값은 학습된 행에 있고, 번호의 순서는 임의로 정해도 된다.</p></div></section>
<section id="dual-tables" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">8. 같은 ID라도 두 표는 역할이 다르다</h2><DirectionRowsViz/><div className={prose}><p>cat을 입력으로, saw를 예측 대상으로 두면 W[2]와 U[3]을 읽는다. W[2]와 U[2]를 둘 다 읽는 것이 아니다. 같은 단어가 반대 역할로 나올 때에야 비로소 다른 표의 같은 ID 행을 읽는다.</p></div>
<FactorStructureViz
  eyebrow="단어 표 두 장"
  title="단어 5개마다 숫자 3개인 표를 입력용과 출력용으로 한 장씩 둔다"
  description="각 표는 5행×3열이다. 같은 단어 목록을 쓰지만 두 표의 값과 학습 역할은 서로 다르다."
  factors={[
    {label:"서로 다른 표",value:"2장",detail:"입력 표와 출력 표",marks:2,accent:true},
    {label:"표마다 단어",value:"V=5",detail:"행 다섯 개",marks:5},
    {label:"단어마다 숫자",value:"d=3",detail:"열 세 개",marks:3},
    {label:"숫자 하나",value:"4B",detail:"FP32 한 값",marks:4},
  ]}
  equation="2 tables × 5 words × 3 values × 4B"
  result="120B"
  note="V=10,000과 d=300이면 표 자체는 24MB다. optimizer state와 다른 dtype은 별도 장부다."
/>

<ExplainedFormula question="두 역할을 바꾸면 점수도 같을까?" idea={<p>표가 서로 다르므로 입력 ID와 출력 ID를 바꾸면 다른 두 행을 조합하게 된다. 각 성분을 곱해 더하며 확인해 보자.</p>} formula={String.raw`s(i,o)=W[i,:]\cdot U[o,:]`} annotatedFormula={String.raw`\begin{aligned}s(i,o)&=\underbrace{\sum_{k=1}^{d}W_{ik}U_{ok}}_{\text{같은 성분을 곱해 더하기}}\\s(2,3)&=(1,2,0)\cdot(0,1,2)=2\\s(3,2)&=(0,1,1)\cdot(2,0,1)=1\end{aligned}`} mobileFormula={String.raw`\begin{gathered}s(i,o)=\underbrace{\sum_{k=1}^{d}W_{ik}U_{ok}}_{\text{같은 성분을 곱해 더하기}}\\[10pt]s(2,3)\\[2pt]=(1,2,0)\cdot(0,1,2)=2\\[10pt]s(3,2)\\[2pt]=(0,1,1)\cdot(2,0,1)=1\end{gathered}`} operations={[{expression:String.raw`W_{ik}U_{ok}`,annotation:["입력 i와 예측 대상 o의","같은 성분끼리 곱함"]},{expression:String.raw`\sum_{k=1}^{d}`,annotation:["d개 성분의 곱을 더해","쌍의 점수 하나를 만듦"]}]} terms={[{symbol:"i,o",name:"입력·출력 ID",description:"두 표에서 각각 읽을 행의 번호다."},{symbol:"d",name:"행의 길이",description:"가정한 표에서는 3이다."},{symbol:"s(i,o)",name:"쌍의 점수",description:"두 행의 내적이며 아직 확률로 바꾼 값이 아니다."}]} assumptions={["단어별 입력·출력 표의 값을 공유하지 않는 모형이다.","이 수들은 학습 결과가 아니라 설명용 가정이다."]} interpretation="cat→saw는 2, saw→cat은 1이다. 중심 위치가 같아도 입력과 예측 방향을 기록해야 계산을 재현할 수 있다."/>
<div className={prose}><p>두 표가 별도 매개변수라고 해서 모든 순간의 값이나 기울기가 반드시 다르다는 뜻은 아니다. 초기값이나 특정 사례에서 우연히 같을 수 있다. 별도의 표이므로 각 역할의 학습 계산이 따로 값을 바꿀 수 있다는 뜻일 뿐이다. 모양이 같다고 하나의 표로 합쳐도 된다고 결론짓지는 말아야 한다.</p>
<p>단어별 표 두 개를 쓰는 조건에서 필요한 수는 2Vd개다. 지금은 2×5×3 = 30개이고 수마다 4바이트면 120바이트다. V=10,000, d=300이면 표마다 300만 개, 합쳐 600만 개이고, FP32의 수당 4바이트를 적용한 표 자체의 크기는 24,000,000바이트, 곧 24 MB다. 다른 자료형이나 학습 중 추가로 드는 저장 공간은 따로 계산한다.</p>
<p>이 셈이 모든 Word2Vec 출력 구조에 그대로 맞지는 않는다. 단어마다 출력 행을 두는 방식과 달리 계층형 softmax는 단어를 고르는 나무의 내부 노드에 출력 벡터를 둔다. 이 차이는 <a href="/cs/ai/word2vec-prediction-objectives">예측 목적과 출력 구조</a>에서 이어 다룬다. 학습이 끝난 뒤에도 입력 표, 출력 표, 둘의 합이나 평균 가운데 무엇을 내보냈는지 밝혀야 한다.</p></div></section>
<section id="pair-trace" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">9. 위치를 먼저 고르고 번호를 읽는다</h2><ShortExplainer spec={W2V_PAIRTRACE_SHORT}/><div className={prose}><p>
            같은 문장의 가운데 위치 2에서 반경 1을 택하면 위치 1과 3을 고른다. 번호로 바꾼 두 쌍은 cat→saw, cat→saw이고, 중복을 없애 하나로 줄이면 실제
            관찰 횟수까지 바뀐다. 반경 2에서는 red와 dog가 더해져 네 쌍이 된다.
          </p></div>
<AlgorithmBlock title="가운데 위치에서 이웃 쌍을 만드는 설명용 절차" input={["번호열 ids=[1,3,2,3,4], 중심 위치 t=2, 실제 반경 r=1","이 절은 중심 단어를 입력으로 두는 방향"]} steps={[{code:"j를 max(0,t−r)부터 min(4,t+r)까지 순회",note:"문장 안의 위치만 남긴다."},{code:"j=t이면 건너뛰기",note:"동일 위치를 자기 이웃으로 삼지 않는다."},{code:"(입력=ids[t], 출력=ids[j], 위치=t,j)를 한 건 기록",note:"같은 ID라도 위치가 다르면 별도의 건으로 남긴다."}]} output="(2,3; 위치 2,1), (2,3; 위치 2,3)"/>
<div className={prose}><p>같은 위치를 건너뛰는 것과 같은 단어를 금지하는 것은 다르다. 위치 1의 saw에서 두 칸을 보면 위치 3의 saw를 만나며, 서로 다른 위치이므로 saw→saw 쌍이 생길 수 있다. 이 절차는 단어의 뜻이나 품사를 해석해 이웃을 고르는 규칙이 아니다.</p></div></section>
<section id="window" data-teach-level="4" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">10. 가까운 이웃이 더 자주 뽑히는 이유</h2><RadiusReachViz/><div className={prose}><p>최대 반경 2에서 이번 반경을 1 또는 2로 같은 확률로 뽑는 모형을 생각해 보자. 가운데 cat 바로 옆의 saw는 어느 반경에서도 들어오고, 두 칸 떨어진 red와 dog는 반경 2에서만 들어오므로 각각 절반의 확률로 포함된다. 확률을 계산하는 대상은 실제로 존재하는 이웃 위치다.</p></div>
<ExplainedFormula question="최대 반경 c에서 거리 δ인 이웃이 포함될 확률은 얼마일까?" idea={<p>가능한 반경 c개 가운데 이웃에 닿는 것은 δ부터 c까지다. 이 개수를 전체 경우의 수로 나눈다.</p>} formula={String.raw`r\sim\mathrm{Unif}\{1,\ldots,c\},\quad P(r\ge\delta)=\frac{c-\delta+1}{c}`} annotatedFormula={String.raw`\begin{aligned}P(r\ge\delta)&=\frac{\overbrace{c-\delta+1}^{\text{이웃에 닿는 반경 수}}}{\underbrace{c}_{\text{균일한 전체 반경 수}}}\\c=2:\quad P(r\ge1)&=1,\quad P(r\ge2)=\tfrac12\\c=5:\quad P(r\ge3)&=\tfrac{5-3+1}{5}=\tfrac35\end{aligned}`} mobileFormula={String.raw`\begin{gathered}P(r\ge\delta)=\frac{\overbrace{c-\delta+1}^{\text{이웃에 닿는 반경 수}}}{\underbrace{c}_{\text{가능한 반경 수}}}\\[12pt]c=2:\quad P(r\ge 1)=1\\P(r\ge 2)=\tfrac12\\[4pt]c=5:\\[3pt]P(r\ge3)=\tfrac{5-3+1}{5}=\tfrac35\end{gathered}`} operations={[{expression:String.raw`r\ge\delta`,annotation:["뽑은 반경이 이웃까지 닿는지","포함 조건을 비교"]},{expression:String.raw`(c-\delta+1)/c`,annotation:["포함하는 반경 수를","전체 반경 수로 나눔"]}]} terms={[{symbol:"c",name:"최대 반경",description:"양의 정수다."},{symbol:"r",name:"실제 반경",description:"1부터 c까지 균일하게 뽑는다고 가정한다."},{symbol:String.raw`\delta`,name:"위치 사이의 거리",description:"이번 번호열에서 실제 이웃까지의 거리이며 1≤δ≤c이다."}]} assumptions={["균일 반경 모형의 확률이다. 모든 구현의 유한 난수열이 독립 균일이라는 주장은 아니다.","문장 경계 밖의 가상 이웃에는 적용하지 않는다."]} interpretation="c=5이면 거리 1·3·5의 포함 확률은 각각 1·3/5·1/5이다. 가까움을 더 자주 관찰하는 규칙일 뿐 문법적 관계를 보장하지는 않는다."/>
<div className={prose}><p>c=4라면 거리별 기대 비율은 1, 3/4, 1/2, 1/4이다. 검증 실험에서는 초기 난수 상태를 기록하고 반경을 많이 뽑아 히스토그램을 만든다. 각 거리의 포함 횟수를 뽑은 횟수로 나누되, 실제 문장으로 검증할 때는 그 거리에 이웃이 존재하는 위치만 비교해야 한다. 문장 끝에서 이웃이 없던 경우까지 섞으면 반경 선택과 경계 효과가 뒤엉킨다.</p></div></section>
<section id="paper-word2vec-original" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">11. 원 논문의 그림과 식에 같은 cat을 넣어 보면</h2><ShortExplainer spec={W2V_PAPER_SHORT}/><div className={prose}><p>첫 Word2Vec 논문의 §3.2와 5쪽 그림 1은 현재 단어를 입력에 놓고 주변 단어를 출력에 놓는다. 원문의 짧은 표현은 <q>R words from history</q>이고, 이어 미래 방향에서도 R개를 쓴다고 설명한다. 우리 cat에 R=1을 넣으면 좌우 saw 두 위치, R=2를 넣으면 red와 dog까지 네 위치다. 문장 끝에서는 가능한 이웃만 남으므로 언제나 2R개라는 뜻은 아니다.</p>
<p>후속 논문 §2의 식 (2)는 두 역할의 벡터를 실제로 분리해서 쓴다. 식 안의 점수 <code>(v′wO)ᵀ vwI</code>에 입력 단어 wI=cat, 출력 단어 wO=saw를 대입하면 (0,1,2)·(1,2,0)=2이다. 원문은 이 점수를 지수 함수와 전체 후보의 합으로 바꿔 확률을 만든다. 여기서는 같은 2가 어느 두 행에서 나온 값인지까지 확인하고, 확률 계산은 다음 예측 목적 글로 넘긴다.</p></div>
<CitationBlock source="Mikolov 외, Efficient Estimation… v3, §3.2, 4–5쪽과 그림 1" citeKey={1} href="https://arxiv.org/pdf/1301.3781v3"><p>반경 R을 뽑아 가까운 위치를 더 자주 쓰는 설계와 중심→이웃 방향을 확인한다. 특정 반경이나 analogy 실험 결과를 모든 언어의 최적 선택으로 넓혀 읽지 않는다.</p></CitationBlock>
<CitationBlock source="Mikolov 외, Distributed Representations… v1, §2 식 (2), 3쪽" citeKey={2} href="https://arxiv.org/pdf/1310.4546v1"><p>입력 벡터와 출력 벡터를 구분한 원문 점수다. 같은 쪽 §2.1은 계층형 출력의 벡터가 단어별 출력 행이 아니라 내부 노드에 속한다고 명시한다.</p></CitationBlock></section>
<section id="pytorch-lookup" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">12. 실제 PyTorch는 0을 곱하지 않고 행을 고른다</h2><ShortExplainer spec={W2V_TORCH_SHORT}/><div className={prose}><p>PyTorch v2.13.0의 원문을 고정해 읽는다. <code>Embedding.forward</code>는 입력 ID와 표를 <code>F.embedding</code>에 넘기고, 추가 정규화가 없는 기본 조건에서는 이것이 <code>torch.embedding</code>으로 이어진다. 아래 세 파일은 생략하거나 다시 쓴 예제가 아니라 그 버전의 전체 원문이다.</p></div>{code("module")}{code("functional")}{code("onehot-as-gather")}<div className={prose}><p>원본 <code>Embedding.cpp</code>의 <code>embedding_symint</code>는 ID가 1차원일 때 <code>weight.index_select(0, indices)</code>를 반환한다. indices=[2,3,3]을 넣는다고 읽으면 0번 축의 세 행 W[2], W[3], W[3]을 이 순서로 골라 [1,2,0], [0,1,1], [0,1,1]을 얻는다. 같은 ID를 두 번 요청하면 출력에도 두 번 나타난다. 여기서는 원문에 값을 대입해 추적했을 뿐, PyTorch 전체 빌드를 실행한 결과라고 주장하지 않는다.</p>
<p>행을 골라 읽는다고 기울기가 항상 희소 형식으로 저장되는 것은 아니다. 기본값 <code>sparse=False</code>에서는 역방향 계산이 밀집 기울기 경로를 택하고, <code>sparse=True</code>는 따로 골라야 한다. 또 <code>max_norm</code>을 지정하면 조회 전에 표의 행을 제자리에서 줄일 수 있으므로, 7절의 고정 표와 같은 결과를 비교하려면 <code>max_norm=None</code> 조건을 지켜야 한다.</p></div></section>
<section id="source-sentence" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">13. 저자 C 코드는 실제 문장을 어떻게 읽을까</h2><ShortExplainer spec={W2V_READER_SHORT}/><div className={prose}><p>저자 공개 저장소의 commit <code>20c129af</code>를 고정했다. <code>ReadWord</code>는 공백과 탭, 줄바꿈을 경계로 읽는다. 가정한 문장 파일을 이 실제 함수에 넣으니 red, saw, cat, saw, dog, <code>&lt;/s&gt;</code> 순서로 나왔다. 이 단순한 규칙이 한국어 형태소나 모든 문장 부호를 자동으로 처리한다는 뜻은 아니다.</p></div>{code("reader")}<div className={prose}><p>관찰 실험에서는 앞의 번호표를 직접 넣고 빈도에 따른 단어 제거를 껐다. <code>TrainModelThread</code>의 문장 배열에는 [1,3,2,3,4]가 들어가고, 단어 번호 0인 문장 끝을 만나면 배열 채우기를 멈춘다. 원본의 <code>min_count=5</code> 같은 기본값으로 이 작은 문장을 그대로 학습하면 단어가 제거될 수 있어서, 실험 조건과 기본 실행을 구별했다.</p>
<p>일반 실행에서는 드문 단어가 목록에서 빠지거나 자주 나오는 단어의 일부 출현이 제거될 수 있다. 원문은 남은 단어를 배열에 붙여 넣은 뒤 그 배열에서 거리를 센다. 가정한 문장에서 가운데 cat만 제거되면 [red,saw,saw,dog]가 되어 두 saw의 거리가 2에서 1로 줄어든다. 제거 전 문장의 거리를 그대로 쓰는 구현과는 다른 쌍을 만들 수 있다.</p></div>{code("sentence")}</section>
<section id="source-pair" data-teach-level="5" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">14. C 구현에서는 saw가 입력이고 cat이 대상이다</h2><FlatOffsetViz/><div className={prose}><p>원본의 Skip-gram 분기를 보면 <code>word</code>는 현재 위치의 cat이고 <code>last_word</code>는 이웃 saw이다. 그런데 입력 행의 시작은 <code>l1 = last_word * layer1_size</code>로 정한다. 곧 이웃의 W[3]을 읽는다. 양의 예측 대상은 <code>target = word</code>로 정하므로 cat의 U[2]이다. 논문 그림의 중심→이웃 방향과는 반대다. 이 경로의 <code>syn0</code>는 본문의 W에, <code>syn1neg</code>는 U에 대응시킨다.</p></div>{code("skip-pair")}{code("positive-score")}<div className={prose}><p>가정한 길이 3을 대입하면 입력 행의 시작은 3×3=9, 출력 행의 시작은 2×3=6이다. 점수 반복문은 W[3]=[0,1,1]과 U[2]=[2,0,1]을 곱해 더하므로 1이 된다. 논문 방향의 점수 2를 이 소스의 현재 쌍 점수라고 적으면 잘못된 추적이다. 이 계산은 원문 점수식에 표를 대입한 것이며, 다음 관찰 실행에서 학습을 켰다는 뜻은 아니다.</p>
<p>실제 관찰 실행은 원문의 쌍 선택 지점에 출력문 한 줄만 더하고 학습 목적 두 가지와 단어 제거를 껐다. 하나의 스레드로 돌려 중심 위치 2에서 <code>from=3 to=2</code>가 두 번 나오는 것을 확인했고, 전체 다섯 위치에서는 10쌍이 나왔으며 W의 값은 그대로였다. 번호 선택과 방향을 확인하는 실행일 뿐 좋은 단어 벡터를 학습했다는 실험은 아니다.</p>
<p>원문 C와 관찰용 호출 파일은 함께 보존해 두었고, macOS에서는 함수 이름 하나를 지원되는 동등한 입력 함수로 연결하는 컴파일 옵션으로 빌드했다. 학습을 끈 조건, 넣은 표와 번호 목록, 컴파일 옵션, 출력 기록을 함께 남겨 두면 관찰 범위를 다시 확인할 수 있다.</p></div>{code("observation")}</section>
<section id="random-boundary" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">15. 난수의 출발값만 같아서는 부족하다</h2><RadiusTraceViz/><div className={prose}><p>원본은 정수 상태를 갱신한 뒤 <code>b = next_random % window</code>를 계산하고, 실제 반경은 <code>window − b</code>이다. 관찰 실험에서는 64비트 상태를 0에서 시작해 위치마다 한 번씩만 갱신했다. 최대 반경 2에서 실제 반경은 [1,2,1,2,1]이었고 위치별 쌍 수는 [1,3,2,3,1]로 합쳐 10이었다.</p></div>{code("random-window")}<div className={prose}><p>이 원문 난수열을 10절의 독립 균일 추출과 같다고 가정하면 안 된다. 이 실험의 최대 반경 2에서는 정수의 홀짝이 번갈아 나와 반경도 번갈아 바뀐다. 포함 확률의 수학 모형과 특정 구현에서 관찰한 유한 순서는 구분해야 한다.</p>
<p>정상 학습에서 단어 제거와 예측 대상 추출을 켜면 그 기능들도 같은 상태를 갱신한다. 반경을 뽑기 전에 소비한 횟수가 달라져 이후 반경도 바뀔 수 있으므로, 이 10쌍 관찰을 학습 기능을 켠 실행의 쌍 순서로 재사용할 수는 없다. 스레드 수도 읽기 시작 위치와 처리 분량에 영향을 준다. 초기값과 함께 코드, 설정, 상태를 소비하는 순서까지 확인해야 한다.</p></div></section>
<section id="pairs" data-teach-level="6" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">16. 두 실행의 쌍이 다르면 앞에서부터 비교한다</h2><ShortExplainer spec={W2V_REPLAY_SHORT}/><div className={prose}><p>같은 학습 사례를 다시 만들려면 결과 쌍뿐 아니라 만든 조건도 기록해야 한다. 이 글의 경우 원문 문장 바이트와 줄바꿈, 번호 목록 [끝,red,cat,saw,dog], 최대 반경 2, 단어 제거와 학습 목적 비활성, 단일 스레드와 시작 상태 0이 한 묶음이다. 코드 버전도 이 조건에 들어간다.</p>
<p>기록은 네 묶음으로 나누어 확인한다. 첫째는 본문 자료와 문장 경계, 둘째는 단어를 나누는 규칙과 번호표, 셋째는 반경과 단어 제거 규칙이고, 마지막은 실제 코드 버전과 스레드 구성, 난수 상태와 소비 순서다. 완성된 번호열이 다르면 반경 설정부터 의심할 이유가 없다.</p>
<p>번호열까지 같은데 쌍 수가 다르면 위치마다 뽑은 반경과 남긴 이웃 위치를 비교한다. 수가 같아도 충분하지 않은 것은, cat→saw 두 번과 saw→cat 두 번이 건수는 같아도 방향이 다르기 때문이다. 각 쌍의 두 ID, 원래 위치, 처리 순서를 정해진 형식으로 기록해 해시를 비교하고 처음 달라진 표본을 열어 보면 원인을 좁히기 쉽다.</p></div></section>
<section id="release-check" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">17. 번호표만 바뀌면 크기가 맞는 표도 틀린 값을 낸다</h2><IdSwapViz/><div className={prose}><p>cat과 saw의 번호만 맞바꾸고 수의 표는 그대로 둔다고 해 보자. cat의 새 번호 3은 [1,2,0]이 아니라 W[3]=[0,1,1]을 읽는다. 표의 크기는 여전히 5×3이라 크기 검사만으로는 이 오류를 잡지 못한다. 번호를 바꿀 때는 입력과 출력 두 표에서도 그 행을 함께 옮겨야 한다.</p>
<p>배포할 때는 번호표와 양쪽 표의 버전·체크섬을 함께 묶고, cat 같은 표본 단어가 실제로 어느 행을 읽는지 확인한다. 서로 맞지 않으면 새 조합을 내보내지 않고 검증된 이전 번호표·표 묶음으로 돌아가는데, 출력에 어느 표를 쓸지 정한 설정도 함께 되돌려야 한다.</p>
<p>동일한 쌍을 재생한다고 약속한 실행에서 쌍의 해시가 달라졌을 때도 먼저 배포를 멈춘다. 처음 달라진 위치의 입력, 반경, 방향을 비교해 바뀐 코드나 자료의 버전, 변경 이력과 담당자를 확인한다. 재현이 확인된 이전 자료·코드·번호표·설정 묶음이 복구 기준이다. 다만 같은 쌍의 재현과 최종 학습 가중치의 비트 단위 동일성은 서로 다른 요구다. 병렬 갱신 순서나 수치 계산 조건까지 같다고 확인한 것은 아니다.</p></div></section>
<section id="limits" data-teach-level="7" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">18. 행을 읽었다고 단어의 뜻을 이해한 것은 아니다</h2><ShortExplainer spec={W2V_LIMITS_SHORT}/><div className={prose}><p>가정한 표의 값은 직접 골랐으므로 의미의 좋고 나쁨을 평가할 근거가 없다. 실제로는 많은 문장에서 고른 쌍이 표를 어떻게 바꾸는지 확인해야 한다. 가까이 등장한다는 관찰도 동의어의 정답은 아니며, 문장 위치를 고르는 규칙이 언어의 모든 관계를 포착하지도 못한다.</p>
<p>단어마다 고정된 행 하나를 읽는 방법은 같은 단어의 다른 용법을 그 순간의 문맥에 맞춰 새 벡터로 만들지 못한다. 목록에 없는 단어도 그대로는 조회할 수 없다. <a href="/cs/ai/subword-static-embeddings">단어를 더 작은 조각으로 나누는 방법</a>은 이 경계를 다른 방식으로 다룬다. 이어서 읽는다면 먼저 <a href="/cs/ai/word2vec-prediction-objectives">선택한 행으로 예측을 만드는 방법</a>을 보고, 그다음 <a href="/cs/ai/word2vec-negative-sampling">일부 비교 대상으로 학습 비용을 줄이는 방법</a>으로 넘어가면 된다.</p></div></section>
<section id="review" data-teach-level="8" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold">19. 같은 문장에서 다음 결과를 예측해 보자</h2><div className="my-6 overflow-x-auto"><table className="w-full text-sm"><caption className="mb-3 text-left">문제마다 쓸 값과 답이 있는 절</caption><thead><tr>{["문제","쓸 값","구할 것","답이 있는 절"].map(x=><th className="p-2 text-left" key={x}>{x}</th>)}</tr></thead><tbody>{reviewRows.map(r=><tr key={r[0]}><td className="border-t border-border p-2 whitespace-nowrap">{r[0]}</td><td className="border-t border-border p-2">{r[1]}</td><td className="border-t border-border p-2">{r[2]}</td><td className="border-t border-border p-2 whitespace-nowrap">{r[3]}</td></tr>)}</tbody></table></div><div className={prose}><ol><li>cat에서 반경 1로 만든 쌍의 중복을 지우면 몇 건이 남으며, 원래 어떤 정보가 사라질까? (답: 9절)</li><li>가정한 표로 저자 C 구현의 가운데 쌍을 계산하면 왜 2가 아니라 1일까? (답: 14절)</li><li>번호표의 cat과 saw만 맞바꿨는데 표 크기는 그대로다. cat은 어떤 행을 읽고 무엇을 함께 복구해야 할까? (답: 17절)</li></ol></div></section>
<CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{}}/>
</div>;}
