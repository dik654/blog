import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW, BLACK_BOX, CASE, NEED, NAMES, SOURCE, USAGE, VANISHING, RELEASE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import FlowRail from "../../world-systems/FlowRail";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import LagrangeFormulaViz from "./viz/LagrangeFormulaViz";
import TraceAtThreeViz from "./viz/TraceAtThreeViz";
import SamePointsViz from "./viz/SamePointsViz";

export default function ModernLagrange(){return <article className="space-y-14">
 <section id="overview" data-teach-level="S" className="space-y-5"><h2 className="text-2xl font-bold">1. 표에 남은 세 점으로 계산 규칙을 찾는다</h2>
  <ShortExplainer spec={OVERVIEW} />
  <p>계산식은 사라지고 표에 세 줄만 남았다. 입력 0에서는 1, 입력 1에서는 4, 입력 2에서는 9가 나왔다. 이 세 값을 모두 맞추면서 표에 없는 입력의 값도 구할 수 있을까?</p>
  <p>입력에 1을 더해 제곱하면 세 값이 모두 맞고 입력 3에서는 16이 나온다. 이런 식을 어떻게 찾아낼까? 라그랑주(Lagrange) 보간은 표의 각 줄에 맞는 작은 식을 만든 뒤 하나로 합치는 방법이다. 어떤 조건에서 답이 하나로 정해지는지도 살펴본다.</p><ContentBoundary article="lagrange" />
 </section>
 <section id="black-box" data-teach-level="B" className="space-y-5"><h2 className="text-2xl font-bold">2. 표에서 식 전체를 구하거나 한 위치의 값만 구한다</h2>
  <ShortExplainer spec={BLACK_BOX} />
  <p>표의 한 줄은 입력 위치와 그 위치에서 관측한 값의 쌍이다. 먼저 위치가 서로 다른지 확인한다. 그런 다음 위치마다 식을 하나씩 만들고, 각 식에 그 위치의 관측값을 곱해 더한다. 이렇게 구한 식 전체를 쓸 수도 있고, 원하는 위치 한 곳의 값만 구할 수도 있다.</p>
  <p>어느 쪽이 필요한지에 따라 계산량이 달라진다. 입력 3에서 값 하나만 구하려면 식을 전개해 모든 계수를 구할 필요가 없다. 다른 식과 곱하거나 나누려면 전체 계수를 구하거나 식을 다른 형태로 나타내야 할 수도 있다.</p>
 </section>
 <section id="case" data-teach-level="0" className="space-y-5"><h2 className="text-2xl font-bold">3. 17로 나눈 나머지로 세 점의 값을 계산한다</h2>
  <ShortExplainer spec={CASE} />
  <p>표에 남은 세 점은 (0,1), (1,4), (2,9)다. 암호에서 쓰는 계산의 예로, 모든 결과를 17로 나눈 나머지로 나타낸다(가정). 이때 쓰는 값은 0부터 16까지다. 예를 들어 18은 1과 같고, −1은 16과 같다.</p>
  <p>x²+2x+1에 0·1·2를 차례로 넣으면 1·4·9가 나온다. 3을 넣으면 16이고, 4를 넣으면 25의 나머지인 8이 된다. 이제 이 식을 모른다고 생각하고 표에 남은 세 점만으로 식을 다시 만든다.</p>
 </section>
 <section id="picture" data-teach-level="1" className="space-y-5"><h2 className="text-2xl font-bold">4. 표의 각 줄에 맞는 식을 만들어 더한다</h2>
  <FlowRail title="세 점으로 입력 3의 값을 구하는 과정" steps={[{actor:"기록",movement:"서로 다른 위치 0·1·2에 값 1·4·9가 차례로 대응한다.",receives:"(0,1), (1,4), (2,9)"},{actor:"담당 식",movement:"자기 위치에서는 1, 나머지 두 위치에서는 0이 되는 식을 만든다.",receives:"세 위치를 따로 맞출 수 있는 식"},{actor:"합친 규칙",movement:"세 식에 각각 1·4·9를 곱해 더한 뒤 입력 3을 넣는다.",receives:"x²+2x+1과 새 값 16"}]} />
 </section>
 <section id="need" data-teach-level="2" className="space-y-5"><h2 className="text-2xl font-bold">5. 다른 위치의 값은 그대로 두고 한 곳만 맞춘다</h2>
  <ShortExplainer spec={NEED} />
  <p>입력 0에서 1을 얻으려고 상수 1을 더하면 입력 1·2의 값도 달라진다. 입력 0에만 영향을 주려면 입력 1·2에서는 0이 되는 식이 필요하다. 두 위치를 차례로 넣어 보면 (x−1)(x−2)가 이 조건을 만족한다.</p>
  <p>이 식에 입력 0을 넣으면 2가 나온다. 따라서 식을 2로 나누면 원하는 1을 얻는다. 여기서 나눗셈은 2와 곱해 1이 되는 수를 찾아 곱하는 일이다. 2×9=18의 나머지가 1이므로 17로 나눈 나머지를 쓸 때는 2의 역원인 9를 곱한다.</p>
 </section>
 <section id="names" data-teach-level="3" className="space-y-5"><h2 className="text-2xl font-bold">6. 표본점마다 보간 기저 하나를 만든다</h2>
  <ShortExplainer spec={NAMES} />
  <p>표에 적힌 한 쌍 (xᵢ,yᵢ)를 표본점이라고 한다. 자기 표본 위치에서는 1이고 다른 표본 위치에서는 0인 식을 라그랑주(Lagrange) 기저 ℓᵢ라고 한다. 각 기저에 표본값을 곱해 더한 다항식 L이 보간 결과다.</p>
  <p>다항식을 정리한 뒤 x의 가장 큰 지수를 차수라고 한다. 표본이 N개이면 차수가 N−1 이하인 다항식을 찾는다. 여기서는 세 점을 지나는 2차 이하의 다항식을 구한다. 17로 나눈 나머지로 계산할 때는 0이 아닌 값마다 역원이 있다. 이때 쓰는 수의 체계가 <Link to="/cs/crypto/finite-field-theory">유한체 F₁₇</Link>이다.</p>
 </section>
 <section id="formula" data-teach-level="4" className="space-y-5"><h2 className="text-2xl font-bold">7. 세 기저에 각각 1·4·9를 곱해 더한다</h2>
  <LagrangeFormulaViz />
  <p>첫 번째 기저는 ℓ₀=(x−1)(x−2)/2다. 두 번째는 ℓ₁=−x(x−2), 세 번째는 ℓ₂=x(x−1)/2다. 각 기저에 자기 표본 위치를 넣으면 분자와 분모가 같아져 값이 1이 된다. 다른 표본 위치에서는 인수 하나가 0이 된다.</p>
  <ExplainedFormula question="세 표본값을 그대로 유지하려면 식을 어떻게 합칠까?" idea="각 표본 위치에서 값이 1인 기저는 하나뿐이다. 기저마다 표본값을 곱해 더하면 그 위치에 해당하는 값만 남는다." formula={String.raw`\ell_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j},\qquad L(x)=\sum_{i=0}^{N-1}y_i\ell_i(x)`} annotatedFormula={String.raw`\begin{aligned}\ell_0(x)&=\underbrace{(x-1)(x-2)/2}_{\text{0에서 1, 1·2에서 0}}\\\ell_1(x)&=\underbrace{-x(x-2)}_{\text{1에서만 1}}\\\ell_2(x)&=\underbrace{x(x-1)/2}_{\text{2에서만 1}}\\L(x)&=\underbrace{\ell_0+4\ell_1+9\ell_2}_{\text{표본값을 곱해 합침}}\end{aligned}`} operations={[{expression:String.raw`x-x_j`,annotation:["다른 표본 위치 xⱼ를 넣으면 0이 된다.","따라서 그 위치의 값은 바뀌지 않는다."]},{expression:String.raw`(x_i-x_j)^{-1}`,annotation:["자기 표본 위치에서 기저의 값을 1로 맞춘다.","같은 체에서 분모의 역원을 곱한다. 분모는 0이 될 수 없다."]}]} terms={[{symbol:"xᵢ,yᵢ",name:"표본 위치와 값",description:"표에 적힌 세 쌍은 (0,1), (1,4), (2,9)다."},{symbol:"ℓᵢ",name:"표본별 기저",description:"자기 표본 위치에서 1, 다른 표본 위치에서 0이 되는 다항식이다."},{symbol:"L",name:"보간 결과",description:"차수가 2 이하이고 세 점을 모두 지난다."},{symbol:"N",name:"표본 수",description:"일반식에서는 서로 다른 N개 위치의 항을 더한다."}]} assumptions={["모든 표본 위치는 같은 체에 속하고 서로 다르다.","나눗셈에서는 0이 아닌 분모의 역원을 곱한다. 여기서 1/2은 9다."]} interpretation="F17에서 세 기저를 전개하면 각각 9x²+7x+1, 16x²+2x, 9x²+8x다. 여기에 차례로 1·4·9를 곱해 더한다. x²의 계수는 154 mod17=1이고 x의 계수는 87 mod17=2다. 상수항은 1이므로 최종 식은 x²+2x+1이다." />
 </section>
 <section id="trace" data-teach-level="5" className="space-y-5"><h2 className="text-2xl font-bold">8. 입력 3에서 기저값 1·14·3으로 16을 얻는다</h2>
  <TraceAtThreeViz />
  <p>세 기저에 3을 넣으면 ℓ₀(3)=2×1/2=1이다. 나머지 두 값은 ℓ₁(3)=−3×1=14, ℓ₂(3)=3×2/2=3이다. 각 기저값에 표본값을 곱해 더하면 L(3)=1×1+4×14+9×3=84다. 이 합의 나머지는 16이다. 전개한 식에 직접 대입해도 9+6+1=16으로 같다.</p>
  <p>왜 2차 이하에서는 다른 답이 없을까? 같은 세 점을 지나는 두 식을 빼면 그 차이는 0·1·2에서 모두 0이다. 그런데 0이 아닌 2차 이하의 다항식은 서로 다른 근을 세 개 가질 수 없다. 따라서 두 식의 차이는 항상 0이고 두 식은 같다. 기저를 합쳐서 식이 존재함을 보였고, 근의 개수로 그 식이 하나뿐임을 확인했다.</p>
 </section>
 <section id="source" data-teach-level="6" className="space-y-5"><h2 className="text-2xl font-bold">9. DLMF의 보간식에 같은 세 점을 넣는다</h2>
  <ShortExplainer spec={SOURCE} />
  <p>NIST DLMF §3.3(i)는 n+1개의 점을 쓴다. 원문 표기대로 n=2, z₀·z₁·z₂=0·1·2, f₀·f₁·f₂=1·4·9로 놓는다. 그러면 식 3.3.2의 기저가 7절에서 구한 세 식과 일치한다. 식 3.3.1에 따라 더하면 똑같이 L(x)=x²+2x+1이 된다.</p>
  <p>원문은 실수와 복소수 표본을 다룬다. 서로 다른 표본 위치의 차이에는 역원이 있으므로 F₁₇에서도 같은 항등식을 쓸 수 있다. 이 계산은 유한체에서 따로 확인했다. 실수 함수의 미분을 이용한 근사 오차식까지 유한체에 적용하지는 않았다.</p>
  <div id="reference-dlmf-interpolation"><CitationBlock source="NIST DLMF §3.3(i), 식 3.3.1–3.3.3" citeKey={1} href="https://dlmf.nist.gov/3.3#i">원문에서 표본 수를 쓰는 법과 기저, 가중합, 표본 위치에 따른 곱을 확인하고 같은 세 점을 대입했다. 실수 근사 오차나 암호 프로토콜의 건전성을 다루려면 별도 전제가 필요하다.</CitationBlock></div>
 </section>
 <section id="usage" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">10. 표본 위치가 같으면 무게를 미리 구해 다시 쓴다</h2>
  <ShortExplainer spec={USAGE} />
  <p>표본 위치가 고정돼 있으면 새 입력이 들어올 때마다 기저의 분모를 다시 계산할 필요가 없다. 위치만으로 정해지는 무게 wᵢ를 미리 구해 두는 방식을 무게중심 보간(barycentric interpolation)이라고 한다. 위치 0·1·2의 무게는 각각 1/2, −1, 1/2이다. F₁₇에서는 9·16·9가 된다.</p>
  <ExplainedFormula question="모든 계수를 구하지 않고도 L(3)=16을 얻을 수 있을까?" idea="표본 위치의 차이를 곱한 뒤 그 곱의 역원을 저장한다. 새 입력이 들어오면 분자에 들어갈 합과 분모에 들어갈 합을 각각 구한다." formula={String.raw`w_i=\left(\prod_{j\ne i}(x_i-x_j)\right)^{-1},\qquad L(z)=\frac{\sum_i w_i y_i/(z-x_i)}{\sum_i w_i/(z-x_i)}`} annotatedFormula={String.raw`\begin{gathered}(w_0,w_1,w_2)=\underbrace{(9,16,9)}_{\text{위치로만 정해지는 무게}}\\D=\underbrace{3+8+9}_{\text{무게를 위치 차이로 나눈 합}}=3\\A=\underbrace{3\cdot1+8\cdot4+9\cdot9}_{\text{표본값도 곱한 합}}=14\\L(3)=\underbrace{14\cdot6}_{\text{D=3의 역원은 6}}=16\end{gathered}`} operations={[{expression:String.raw`w_i/(z-x_i)`,annotation:["z=3일 때 위치 차이 3·2·1의 역원은 각각 6·9·1이다.","각 역원에 무게를 곱하면 나머지는 3·8·9가 된다."]},{expression:String.raw`A D^{-1}`,annotation:["같은 체에서 분자의 합을 분모의 합으로 나눈다.","14×6=84의 나머지는 16이다."]}]} terms={[{symbol:"wᵢ",name:"미리 계산한 무게",description:"표본 위치만으로 정해진다. 표본값이 바뀌어도 위치가 같으면 다시 쓴다."},{symbol:"z",name:"새 입력",description:"이 예에서는 3이다. 입력이 표본 위치와 같을 때는 따로 처리한다."},{symbol:"D,A",name:"분모 합과 분자 합",description:"D는 무게를 위치 차이로 나눈 값의 합이다. A는 각 항에 표본값까지 곱한 합이다. 둘 다 mod17로 계산한다."}]} assumptions={["z가 표본 위치 xᵢ와 같으면 비율식을 생략하고 yᵢ를 바로 돌려준다.","나머지 경우에는 같은 체에서 모든 역원을 구한다."]} interpretation="기저를 모두 더하면 상수 1이므로 D=1/Z_H(z)이다. z가 표본 위치와 다르면 Z_H(z)≠0이어서 D도 0이 될 수 없다. 여기서는 유한체의 정확한 항등식을 쓴다. 실수의 반올림 오차는 별도 문제다." />
  <AlgorithmBlock title="세 표본의 위치를 고정하고 새 입력의 값을 구하는 순서" input={["위치[0,1,2], 값[1,4,9], 무게[9,16,9], 새 위치z, 같은 F17"]} steps={[{code:"if z == x[i]: return y[i]",note:"z=1이면 바로 4를 돌려준다. 0의 역원을 구할 필요가 없다."},{code:"t[i] = w[i] * inverse(z-x[i]) mod17",note:"z=3에서 각 항의 값은 [3,8,9]다."},{code:"A = sum(t[i]*y[i]) mod17; D = sum(t[i]) mod17",note:"분자는 14, 분모는 3이다."},{code:"return A * inverse(D) mod17",note:"3의 역원인 6을 곱해 16을 돌려준다."}]} output="표본 위치에서는 기록된 값이 나오고, 그 밖에서는 보간 다항식으로 계산한 값이 나온다." />
  <p>논문 식 (3.2)의 wⱼ에 위치 0·1·2를 넣으면 같은 무게 9·16·9를 얻는다. 식 (4.1)은 기저의 합이 1이라는 성질을 쓴다. 그 합은 모든 표본 위치에서 1이고 차수가 N−1 이하이므로 상수 1과 같다. 이 항등식으로 공통 곱 Z_H를 없앤 식 (4.2)에 z=3을 넣으면 앞서 구한 분자 14와 분모 3이 나온다.</p>
  <div id="paper-barycentric-interpolation"><CitationBlock source="Berrut & Trefethen (2004) · Barycentric Lagrange Interpolation" citeKey={2} href="https://people.maths.ox.ac.uk/trefethen/barycentric.pdf">원 논문의 고정 무게와 비율식을 같은 위치 0·1·2에 적용했다. 논문에서 다룬 실수 부동소수점 계산의 안정성이 유한체 구현의 보안이나 성능까지 보장하지는 않는다.</CitationBlock></div>
 </section>
 <section id="vanishing" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">11. 세 표본 위치에서 모두 0이 되는 식을 만든다</h2>
  <ShortExplainer spec={VANISHING} />
  <p>표본 위치 집합 H={"{0,1,2}"}에서 값이 모두 0이 되는 식은 Z_H(x)=x(x−1)(x−2)=x³−3x²+2x다. 이를 소멸 다항식이라고 한다. 입력이 0·1·2일 때는 인수 하나가 0이 되고, 입력이 3일 때는 식의 값이 6이다.</p>
  <ExplainedFormula question="여러 위치에서 C(h)=0인지 나눗셈 한 번으로 확인하려면 어떻게 할까?" idea="각 h에서 C의 값이 0이면 x−h는 C의 인수다. 서로 다른 위치에서 얻은 인수들은 서로소이므로 그 곱이 C를 나눈다. 반대로 그 곱이 C의 인수이면 각 위치를 대입했을 때 값이 0이 된다." formula={String.raw`Z_H(x)=\prod_{h\in H}(x-h),\quad [\forall h\in H:C(h)=0]\iff C=QZ_H`} annotatedFormula={String.raw`\begin{gathered}Z_H(x)=\underbrace{x(x-1)(x-2)}_{\text{세 위치마다 0인 인수}}\\C(x)=\underbrace{Z_H(x)(x+4)}_{\text{나눗셈 나머지 0}}\\C(3)=\underbrace{6\cdot7}_{\text{표본 밖의 값}}=8\pmod{17}\end{gathered}`} operations={[{expression:String.raw`C=QZ_H`,annotation:["다항식 나눗셈의 나머지가 0이다.","이 예에서 몫은 Q=x+4다."]},{expression:String.raw`C(h)=Q(h)Z_H(h)=0`,annotation:["H에 속하는 모든 h에서 Z_H(h)=0이다.","H 밖에서도 값이 0이라고 단정할 수는 없다."]}]} terms={[{symbol:"H",name:"검사할 위치 집합",description:"이 예에서는 서로 다른 위치 0·1·2가 들어 있다."},{symbol:"Z_H",name:"소멸 다항식",description:"각 위치를 근으로 갖는 인수들을 곱한 다항식이다."},{symbol:"C,Q",name:"조건식과 몫",description:"두 식은 같은 체의 다항식이다. C를 Z_H로 나눈 나머지를 확인한다."}]} assumptions={["H의 위치는 서로 다르고 모든 식은 같은 체의 다항식이다.","조건식의 차수나 사전 고정, 도전값 선택 같은 암호 전제는 별도로 확인한다."]} interpretation="C=Z_H(x)(x+4)의 값은 모든 표본 위치에서 0이지만 C(3)=8이다. C에 1을 더하면 표본 위치에서 값이 모두 1이 되므로 같은 나눗셈 조건을 만족하지 못한다." />
 </section>
 <section id="boundaries" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">12. 차수 제한을 풀면 같은 세 점을 지나는 식이 더 생긴다</h2>
  <SamePointsViz />
  <p>L에 Z_H를 더해도 0·1·2에서 얻는 값은 1·4·9로 같다. 하지만 입력 3에서는 L(3)+Z_H(3)=16+6의 나머지인 5가 나온다. 원래 값인 16과 다르다. 세 점으로 다항식이 하나로 정해지려면 2차 이하로 범위를 제한해야 한다.</p>
  <p>같은 위치를 두 번 적으면 어떻게 될까? (1,2)와 (1,3)은 같은 입력에 서로 다른 값을 요구하므로 한 함수로 두 조건을 만족시킬 수 없다. 같은 (1,2)를 반복하면 새 조건이 생기지 않고 기저의 분모도 0이 된다. 먼저 중복을 정리한 뒤 서로 다른 표본 위치의 수에 맞춰 차수 제한을 정한다.</p>
  <p>관측값 하나가 틀려도 보간으로 그 점까지 지나는 식을 구할 수 있다. 세 점을 모두 지나는지만 확인해서는 기록의 진위나 암호 증명의 건전성을 알 수 없다. 다항식 약속, 차수 제한, 무작위 도전값과 실패 확률은 <Link to="/cs/crypto/zk-theory">증명 프로토콜</Link>에서 함께 다룬다.</p>
 </section>
 <section id="release" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">13. 필요한 값과 표본 위치에 따라 계산 방법을 고른다</h2>
  <ShortExplainer spec={RELEASE} />
  <p>표본 위치가 제각각이고 식을 한 번만 복원한다면 기저를 직접 만드는 방법이 간단하다. 같은 위치를 두고 여러 번 값을 구한다면 무게를 미리 계산해 둔다. 그러면 새 입력마다 표본 수 N에 비례하는 횟수만큼 체 연산을 하면 된다. 무게를 직접 구할 때 드는 O(N²)의 준비 비용은 따로 센다.</p>
  <p>계수 전체를 직접 구하는 보간도 O(N²)에 구현할 수 있다. 표본 위치가 적절한 단위근이고 전체 계수와 전체 표본값을 반복해서 서로 바꾼다면 <Link to="/cs/crypto/fft">NTT·INTT</Link>의 O(N log N) 구조를 쓸 수 있다. 이 방법은 표본 위치의 규칙성을 이용해 같은 값을 구하거나 계수를 복원하는 시간을 줄인다.</p>
  <p>구현을 확인할 때는 입력이 표본 위치와 같은 경우와 표본 위치가 겹치는 경우를 살핀다. 역원과 값의 범위, 같은 체에서 계산했는지도 확인한다. 위 예에서는 정확한 정수 계산으로 기저를 직접 쓰는 방법과 무게를 쓰는 방법의 결과가 일치하는지 대조했다. 실제 증명 라이브러리의 실행·부채널·성능은 측정하지 않았다.</p>
  <ReviewPrompts questions={["새 입력이 1이면 무게로 비율을 계산하는 대신 어떤 값을 바로 돌려줄까? (답: 10절)","세 표본을 모두 지나는 L+Z_H에 입력 3을 넣으면 왜 16과 다른 5가 나올까? (답: 12절)","세 표본 위치에서 C의 값이 모두 0이면 입력 3에서도 0이라고 할 수 있을까? (답: 11절)"]}/>
 </section>
 </article>;}
