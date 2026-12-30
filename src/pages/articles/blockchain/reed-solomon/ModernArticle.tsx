import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW, BLACK_BOX, NEED, NAMES, ENCODING, TRACE, SOURCE, BERLEKAMP_WELCH, PROFILE, ZK_CONNECTION, REED_SOLOMON_RELEASE_GATE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import FlowRail from "../../world-systems/FlowRail";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import EncodeRecoverViz from "./viz/EncodeRecoverViz";
import RedundancyBudgetViz from "./viz/RedundancyBudgetViz";
import MisdecodeViz from "./viz/MisdecodeViz";

export default function ModernReedSolomon() { return <article className="space-y-14">
 <section id="overview" data-teach-level="S" className="space-y-5"><h2 className="text-2xl font-bold">1. 두 기록을 잃어도 원본을 되찾으려면</h2>
  <ShortExplainer spec={OVERVIEW} />
  <p>두 숫자 2·3을 저장하거나 전송하는 도중에 기록 일부가 사라질 수 있다고 하자. 두 숫자를 한 번씩만 기록하면 하나만 사라져도 원본을 알 수 없다. 그래서 두 숫자로 네 기록 2·5·1·4를 만들어 서로 다른 위치에 저장한다.</p>
  <p>네 기록은 모두 같은 규칙으로 계산한 값이다. 어느 두 위치든 정확한 기록이 남아 있으면 원래 숫자 2·3을 되찾을 수 있다. 이렇게 여분의 기록을 만들어 원본을 복원하는 방법이 Reed–Solomon 부호다. 기록이 사라졌을 때와 값이 틀렸을 때는 복원 조건이 다르다.</p><ContentBoundary article="reed-solomon" />
 </section>
 <section id="black-box" data-teach-level="B" className="space-y-5"><h2 className="text-2xl font-bold">2. 기록에 위치를 붙여 보내고 남은 기록으로 원본을 찾는다</h2>
  <ShortExplainer spec={BLACK_BOX} />
  <p>보내는 쪽은 정해 둔 규칙에 따라 원본보다 긴 목록을 만들고 각 값에 위치를 붙인다. 받는 쪽은 남은 값과 위치를 같은 규칙에 대입해 원본 후보를 구한다. 기록이 부족하거나 형식이 맞지 않으면 계산을 멈춘다.</p>
  <p>계산으로 얻은 후보가 보낸 사람이 의도한 원본인지도 확인해야 한다. 값이 많이 바뀌면 다른 원본에서 나온 정상 기록처럼 보일 수 있다. 그래서 보낼 때는 계산 규칙과 함께 원본을 확인할 신뢰할 만한 근거도 전달해야 한다.</p>
 </section>
 <section id="case" data-teach-level="0" className="space-y-5"><h2 className="text-2xl font-bold">3. 원본 2·3을 네 기록 2·5·1·4로 바꾼다</h2>
  <EncodeRecoverViz />
  <p>이 예에서는 계산 결과를 7로 나눈 나머지만 쓴다(가정). 첫 숫자를 시작값으로, 둘째 숫자를 증가량으로 놓으면 규칙은 p(x)=2+3x가 된다. 위치 0·1·2·3을 대입하면 2·5·8·11이 나오고, 나머지는 차례로 2·5·1·4다.</p>
  <p>위치 0·2의 기록이 사라지면 (1,5)와 (3,4)가 남는다. 값의 차이는 4−5=−1이고 위치의 차이는 3−1=2다. 이 계산에서 2의 역원은 4이므로 증가량은 −1×4 mod7=3이다. 시작값은 5−3×1=2다.</p>
 </section>
 <section id="picture" data-teach-level="1" className="space-y-5"><h2 className="text-2xl font-bold">4. 같은 식으로 여러 위치의 값을 구해 여분의 기록을 만든다</h2>
  <FlowRail title="일부 기록이 사라져도 원본 2·3을 되찾는 과정" steps={[{actor:"원본",movement:"두 숫자를 각각 시작값과 증가량으로 쓴다.",receives:"규칙 2+3x"},{actor:"여러 기록",movement:"위치 0·1·2·3에서 구한 값을 따로 저장한다.",receives:"2·5·1·4"},{actor:"남은 기록",movement:"위치 1의 값 5와 위치 3의 값 4로 증가량과 시작값을 구한다.",receives:"원본 2·3 복원"}]} />
 </section>
 <section id="need" data-teach-level="2" className="space-y-5"><h2 className="text-2xl font-bold">5. 값이 남아도 위치와 계산 규칙을 모르면 복원할 수 없다</h2>
  <ShortExplainer spec={NEED} />
  <p>남은 값 5·4만 받고 위치를 모르면 원본을 정할 수 없다. 두 값을 위치 0·1에서 얻었다고 잘못 짚으면 시작값 5, 증가량 6이라는 다른 원본이 나온다. 위치 1의 기록을 두 번 받아도 서로 다른 두 위치의 값을 알 수는 없다.</p>
  <p>실수 범위에서 나눗셈을 해 증가량을 −1/2로 구해도 답이 틀린다. 여기서는 7로 나눈 나머지를 쓰므로 2×4 mod7=1을 이용한다. 보내는 쪽과 받는 쪽이 계산에 쓰는 수의 범위, 위치의 순서, 원본으로 식을 만드는 방법을 똑같이 정해야 한다.</p>
 </section>
 <section id="names" data-teach-level="3" className="space-y-5"><h2 className="text-2xl font-bold">6. 원본에 든 값의 수와 보낸 기록의 수를 구분한다</h2>
  <ShortExplainer spec={NAMES} />
  <p>한 번에 계산하는 값 하나를 심벌이라고 한다. 원본의 심벌 수를 k, 만든 기록 수를 n으로 쓰면 이 예에서는 k=2, n=4다. 올바른 규칙으로 만든 전체 목록을 부호어라고 한다. 7로 나눈 나머지로 계산하는 수의 체계는 유한체 F₇이고, 식에 대입하는 위치는 평가점이다.</p>
  <p>값은 사라졌지만 어느 위치가 비었는지 아는 경우를 소실(erasure)이라고 한다. 값이 틀렸지만 어느 위치가 틀렸는지 모르는 경우는 오류(error)다. 체와 평가점, 원본 배치, 바이트 표현을 함께 정한 규칙을 여기서는 프로파일이라고 부른다. 같은 RS(4,2)라는 이름을 써도 프로파일이 다르면 호환되지 않는다.</p>
 </section>
 <section id="encoding" data-teach-level="4" className="space-y-5"><h2 className="text-2xl font-bold">7. 원본을 계수로 놓고 네 위치에서 값을 구한다</h2>
  <ShortExplainer spec={ENCODING} />
  <ExplainedFormula question="원본의 두 숫자로 네 기록을 어떻게 정할까?" idea="원본을 차수가 낮은 다항식의 계수로 놓는다. 같은 식에 서로 다른 위치를 대입하면 나중에 원본을 되찾을 때 쓸 값이 여러 개 생긴다." formula={String.raw`p(x)=\sum_{j=0}^{k-1}m_jx^j,\qquad c_i=p(\alpha_i)`} annotatedFormula={String.raw`\begin{gathered}p(x)=\underbrace{2+3x}_{\text{원본을 계수로 배치}}\\(p(0),p(1),p(2),p(3))\\=\underbrace{(2,5,1,4)}_{\text{각 결과를 mod7로 정리}}\end{gathered}`} operations={[{expression:String.raw`p(2)=2+3\cdot2=8\equiv1`,annotation:["같은 식에 위치 2를 대입한다.","8을 7로 나눈 나머지 1을 저장한다."]}]} terms={[{symbol:"mⱼ",name:"원본 계수",description:"이 예에서는 2·3을 이 순서대로 계수로 쓴다."},{symbol:"αᵢ",name:"평가 위치",description:"서로 다른 위치 0·1·2·3을 양쪽에서 같은 순서로 쓴다."},{symbol:"cᵢ",name:"만든 기록",description:"각 위치에서 구한 값을 그 위치와 짝지어 기록한다."}]} assumptions={["평가점은 서로 달라야 하며 n은 체의 원소 수를 넘지 않는다.","여기서는 원본을 계수로 쓴다. 원본을 목록 앞에 그대로 두는 방식은 9절에서 따로 계산한다."]} interpretation="전체 기록 수를 기준으로 한 정보 비율은 k/n=2/4=1/2이다. 원본 크기를 기준으로 한 추가 저장량은 (n−k)/k=2/2=100%다. 기준이 달라 두 비율의 분모가 다르다." />
  <AlgorithmBlock title="네 기록을 만드는 계산 예" input={["원본 [2,3], 위치 [0,1,2,3], 연산 mod7"]} steps={[{code:"p(x) = 2 + 3*x",note:"원본의 두 숫자를 순서대로 다항식의 계수로 둔다."},{code:"values = [p(x) mod7 for x in [0,1,2,3]]",note:"같은 식에서 네 값 [2,5,1,4]를 얻는다."},{code:"pair each value with its position and object identity",note:"어느 데이터의 어느 위치에 해당하는 기록인지 구별할 수 있도록 식별 정보를 붙인다."}]} output="위치 0·1·2·3의 기록은 2·5·1·4다. 계산 순서를 보이기 위한 예로, 실제 라이브러리 코드와는 구분한다." />
  <p>(10,6)에서는 정보 비율이 6/10=0.6이고 원본 대비 추가 저장량은 4/6, 약 66.7%다. 평가점이 서로 다르고 남은 값이 정확하면 심벌이 네 개까지 사라져도 원본을 찾을 수 있다.</p>
 </section>
 <section id="trace" data-teach-level="5" className="space-y-5"><h2 className="text-2xl font-bold">8. 남은 두 기록에서 계수 2·3을 다시 구한다</h2>
  <ShortExplainer spec={TRACE} />
  <p>위치 1·3에서 받은 값 5·4가 같은 원본에서 나온 기록인지 확인한다. 두 식 a+b=5와 a+3b=4를 세우고 두 번째 식에서 첫 번째 식을 빼면 2b=−1=6이다. 양변에 역원 4를 곱하면 b=24 mod7=3이고, 첫 식에 대입하면 a=2다.</p>
  <p>복원한 식 2+3x에 남은 두 위치를 넣으면 다시 5·4가 나온다. 사라진 위치 0·2의 값도 2·1로 되찾는다. 서로 다른 두 위치의 차이는 0이 될 수 없으므로 어느 두 위치를 골라도 같은 방법으로 풀 수 있다. 정확한 기록 k개로 차수가 k 미만인 식을 복원하는 일반적인 방법이 <Link to="/cs/crypto/lagrange">Lagrange 보간</Link>이다.</p>
  <p>남은 값은 반드시 정확해야 한다. 위치 2의 값이 1에서 6으로 바뀐 줄 모르고 위치 0·2만 골랐다고 하자. a=2, 2b=4이므로 b=2라는 잘못된 답이 나온다. 빈칸을 채우는 절차에 틀린 값을 그대로 쓰면 이런 문제가 생긴다.</p>
 </section>
 <section id="source" data-teach-level="6" className="space-y-5"><h2 className="text-2xl font-bold">9. 논문의 식과 전송 규격의 행렬로 같은 네 기록을 만든다</h2>
  <ShortExplainer spec={SOURCE} />
  <p>Reed–Solomon의 1960년 논문 300~301쪽에서는 원본의 값을 P의 계수로 놓고 체의 여러 원소를 P에 대입한다. 원문의 계수 개수 m에 k=2를, 계수 a₀·a₁에 2·3을 넣으면 앞에서 쓴 규칙이 나온다. 서로 다른 위치에서 얻은 연립방정식을 풀 수 있다는 Vandermonde 행렬의 성질은 위치 1·3의 두 식에도 적용된다.</p>
  <p>원문은 이진 확장체의 모든 원소를 쓴다. 여기서는 손으로 계산하기 쉽도록 유한체 F₇에서 네 위치를 골랐다. 원문의 바이트 형식이나 매개변수를 그대로 쓴 사례로 해석하면 안 된다.</p>
  <div id="paper-reed-solomon-1960"><CitationBlock source="Reed & Solomon (1960) · pp. 300–301" citeKey={1} href="https://doi.org/10.1137/0108018">원본 계수로 평가값 목록을 만드는 정의를 네 기록에 적용했다. 서로 다른 위치의 기록으로 계수를 복원할 수 있는 이유도 같은 예에서 선형독립성으로 확인했다.</CitationBlock></div>
  <p>전송 규격 RFC 5510 §8.2.1에서는 평가 행렬 V를 먼저 만든다. 앞 k개 열로 만든 행렬의 역행렬을 V에 곱하면 원본이 목록 앞에 그대로 남는다. 이를 systematic 방식이라고 한다. 앞에서 쓴 F₇의 예에서 V의 두 행은 [1,1,1,1]과 [0,1,2,3]이다.</p>
  <ExplainedFormula question="원본을 앞에 그대로 두고도 같은 네 기록을 만들 수 있을까?" idea="앞의 두 평가값을 새 입력으로 삼고 행렬의 앞 두 열을 단위행렬로 바꾼다. 이때 원본을 계수로 읽는지, 평가값으로 읽는지 구분해야 한다." formula={String.raw`G=V_{k,k}^{-1}V_{k,n},\qquad e=sG`} annotatedFormula={String.raw`\begin{gathered}G=\begin{pmatrix}1&0&6&5\\0&1&2&3\end{pmatrix}\\\underbrace{(2,5)}_{\text{앞 두 평가값}}G=(2,5,1,4)\end{gathered}`} operations={[{expression:String.raw`V_{2,2}^{-1}=\begin{pmatrix}1&6\\0&1\end{pmatrix}`,annotation:["앞 두 열 [[1,1],[0,1]]로 만든 행렬의 역행렬이다.","이 역행렬을 곱하면 G의 앞 두 열이 단위행렬을 이룬다."]},{expression:String.raw`(2,3)G=(2,3,4,5)`,annotation:["같은 숫자 2·3을 앞의 두 평가값으로 해석하면 출력이 달라진다.","두 방식을 섞어 쓰면 같은 숫자도 원본에서 뜻하는 바가 달라진다."]}]} terms={[{symbol:"V",name:"평가 행렬",description:"한 열은 각 계수가 한 위치의 값에 얼마나 기여하는지 나타낸다."},{symbol:"G",name:"생성 행렬",description:"앞의 두 입력값이 그대로 남도록 V를 바꾼 행렬이다."},{symbol:"s, e",name:"입력과 출력 행 벡터",description:"계수 2·3으로 구한 평가값 2·5가 이때의 입력이다."}]} assumptions={["RFC의 행렬 변환을 같은 F₇ 예에 적용했다. RFC에서는 GF(2^m)를 쓰고 생성원의 거듭제곱을 평가 위치로 정한다.","이 계산 예를 RFC의 실제 패킷 규격에 맞춘 시험 벡터로 쓸 수는 없다."]} interpretation="RFC §8.3.1의 복원 방식대로 G에서 위치 1·3에 해당하는 열을 고르면 [[0,5],[1,3]]이다. 이 행렬의 역행렬은 [[5,1],[3,0]]이다. 받은 행 벡터 [5,4]에 이 역행렬을 곱하면 [2,5]가 나오고, 이를 계수로 바꾸면 다시 2·3이 된다." />
  <div id="paper-rfc5510-reed-solomon"><CitationBlock source="RFC 5510 · §§8.2.1–8.3.1, 9.2.2" citeKey={2} href="https://www.rfc-editor.org/rfc/rfc5510.html#section-8.2.1">행렬을 바꿔 원본을 보존하고 받은 열만 골라 역변환하는 과정을 같은 예로 확인했다. 규격은 패킷이 사라질 수 있는 채널을 전제로 하며 데이터의 진위는 따로 확인한다.</CitationBlock></div>
 </section>
 <section id="error-correction" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">10. 위치를 모르는 오류 하나를 고치려면 여유가 두 칸 필요하다</h2>
  <RedundancyBudgetViz />
  <p>서로 다른 두 원본의 다항식을 빼면 차수가 k 미만이고 0이 아닌 다항식이 남는다. 이 식의 근은 많아야 k−1개다. 따라서 두 정상 목록의 값이 같은 위치도 많아야 k−1개이고, 적어도 n−k+1곳에서 값이 다르다. 차이가 k−1개의 평가점에서 0이 되도록 식을 고르면 이 최솟값을 얻는다. 그래서 최소 거리는 정확히 n−k+1이다.</p>
  <ExplainedFormula question="기록 네 개로 오류와 소실을 몇 개까지 함께 바로잡을 수 있을까?" idea="소실된 s곳을 빼도 서로 다른 정상 목록은 적어도 d−s곳에서 값이 다르다. 두 후보가 각각 받은 목록과 e곳 이하에서 다르다면, 두 후보끼리는 많아야 2e곳에서 다르다. 따라서 2e가 d−s보다 작으면 두 후보가 동시에 답이 될 수 없다." formula={String.raw`d_{\min}=n-k+1,\qquad2e+s\le n-k`} annotatedFormula={String.raw`\begin{gathered}d_{\min}=4-2+1=3\\\underbrace{2e+s}_{\text{필요한 여유}}\le\underbrace{4-2}_{\text{가진 여유 2}}\end{gathered}`} operations={[{expression:String.raw`(e,s)=(0,2)\quad\text{or}\quad(1,0)`,annotation:["비어 있는 두 칸을 채우거나 위치를 모르는 오류 한 개를 고칠 수 있다.","오류 한 개와 소실 한 개를 함께 바로잡으려면 여유가 세 칸 필요하다."]}]} terms={[{symbol:"e",name:"오류 수",description:"위치와 값을 함께 찾아야 하는 잘못된 기록의 수다."},{symbol:"s",name:"소실 수",description:"위치는 알지만 값이 없는 기록의 수다."},{symbol:"dₘᵢₙ",name:"최소 거리",description:"서로 다른 두 정상 목록을 골랐을 때 값이 다른 위치 수의 최솟값이다."}]} assumptions={["같은 체에서 서로 다른 평가점을 골라 만든 하나의 부호를 쓴다.","이 범위 안에서는 원본을 하나로 정할 수 있다. 범위를 넘으면 오류를 알아채지 못할 수도 있다."]} interpretation="(10,6)에서는 여유가 4칸이다. 오류 1개와 소실 2개에는 2×1+2=4칸이 필요해 여유가 딱 맞는다. 오류 2개와 소실 1개에는 5칸이 필요하므로 원본이 하나로 정해진다는 보장이 없다." />
 </section>
 <section id="berlekamp-welch" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">11. 오류가 난 위치에서 0이 되는 식을 함께 찾는다</h2>
  <ShortExplainer spec={BERLEKAMP_WELCH} />
  <p>받은 목록이 [2,5,6,4]라면 위치 2의 값만 틀렸다. 복원기는 처음에는 그 위치를 모른다. 오류 위치에서 0이 되는 식 E와 곱 N=Ep를 함께 찾으면 틀린 값이 계산에 영향을 주지 않는다. 이를 Berlekamp–Welch 복원이라고 한다.</p>
  <ExplainedFormula question="오류가 난 위치를 모를 때는 무엇을 미지수로 둘까?" idea="오류가 많아야 하나라면 E=x+b로 놓고 N을 2차 이하의 식으로 둔다. 받은 값마다 세운 식 N(x)=rE(x)는 네 계수를 미지수로 하는 일차식이다." formula={String.raw`N(\alpha_i)=r_iE(\alpha_i),\quad\deg E=t,\quad\deg N<k+t`} annotatedFormula={String.raw`\begin{gathered}E(x)=\underbrace{x+5}_{\text{위치 2에서 0}}\\N(x)=3+3x+3x^2\\N/E=\underbrace{2+3x}_{\text{복원한 규칙}}\end{gathered}`} operations={[{expression:String.raw`N(2)=0=6\cdot E(2)`,annotation:["틀린 값 6을 넣어도 E(2)=0이므로 등식이 성립한다."]},{expression:String.raw`N(1)=2=5\cdot6\pmod7`,annotation:["값이 정확한 위치에서는 받은 값에 E의 값을 곱하면 N의 값이 나온다."]}]} terms={[{symbol:"E",name:"오류 위치 다항식",description:"최고차항의 계수를 1로 고정한다. 이 예에서는 상수 b가 미지수다."},{symbol:"N",name:"곱을 나타내는 다항식",description:"이 예에서는 N=u+vx+wx²로 놓고 세 계수를 구한다."},{symbol:"t",name:"허용할 오류 수",description:"이 예에서는 1이다. n≥k+2t가 성립해야 한다."}]} assumptions={["받은 기록의 위치가 서로 다르고 실제 오류가 t개 이하인 범위에서 복원을 보장한다.","계수를 구한 뒤 나눗셈의 나머지가 없는지 확인한다. 몫의 차수와 받은 목록에서 값이 다른 위치의 수도 확인한다."]} interpretation="E=x+5와 N=3+3x+3x²에 네 위치를 대입하면 양변의 값이 모두 3·2·0·4로 일치한다. 몫에 네 위치를 다시 대입하면 [2,5,1,4]가 나오며 받은 목록과 한 곳만 다르다." />
  <AlgorithmBlock title="네 기록으로 오류 위치와 원본을 함께 구하기" input={["받은 값 [2,5,6,4], 위치 [0,1,2,3], k=2, t=1, mod7"]} steps={[{code:"E=x+b; N=u+v*x+w*x*x",note:"b,u,v,w를 미지수로 둔다."},{code:"N(i)=received[i]*(i+b) for i=0,1,2,3",note:"예를 들어 i=0이면 u=2b이고, i=1이면 u+v+w=5+5b다. 네 식을 같은 체에서 푼다."},{code:"b=5; (u,v,w)=(3,3,3)",note:"정수의 나머지 연산으로 연립방정식을 풀어 얻은 해다."},{code:"divide N by E; check degree and all mismatches",note:"몫은 2+3x, 나머지는 0, 몫의 차수는 1이다. 받은 목록과 값이 다른 곳은 한 곳이다."}]} output="원본 후보는 [2,3]이고, 고친 목록은 [2,5,1,4]다. 이 후보가 실제로 어디서 왔는지는 따로 확인한다." />
  <p>실제 오류가 e개라면 오류가 난 위치마다 인수를 하나씩 둔 식의 차수는 e다. e가 t보다 작으면 최고차항의 계수가 1인 임의의 t−e차식을 더 곱해 정확히 t차인 E를 만들 수 있다. 여기에 원래의 p를 곱한 N은 받은 기록으로 세운 모든 식을 만족한다. 따라서 복원을 보장하는 범위 안에서는 해가 있다.</p>
  <p>일반적으로 오류가 e≤t개이면 값이 정확한 n−e곳에서 N−Ep가 0이다. 차수가 k+t 미만인 이 식에 n−e≥k+t개의 근이 있으므로 이 식은 영다항식이다. 따라서 N=Ep이고 N을 E로 나누면 같은 p가 나온다. 실제 오류가 t보다 적으면 E를 고르는 방법이 여러 가지일 수 있다. 보조식의 계수가 하나로 정해지지 않아도 원본은 하나로 정해진다.</p>
 </section>
 <section id="misdecode" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">12. 복원기가 성공을 알려도 원본과 다를 수 있다</h2>
  <MisdecodeViz />
  <p>원래 목록 [2,5,1,4]에서 두 값이 바뀌어 [2,6,3,4]를 받았다고 하자. 다른 규칙 2+4x로 만든 정상 목록은 [2,6,3,0]이다. 받은 목록은 원래 보낸 목록과는 두 곳에서, 다른 정상 목록과는 한 곳에서만 다르다.</p>
  <p>오류 한 개를 고치는 복원기는 정상적으로 작동해도 2·4를 원본으로 돌려줄 수 있다. 받은 목록만으로는 2·3에서 오류가 두 개 났는지, 2·4에서 한 개 났는지 구별할 수 없다. 그래서 복원 범위를 넘었다고 항상 TooManyErrors가 나오지는 않는다.</p>
  <p>복원기가 내보내는 실패 상태는 실제로 확인한 사실과 맞아야 한다. 서로 다른 유효한 위치가 k개 미만이면 InsufficientSymbols로 표시할 수 있다. 규칙 식별자가 다르면 ProfileMismatch, 길이나 값의 표현이 잘못됐으면 MalformedSymbol로 구분할 수 있다. 복원 후보를 찾지 못한 경우도 따로 알릴 수 있지만 허용 개수를 넘은 오류를 모두 탐지할 수는 없다.</p>
  <p>신뢰할 수 있는 서명이나 미리 확인한 해시값으로 원본 후보를 대조하면 잘못된 후보를 거절할 근거가 생긴다. 데이터와 해시가 함께 바뀔 수 있다면 새 해시가 일치해도 진위를 확인할 수 없다. 전체 데이터가 원본과 다르다는 사실만으로는 어느 조각이 틀렸는지까지 알 수 없다.</p>
 </section>
 <section id="profile" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">13. 부호 이름이 같아도 구현을 바꾸기 전에 프로파일을 확인한다</h2>
  <ShortExplainer spec={PROFILE} />
  <p>프로파일은 체의 연산과 평가점 순서를 정한다. 이진 확장체를 쓰면 기약 다항식과 원소 표현을 맞추고, 생성원을 쓰는 경우에는 어떤 생성원을 쓸지도 맞춘다. 9절의 두 출력을 비교하면 원본을 계수로 볼 때와 앞부분의 평가값으로 볼 때 어떤 차이가 나는지 알 수 있다.</p>
  <p>바이트 단위로는 심벌 크기와 바이트 순서, 원본 길이와 채움 규칙도 정한다. 각 조각에는 어느 데이터의 몇 번째 위치인지 표시한다. 다른 데이터의 조각을 섞거나 한 위치를 두 번 세면 독립된 기록이 충분히 남았다고 잘못 판단할 수 있다.</p>
  <p>순환 부호에서는 syndrome·Berlekamp–Massey·Chien·Forney 절차를 쓴다. 각 절차를 쓸 때는 부호의 생성 다항식과 연속된 근의 시작점, 길이를 줄이는 규칙에 맞춰야 한다. 임의로 고른 평가점 목록에 순환 부호의 조건 c(αʲ)=0을 그대로 적용할 수는 없다. 복원 알고리즘을 바꾸기 전에 두 방식이 같은 부호를 다르게 표현한 것인지 확인한다.</p>
 </section>
 <section id="zk-connection" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">14. 증명에서는 가장 가까운 정상 목록과의 거리를 묻기도 한다</h2>
  <ShortExplainer spec={ZK_CONNECTION} />
  <p>1차 이하의 모든 다항식에 같은 네 위치를 대입해 얻은 목록들을 한 집합으로 모은다. [2,5,1,4]는 이 집합에 속한다. [2,5,6,4]는 한 곳을 고쳐야 정상 목록이 된다. 가장 가까운 정상 목록과 값이 다른 위치의 비율은 1/4이다.</p>
  <p>FRI 원문 §1은 이 집합을 RS[F,S,ρ]로 쓰고 허용하는 차수를 ρN 미만으로 정한다. 네 위치의 예에서는 N=4, ρ=1/2이므로 차수가 2 미만이어야 한다. 두 목록을 대입하면 집합에 속해 거리가 0인 경우와 거리가 1/4로 가까운 경우를 구별할 수 있다. 이 작은 평가점 목록이 FRI의 접기 절차에 필요한 조건까지 갖췄는지는 따로 확인해야 한다.</p>
  <ExplainedFormula question="한 곳만 달라도 낮은 차수의 식에서 나온 목록이라고 단정할 수 없는 이유는 무엇일까?" idea="받은 목록에서 몇 곳을 바꾸면 정상 목록이 되는지 센다. 조금만 고치면 정상 목록이 되는 경우와 처음부터 정상 목록인 경우를 구분한다." formula={String.raw`\Delta(f,\mathrm{RS})=\min_{c\in\mathrm{RS}}\frac{\#\{i:f_i\ne c_i\}}{n}`} annotatedFormula={String.raw`\begin{gathered}f=(2,5,6,4)\\c=(2,5,1,4)\\\Delta(f,\mathrm{RS})=\underbrace{1/4}_{\text{네 곳 중 한 곳을 바꿈}}\end{gathered}`} operations={[{expression:String.raw`\Delta(c,\mathrm{RS})=0`,annotation:["정상 목록은 고칠 곳이 없다."]}]} terms={[{symbol:"f",name:"검사할 목록",description:"증명에서는 필요할 때 이 목록의 특정 위치에 있는 값을 요청할 수 있다고 본다."},{symbol:"c",name:"정상 후보",description:"정한 차수보다 낮은 다항식의 평가값을 모두 모은 목록이다."},{symbol:"Δ",name:"상대 거리",description:"가장 가까운 정상 목록과 값이 다른 좌표 수를 전체 위치 수로 나눈다."}]} assumptions={["체와 평가 도메인, 차수 제한을 먼저 정한다.","거리를 정의하는 것만으로는 잘못된 결과가 검사를 통과할 확률이나 암호 보안 수준을 알 수 없다."]} interpretation="위치가 16개이고 k=4이면 비율은 1/4이다. 정상 목록에서 한 좌표만 바꾸면 상대 거리는 1/16이다. 최소 거리가 13이므로 한 좌표만 바꿔서는 다른 정상 목록이 될 수 없다." />
  <p>증명 프로토콜에서는 검사할 목록이 나중에 바뀌지 않도록 고정하고 도전값과 질의응답을 연결해야 한다. 도메인의 구조와 체의 크기, 비율과 반복 횟수도 건전성을 분석할 때 전제로 삼는다. 원문에 나온 상호작용형 계산량을 실제 해시와 전송까지 포함한 처리 속도로 해석할 수는 없다. 구체적인 접기 과정은 <Link to="/cs/crypto/fri">FRI 글</Link>에서 다룬다.</p>
  <div id="paper-fri-2018"><CitationBlock source="FRI (ICALP 2018) · §1의 RS 집합과 근접성" citeKey={3} href="https://doi.org/10.4230/LIPIcs.ICALP.2018.14">원문의 N과 ρ, 평가 목록에 같은 네 기록을 대입했다. 이 예로 목록의 소속과 근접성의 정의를 확인했다. 실제 FRI를 실행하거나 특정 보안 비트를 검증한 결과로 볼 수는 없다.</CitationBlock></div>
 </section>
 <section id="reed-solomon-release-gate" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">15. 복원에 성공한 경우와 다른 원본을 돌려준 경우를 함께 확인한다</h2>
  <ShortExplainer spec={REED_SOLOMON_RELEASE_GATE} />
  <p>프로파일을 고정하고 같은 원본에서 같은 바이트가 나오는지부터 확인한다. 누락이 없는 경우와 허용한 최대 개수만큼 누락된 경우, 복원 범위 안팎의 오류를 시험한다. 12절에서처럼 복원기가 잘못된 후보를 돌려줬을 때도 인증된 원본과 대조하는 단계에서 그 후보를 거절하는지 확인한다.</p>
  <p>위치가 중복되거나 범위를 벗어난 경우, 다른 데이터의 조각이 섞이거나 길이가 잘못된 경우도 각각 확인한다. 시간 초과나 재시작으로 처리를 끝내지 못했다면 복원에 성공했다고 표시하지 않는다. 부호 규칙과 원본 대조가 정확한지 확인한 뒤 처리량, 최대 메모리 사용량, 복원할 때 전송한 데이터의 양을 비교한다.</p>
  <p>F₇에서 작은 정수로 계산한 예를 직접 검산했다. 네 기록에서 두 위치를 고르는 모든 경우의 복원과 오류 한 개의 교정, 행렬 변환을 확인했다. 복원기가 다른 원본을 돌려주는 반례도 확인했다. 특정 저장 시스템이나 RFC 패킷 구현, FRI 증명기를 실행해 성능이나 보안을 시험하지는 않았다.</p>
  <ReviewPrompts questions={["같은 원본 2·3을 계수로 해석할 때와 앞 두 평가값으로 해석할 때 네 기록이 어떻게 달라질까? (답: 9절)","네 기록 중 오류 한 개와 소실 한 개가 함께 있으면 왜 원본을 하나로 정할 수 있다고 보장하지 못할까? (답: 10절)","[2,6,3,4]를 받은 복원기가 2·4를 원본으로 돌려줘도 내부 계산이 맞을 수 있는 이유는 무엇일까? (답: 12절)"]} />
 </section>
 </article>; }
