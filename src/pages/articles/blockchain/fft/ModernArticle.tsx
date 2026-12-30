import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW, BLACK_BOX, CASE, NEED, NAMES, DFT, BUTTERFLY, SOURCE, INTT, RELEASE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import FlowRail from "../../world-systems/FlowRail";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import ButterflyNetworkViz from "./viz/ButterflyNetworkViz";
import RootCycleViz from "./viz/RootCycleViz";
import FoldLengthViz from "./viz/FoldLengthViz";

export default function ModernNTT() { return <article className="space-y-14">
 <section id="overview" data-teach-level="S" className="space-y-5"><h2 className="text-2xl font-bold">1. 같은 식에 여러 값을 빠르게 대입하려면</h2>
  <ShortExplainer spec={OVERVIEW} />
  <p>f(x)=1+2x+3x²+4x³에 네 위치의 값을 하나씩 넣는다고 하자. 위치마다 네 항을 처음부터 계산하면 같은 계산을 여러 번 하게 된다. 위치를 잘 고르면 차수가 짝수인 항과 홀수인 항을 나눠 계산하고, 그 결과를 다른 위치에서도 쓸 수 있다.</p>
  <p>NTT는 한정된 수의 범위에서 식의 계수를 각 위치의 값으로 바꾸는 변환이다. 이때 위치는 일정한 규칙으로 고른다. 빠른 알고리즘을 쓰면 같은 값을 더 적은 연산으로 구한다. 이 예에서는 네 계수 1·2·3·4를 네 값 10·7·15·6으로 바꾼 뒤 다시 원래 계수를 찾는다.</p><ContentBoundary article="crypto-fft" />
 </section>
 <section id="black-box" data-teach-level="B" className="space-y-5"><h2 className="text-2xl font-bold">2. 계수를 입력하면 정해 둔 위치의 값이 차례로 나온다</h2>
  <ShortExplainer spec={BLACK_BOX} />
  <p>먼저 식의 계수와 계산 범위, 값을 구할 위치의 순서를 정한다. 식에 각 위치를 대입하고 그 결과를 차례로 적으면 출력의 각 칸이 채워진다. 이 값들을 같은 순서로 넣어 역변환하면 원래 계수 목록을 되찾는다.</p>
  <p>계수와 출력은 같은 식을 서로 다르게 나타낸다. 두 식에 같은 위치를 대입했다면 그 위치에서 나온 값끼리 곱할 수 있다. 곱한 값들을 다시 계수로 바꾸면 두 식의 곱을 얻는다. 단, 곱의 계수를 모두 담을 만큼 위치가 많아야 한다.</p>
 </section>
 <section id="case" data-teach-level="0" className="space-y-5"><h2 className="text-2xl font-bold">3. 네 계수로 식을 만들고 17로 나눈 나머지를 구한다</h2>
  <ShortExplainer spec={CASE} />
  <p>모든 계산에서 17로 나눈 나머지만 쓴다(가정). 계수 목록 [1,2,3,4]를 낮은 차수부터 읽으면 식은 f(x)=1+2x+3x²+4x³이다. 값을 구할 위치는 순서대로 1·4·16·13이다.</p>
  <p>1에서 시작해 4를 계속 곱하면 이 위치들이 차례로 나온다. 4²의 나머지는 16, 4³의 나머지는 13, 4⁴의 나머지는 1이다. 이 계산에서는 16과 −1이 같고 13과 −4도 같다. 따라서 1·4·−1·−4를 부호가 반대인 두 쌍으로 묶을 수 있다.</p>
  <p>직접 대입하면 f(1)=10, f(4)=313 mod17=7, f(−1)=−2 mod17=15, f(−4)=−215 mod17=6이다. 이 네 값으로 빠른 계산과 역변환의 결과를 검산한다.</p>
 </section>
 <section id="picture" data-teach-level="1" className="space-y-5"><h2 className="text-2xl font-bold">4. 짝수 차수와 홀수 차수로 나눠 두 쌍의 값을 구한다</h2>
  <FlowRail title="네 계수로 네 위치의 값을 구하는 순서" steps={[{actor:"계수",movement:"짝수 차수의 계수 1·3과 홀수 차수의 계수 2·4를 따로 모은다.",receives:"1+3z, 2+4z"},{actor:"두 식의 값",movement:"z=1과 z=−1을 두 식에 각각 대입한다.",receives:"짝수 차수 쪽은 4·15, 홀수 차수 쪽은 6·15"},{actor:"결합",movement:"홀수 차수 쪽의 값에 원래 위치를 곱한다. 이 값을 짝수 차수 쪽의 값에 더하고 뺀다.",receives:"원래 위치 순서로 10·7·15·6"}]} />
 </section>
 <section id="need" data-teach-level="2" className="space-y-5"><h2 className="text-2xl font-bold">5. 위치의 부호를 바꾸면 홀수 차수 항의 부호만 바뀐다</h2>
  <ShortExplainer spec={NEED} />
  <p>f(1)과 f(−1)을 비교하면 차이가 드러난다. 상수항과 x² 항의 값은 같고 x와 x³ 항의 부호만 바뀐다. 짝수 차수 항의 합 1+3=4와 홀수 차수 항의 합 2+4=6을 한 번씩 구하면 4+6=10과 4−6=15를 함께 얻는다.</p>
  <p>4와 −4도 제곱하면 둘 다 −1이다. 두 위치에서 짝수 차수 항의 값이 같으므로 한 번만 계산해도 된다. 네 위치를 아무렇게나 고르면 이런 규칙이 사라질 수 있다. 빠른 계산이 가능한 이유는 위치를 이렇게 짝지을 수 있기 때문이다.</p>
 </section>
 <section id="names" data-teach-level="3" className="space-y-5"><h2 className="text-2xl font-bold">6. 반복 주기가 위치를 정하고 알고리즘이 계산 순서를 정한다</h2>
  <ShortExplainer spec={NAMES} />
  <p>어떤 수 ω를 거듭 곱해 정확히 n번 만에 처음으로 1이 되면 ω를 원시 n차 단위근이라고 한다. 처음 돌아오기까지 곱한 횟수를 위수라고 한다. 이 예에서 ω=4의 위수는 4이고, 값을 구할 위치는 ω⁰·ω¹·ω²·ω³이다. 이때 계산에 쓰는 수의 범위와 연산 규칙을 합쳐 유한체 F₁₇이라고 한다.</p>
  <p>계수를 각 위치의 값으로 바꾸는 변환이 NTT다. 큰 변환 하나를 작은 변환 둘로 나눠 계산하는 방법이 radix-2 Cooley–Tukey 알고리즘이다. 두 중간값의 합과 차로 출력 두 개를 만드는 한 묶음의 계산을 버터플라이라고 한다.</p>
  <p>복소수 DFT도 비슷하게 나눠 계산하면 빨라진다. 여기서는 유한체에서 정확한 값을 구하고 다항식을 표현하는 방법을 다룬다. 신호의 주파수(Hz)와 복소수 위상은 <Link to="/cs/ai/fft">복소수 FFT 글</Link>에서 다룬다.</p>
 </section>
 <section id="dft" data-teach-level="4" className="space-y-5"><h2 className="text-2xl font-bold">7. 각 칸에는 같은 식에 서로 다른 위치를 대입한 값이 들어간다</h2>
  <ShortExplainer spec={DFT} />
  <ExplainedFormula question="두 번째 칸의 값 7은 어떻게 나올까?" idea="출력 인덱스 k가 평가 위치 ωᵏ를 정한다. 각 계수에 그 위치의 거듭제곱을 곱한 뒤 모두 더한다." formula={String.raw`y_k=\sum_{j=0}^{n-1}a_j\omega^{jk}`} annotatedFormula={String.raw`\begin{gathered}y_1=\underbrace{1+2\cdot4+3\cdot16+4\cdot13}_{\text{위치 4의 거듭제곱을 곱함}}\\=109\bmod17=7\end{gathered}`} operations={[{expression:String.raw`(1,4,16,13)\cdot(1,2,3,4)`,annotation:["행 벡터에는 위치 4의 0·1·2·3제곱을 차례로 적는다.","각 항을 같은 자리의 계수와 곱해 더한다."]}]} terms={[{symbol:"aⱼ",name:"j차 계수",description:"계수를 낮은 차수부터 [1,2,3,4]로 저장한다."},{symbol:"ω",name:"평가 위치를 만드는 값",description:"이 예에서는 4를 거듭 곱하면 네 번 만에 처음으로 1이 된다."},{symbol:"yₖ",name:"k번째 평가값",description:"식에 위치 ωᵏ를 대입한 값이다. 같은 번호의 계수 aₖ와 구분한다."},{symbol:"n",name:"변환 길이",description:"이 예에서는 서로 다른 네 위치를 쓴다."}]} assumptions={["ω의 위수는 정확히 n이고, 순방향 변환과 역변환에서 위치를 읽는 순서가 같아야 한다.","계수 목록의 길이를 n으로 맞추고 모든 연산을 같은 체에서 한다."]} interpretation="변환을 행렬로 나타내면 k행 j열의 값은 ω^(kj)이다. 평가 위치가 모두 다른 Vandermonde 행렬이므로 원래 계수를 되찾을 수 있다. 직접 계산할 때는 출력 하나마다 n개 항을 더한다." />
 </section>
 <section id="butterfly" data-teach-level="4" className="space-y-5"><h2 className="text-2xl font-bold">8. 한 쌍의 중간값으로 두 위치의 값을 구한다</h2>
  <ShortExplainer spec={BUTTERFLY} />
  <p>짝수 차수의 계수로 E(z)=1+3z를 만들고 홀수 차수의 계수로 O(z)=2+4z를 만든다. 그러면 f(x)=E(x²)+xO(x²)이다. 길이가 n일 때도 계수의 인덱스가 짝수인지 홀수인지에 따라 이렇게 나눌 수 있다.</p>
  <ExplainedFormula question="위치 4와 −4에서 함께 쓸 수 있는 중간값은 무엇일까?" idea="두 위치를 제곱한 값이 같으므로 E와 O의 값은 한 번씩만 구하면 된다. 홀수 차수 쪽에 곱하는 값은 두 위치에서 부호가 반대다. 한쪽에서는 더하고 다른 쪽에서는 빼면 두 값을 함께 얻는다." formula={String.raw`y_k=E_k+\omega^kO_k,\qquad y_{k+n/2}=E_k-\omega^kO_k`} annotatedFormula={String.raw`\begin{gathered}E(-1)=15,\quad O(-1)=15\\t=\underbrace{4\cdot15\bmod17}_{\text{홀수 부분의 배율 적용}}=9\\y_1=15+9=7\pmod{17}\\y_3=15-9=6\end{gathered}`} operations={[{expression:String.raw`t=\omega^kO_k`,annotation:["홀수 차수 항에서 묶어 냈던 x를 다시 곱한다.","이때 곱하는 배율을 twiddle factor라고 한다."]},{expression:String.raw`E_k+t,\quad E_k-t`,annotation:["같은 중간값으로 원래 위치의 값과 부호가 반대인 위치의 값을 함께 구한다."]}]} terms={[{symbol:"Eₖ, Oₖ",name:"길이를 절반으로 줄인 두 변환의 결과",description:"ω²의 거듭제곱을 E와 O에 각각 대입한다."},{symbol:"t",name:"배율을 곱한 홀수 부분",description:"이 예에서 k=1이면 4×15 mod17=9이다."}]} assumptions={["n은 짝수이고 ω의 위수는 정확히 n이다. 이때 ω^(n/2)=−1이다.","끝까지 두 갈래로 나누는 radix-2는 n이 2의 거듭제곱일 때 쓴다."]} interpretation="ω²의 위수는 n/2이므로 길이를 반으로 줄인 뒤에도 같은 종류의 변환을 쓸 수 있다. 짝수 길이의 원시 단위근이 있는 체에서는 특성이 2가 아니므로 1과 −1이 서로 다르다." />
 </section>
 <section id="trace" data-teach-level="5" className="space-y-5"><h2 className="text-2xl font-bold">9. 네 계수를 나눠 계산하고 직접 대입한 값과 비교한다</h2>
  <ButterflyNetworkViz />
  <AlgorithmBlock title="F₁₇에서 길이 4인 변환을 끝까지 계산하기" input={["계수 [1,2,3,4], 원시 단위근 4, 출력 위치 순서 [1,4,16,13]"]} steps={[{code:"even=[1,3]; odd=[2,4]",note:"차수가 짝수인 항과 홀수인 항의 계수를 나눈다. 작은 변환에 쓸 근은 4²=16이다."},{code:"E=[1+3,1-3]=[4,15]; O=[2+4,2-4]=[6,15]",note:"길이 2인 두 변환에서 각각 합과 차를 구한다."},{code:"k=0: t=1*6; y[0]=4+t=10; y[2]=4-t=15",note:"위치 1과 −1의 값을 구한다."},{code:"k=1: t=4*15 mod17=9; y[1]=15+t=7; y[3]=15-t=6",note:"위치 4와 −4의 값을 구한다."}]} output="[10,7,15,6]. 3절에서 각 위치를 직접 대입한 결과와 같다." />
  <p>길이 2인 두 변환에서 버터플라이를 한 번씩 쓰고 마지막에 두 번 더 쓰므로 모두 네 번이다. 길이가 n이면 한 단계에 버터플라이가 n/2개씩 있고 모두 log₂n단계를 거친다. 길이 8에서는 단계마다 네 번씩 세 단계에 걸쳐 모두 12번 계산한다.</p>
  <p>따라서 T(n)=2T(n/2)+O(n)=O(n log n)이다. 버터플라이 횟수만으로 실제 곱셈 명령 수를 알 수는 없다. 구현에 따라 배율이 1일 때 곱셈을 생략하거나 여러 단계를 합치기도 한다.</p>
 </section>
 <section id="source" data-teach-level="6" className="space-y-5"><h2 className="text-2xl font-bold">10. 원 논문의 합과 보조 배열에 같은 수를 넣는다</h2>
  <ShortExplainer spec={SOURCE} />
  <p>Pollard의 1971년 논문에서 식 (1)은 Aᵢ=Σaⱼrⁱʲ이다. 길이 d에 4, 근 r에 4, 계수 a에 [1,2,3,4]를 넣으면 앞에서 구한 [10,7,15,6]이 나온다. 원문에 나오는 체 GF(pⁿ)에서 이 예는 p=17, n=1에 해당한다. 원문의 n은 확장 차수를 뜻하고 이 글의 n은 변환 길이를 뜻한다.</p>
  <p>원문 식 (2)~(3)에서는 d′d=pⁿ−1을 만족하는 d′를 구해 역변환의 합에 −d′를 곱한다. 이 예에서는 d′=4이므로 −d′=−4 mod17=13이다. 이 값이 변환 길이 4의 역원이다. d′를 그대로 곱하면 부호가 반대로 나온다.</p>
  <div id="paper-pollard-ntt"><CitationBlock source="Pollard (1971) · 식 (1)–(3), §2" citeKey={1} href="https://doi.org/10.1090/S0025-5718-1971-0301966-0">F₁₇의 같은 예로 순방향 변환의 합과 역변환의 배율을 확인했다. 원문에서 어떤 기호가 변환 길이와 체의 크기를 뜻하는지 구분해 대입했다.</CitationBlock></div>
  <p>Cooley–Tukey의 1965년 논문 식 (3), (6), (7)에서는 길이를 N=r₁r₂로 나타낸다. 부분합을 보조 배열 A₁에 저장했다가 다시 합친다. N=4와 r₁=r₂=2를 넣으면 입력 인덱스 k=2k₁+k₀에서 k₀가 짝수와 홀수를 가른다.</p>
  <p>유한체의 근 4를 써서 같은 순서로 계산하면 A₁의 두 행은 [4,6]과 [15,15]이다. 원문 식 (7)에 따라 첫 행에서 10·15를 얻고, 둘째 행에서는 배율 4를 써서 7·6을 얻는다. 원래 출력 인덱스 순서로 놓으면 [10,7,15,6]이다. 원문은 복소수로 계산한다. 유한체에서도 같은 방식으로 나눌 수 있는 조건은 Pollard가 쓴 원시 단위근과 역원에서 확인한다.</p>
  <div id="paper-cooley-tukey"><CitationBlock source="Cooley & Tukey (1965) · pp. 297–298, 식 (3), (6)–(7)" citeKey={2} href="https://doi.org/10.1090/S0025-5718-1965-0178586-1">원문의 보조 배열에 짝수 차수 쪽과 홀수 차수 쪽의 계산 결과를 넣었다. 원문에 나온 복소수 연산 횟수로 오늘날 유한체 커널의 명령 수나 실행 시간을 판단할 수는 없다.</CitationBlock></div>
 </section>
 <section id="unit-root" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">11. 변환 길이와 같은 주기의 근이 체 안에 있어야 한다</h2>
  <RootCycleViz />
  <p>F₁₇에서 0이 아닌 값은 16개다. 이 곱셈군의 부분군 크기는 16의 약수이므로 평가 위치가 반복되는 주기도 16의 약수여야 한다. 4번 만에 처음으로 돌아오는 근 4를 길이 8에 쓰면 같은 위치가 두 번씩 나와 여덟 계수를 구별할 수 없다.</p>
  <ExplainedFormula question="길이 8인 변환에는 어떤 근을 쓸 수 있을까?" idea="생성원을 거듭 곱하면 0이 아닌 값이 모두 한 번씩 나온다. 이 순서에서 일정한 간격으로 값을 고르면 더 짧은 주기를 만들 수 있다." formula={String.raw`n\mid(p-1),\qquad\omega=g^{(p-1)/n}`} annotatedFormula={String.raw`\begin{gathered}p=17,\quad g=3,\quad n=8\\\omega=3^{16/8}=9\\9^4=16\ne1,\quad9^8=1\end{gathered}`} operations={[{expression:String.raw`1,9,13,15,16,8,4,2`,annotation:["9를 거듭 곱하면 이 여덟 위치를 차례로 거쳐 1로 돌아온다.","4제곱이 1이 아니므로 위수가 8의 더 작은 약수일 수 없다."]}]} terms={[{symbol:"g",name:"전체 곱셈군의 생성원",description:"이 예에서 3의 위수는 16이다."},{symbol:"ω",name:"선택한 길이의 근",description:"길이 8에 쓰는 근은 9다. 앞에서 길이 4에 쓴 근은 4였다."},{symbol:"s",name:"인수 2가 들어가는 횟수",description:"p−1=2ˢq에서 q가 홀수일 때 s를 2-adicity라고 한다."}]} assumptions={["p는 소수이고 g의 위수는 p−1이어야 한다.","길이는 p−1의 약수여야 하며, 실제 구현도 그 길이의 변환을 지원해야 한다."]} interpretation="17−1=16=2⁴이므로 F₁₇의 2-adicity는 4다. 이 체의 곱셈 부분군을 쓰는 radix-2 변환에서 가능한 최대 길이는 16이다. 4²=16, 4⁴=1에서 확인한 주기는 4라서 길이 8에는 이 근을 쓸 수 없다." />
  <p>생성원 g의 위수가 p−1일 때 g^((p−1)/n)을 d번 곱해 1이 되려면 p−1이 d(p−1)/n의 약수여야 한다. 이 조건을 만족하는 가장 작은 양의 d가 n이므로 위수도 n이다. 일반 유한체 Fq에서는 이 조건에서 p−1을 q−1로 바꾼다.</p>
 </section>
 <section id="intt" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">12. 근의 역원으로 변환한 뒤 길이의 역원을 곱한다</h2>
  <ShortExplainer spec={INTT} />
  <p>4의 역원은 13이다. 출력 [10,7,15,6]을 근 13으로 다시 변환하면 [4,8,12,16]이 나온다. 각 값이 원래 계수의 네 배이므로 길이 4의 역원 13을 곱하면 [1,2,3,4]를 되찾는다. 여기서는 근과 길이가 모두 4라서 두 역원이 같지만, 일반적으로는 서로 다르다.</p>
  <ExplainedFormula question="근의 역원을 쓰면 왜 원하는 계수만 남을까?" idea="다른 계수에 곱한 배율은 단위근의 한 주기에 걸쳐 더하면 0이 된다. 찾는 계수에 곱한 배율은 모두 1이므로 합이 n이다. 마지막에 길이의 역원을 곱하면 이 계수의 원래 값이 남는다." formula={String.raw`a_j=n^{-1}\sum_{k=0}^{n-1}y_k\omega^{-jk}`} annotatedFormula={String.raw`\begin{gathered}\mathrm{NTT}_{13}(10,7,15,6)\\=\underbrace{(4,8,12,16)}_{\text{원래 계수의 네 배}}\\13\cdot(4,8,12,16)\\=(1,2,3,4)\pmod{17}\end{gathered}`} operations={[{expression:String.raw`\begin{gathered}1+4+16+13=34\\=0\pmod{17}\end{gathered}`,annotation:["서로 다른 계수 사이의 배율을 더하면 0이 되는 예다."]},{expression:String.raw`1+1+1+1=4`,annotation:["같은 계수에서는 배율의 합이 길이 4와 같다.","4×13 mod17=1이므로 마지막에 13을 곱한다."]}]} terms={[{symbol:"ω⁻¹",name:"근의 역원",description:"같은 평가 위치를 반대 순서로 돈다."},{symbol:"n⁻¹",name:"길이의 역원",description:"체 안에서 이 값을 곱해 n배가 된 값을 되돌린다. 실수의 나눗셈과는 다르다."}]} assumptions={["체의 특성이 n의 약수가 아니므로 n의 역원이 있다.","평가값은 순방향 변환에서 정한 평가점 순서대로 넣어야 한다."]} interpretation="i≠j이면 z=ω^(i−j)는 1과 다르고 zⁿ=1이다. (z−1)(1+z+…+zⁿ⁻¹)=zⁿ−1=0에서 양변에 z−1의 역원을 곱하면 합은 0이다. i=j이면 각 항이 1이므로 합은 n이다." />
  <p>메모리에 값을 놓는 순서도 맞아야 한다. 반복형 radix-2 구현 중에는 입력 인덱스의 이진 자릿수를 뒤집어 [0,2,1,3] 순서로 놓는 방식이 있다. 이때 계수 배열은 [1,3,2,4], 첫 단계 결과는 [4,15,6,15], 둘째 단계 결과는 [10,7,15,6]이다. 구현에 따라 순방향 출력이 뒤집힌 순서로 남기도 한다. 그래서 근의 부호와 배열 순서, 정규화 시점을 함께 정한다.</p>
 </section>
 <section id="zk-usage" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">13. 곱의 계수를 담을 길이를 정하고 같은 위치의 값끼리 곱한다</h2>
  <FoldLengthViz />
  <p>A=1+x²와 B=1+x를 곱하면 1+x+x²+x³이다. 곱의 계수가 네 개이므로 두 입력을 길이 4로 맞춰 [1,0,1,0]과 [1,1,0,0]으로 적는다. 두 입력을 모두 근 4로 변환하면 각각 [2,0,2,0]과 [2,5,0,14]가 나온다.</p>
  <ExplainedFormula question="평가값끼리 곱한 뒤 곱의 계수를 어떻게 구할까?" idea="같은 위치에서 구한 두 평가값을 곱하면 그 위치에서 A(x)B(x)의 값이 나온다. 위치가 충분히 많으면 역변환으로 곱의 계수를 구할 수 있다." formula={String.raw`n\ge L_A+L_B-1,\qquad c=\mathrm{INTT}(\mathrm{NTT}(a)\odot\mathrm{NTT}(b))`} annotatedFormula={String.raw`\begin{gathered}(2,0,2,0)\odot(2,5,0,14)\\=\underbrace{(4,0,0,0)}_{\text{같은 위치의 값끼리 곱함}}\\\mathrm{INTT}(4,0,0,0)\\=\underbrace{(1,1,1,1)}_{\text{곱의 네 계수}}\end{gathered}`} operations={[{expression:String.raw`L_A+L_B-1=3+2-1=4`,annotation:["곱의 최고차수는 2+1=3이므로 계수가 네 개 필요하다.","체에서 쓸 수 있는 길이 중 곱의 계수를 모두 담을 수 있는 길이를 고른다."]}]} terms={[{symbol:"L_A, L_B",name:"입력 계수 개수",description:"이 예에서 두 입력의 원래 길이는 3과 2다."},{symbol:"⊙",name:"위치별 곱",description:"같은 근을 써서 같은 순서로 구한 평가값끼리 곱한다."}]} assumptions={["두 입력의 변환과 역변환에서 체와 근, 배열 순서, 정규화 규칙을 일치시킨다.","곱의 계수가 모두 들어갈 만큼 길어야 하고, 그 길이를 위수로 갖는 근이 체 안에 있어야 한다."]} interpretation="Pollard도 §3(i)에서 두 다항식의 차수를 더한 값보다 큰 변환 길이를 고르고 남은 계수 자리를 0으로 채운다. 식 (4)~(5)의 위치별 곱은 일반적으로 순환 곱이다. 길이가 충분하면 원하는 다항식의 곱과 같아진다." />
  <p>같은 F₁₇에서 길이 2를 택해 위치 1·−1만 쓰면 A의 값은 [2,2], B의 값은 [2,0]이다. 곱 [4,0]을 역변환하면 [2,2], 즉 2+2x가 된다. 두 위치에서는 모두 x²=1이므로 x² 항은 상수항에, x³ 항은 x 항에 합쳐진다. 계산을 빨리 해도 이미 합쳐진 계수는 다시 구별할 수 없다.</p>
  <p>길이 3을 가정하고 x³=1로 놓아 식만 줄여 볼 수도 있다. 같은 곱을 이렇게 정리하면 2+x+x²가 된다. 다만 3은 16의 약수가 아니므로 F₁₇에는 필요한 원시 3차 단위근이 없다. 따라서 이 나머지 식을 F₁₇에서 길이 3인 NTT를 실행한 결과로 해석하면 안 된다.</p>
  <p>계산이 정확하다는 말은 체 안에서 성립한다. 정수 8×3=24를 mod17로 계산한 값은 7이므로 원래 정수 24와 다르다. 정수 곱까지 복원하려면 결과 계수의 절댓값 상한을 알아야 한다. 그에 맞춰 충분히 큰 소수를 쓰거나 여러 소수에 <Link to="/cs/crypto/crt">중국인의 나머지 정리</Link>를 적용한다. Pollard는 §3(ii)에서 이 범위를 따로 다룬다.</p>
 </section>
 <section id="release" data-teach-level="7" className="space-y-5"><h2 className="text-2xl font-bold">14. 결과를 검산한 뒤 전체 처리 시간을 비교한다</h2>
  <ShortExplainer spec={RELEASE} />
  <p>입력이 작으면 모든 위치에 직접 대입한 값과 빠른 변환의 결과를 비교한다. 역변환으로 원래 계수를 되찾는지 확인하고, 다항식의 곱은 계수끼리 직접 곱한 결과와 대조한다. 단위근의 위수나 입력 길이, 배열 순서, 정규화가 잘못된 경우도 함께 점검한다.</p>
  <p>증명 시스템에서는 계수와 평가값 사이를 오가며 몫을 계산하거나 더 큰 도메인에서 값을 구한다. 도메인을 hH로 옮겨 평가할 때는 f(hx)의 계수 aⱼhʲ를 변환할 수 있다. h는 0이 아니어야 하며, 평가값을 다시 계수로 바꿀 때 이 배율을 되돌려야 한다.</p>
  <p>처리 시간은 변환 횟수와 데이터 재배열 횟수에 따라 달라진다. 배율 표를 읽고 메모리에 접근하거나 CPU와 GPU 사이에서 데이터를 옮기는 데도 시간이 든다. 입력과 체, 길이, 방향, 묶음 크기를 같게 맞추고 계산 커널 시간과 전체 요청 시간을 따로 잰다. 특정 프로버에서 측정한 시간 비율이나 속도를 다른 경우에 그대로 적용할 수는 없다.</p>
  <p>여기서 다룬 작은 예는 정수의 나머지 연산으로 직접 변환과 빠른 변환, 역변환과 곱셈을 검산한 것이다. 현대 암호 라이브러리나 GPU 커널을 실행해 성능을 측정하지는 않았다.</p>
  <ReviewPrompts questions={["근 4를 길이 8에 그대로 쓰면 위치 목록이 어떻게 달라지고, 계수를 복원할 때 어떤 문제가 생길까? (답: 11절)","역변환에서 근만 13으로 바꾸고 마지막 배율 13을 빠뜨리면 어떤 계수 목록이 나올까? (답: 12절)","A=1+x²와 B=1+x를 길이 2에서 곱하면 왜 2+2x가 될까? 길이 4에서는 무엇이 달라질까? (답: 13절)"]} />
 </section>
 </article>; }
