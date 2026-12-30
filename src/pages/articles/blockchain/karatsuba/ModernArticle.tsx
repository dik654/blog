import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW, BLACK_BOX, CASE, NEED, NAMES, NAIVE_MUL, KARATSUBA_TRICK, SOURCE, BOUNDARIES, RELEASE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import ModernKaratsubaViz from "./viz/ModernKaratsubaViz";
import CarryRegroupViz from "./viz/CarryRegroupViz";
import LimbCombineViz from "./viz/LimbCombineViz";
import RecursionLevelsViz from "./viz/RecursionLevelsViz";
import CrossoverRatioViz from "./viz/CrossoverRatioViz";
import { codeRefs, fileTrees } from "./codeRefs";

export default function ModernKaratsubaArticle() {
 const sidebar=useCodeSidebar();
 return <article className="space-y-14">
<section id="overview" data-teach-level="S" className="space-y-5">
<h2 className="text-2xl font-bold">1. 큰 곱셈 하나를 작은 곱셈 세 번으로 바꾼다</h2>
<ShortExplainer spec={OVERVIEW} />
<p>1234와 5678을 두 자리씩 나누면 각각 12와 34, 56과 78이 된다. 앞뒤 조각을 짝지어 네 번 곱하면 답을 구할 수 있다. 그런데 같은 네 조각으로 세 번만 곱해도 답은 7,006,652로 같다.</p>
<p>어떻게 곱셈을 한 번 줄일 수 있을까? 먼저 손으로 계산하고, 같은 방식으로 수를 계속 나눌 때 계산량이 어떻게 늘어나는지 살펴본다. 이어서 GNU MP 소스 코드에서 자릿값을 배열에 담고 부호와 올림을 처리하는 과정을 확인한다.</p>
<ContentBoundary article="karatsuba" />
</section>
<section id="black-box" data-teach-level="B" className="space-y-5">
<h2 className="text-2xl font-bold">2. 두 수를 앞뒤로 나눠 곱하고 자리에 맞춰 더한다</h2>
<ShortExplainer spec={BLACK_BOX} />
<p>입력은 0 이상의 정수 두 개이고, 구할 값은 두 수의 정확한 곱이다. 소수로 근삿값을 구하거나 나머지만 남기지 않는다. 두 수를 각각 자릿수에 따라 나눠 곱한 다음, 각 곱을 원래 자리에 맞춰 더한다.</p>
<p>음수가 있으면 부호를 따로 정하고 절댓값끼리 곱하면 된다. 여기서는 입력이 모두 0 이상이라고 가정한다. 계산 도중 자릿수가 늘어날 때도 올림을 버리지 않도록 중간값을 저장할 자리를 충분히 둔다.</p>
</section>
<section id="case" data-teach-level="0" className="space-y-5">
<h2 className="text-2xl font-bold">3. 먼저 네 번 곱해 답을 확인한다</h2>
<ShortExplainer spec={CASE} />
<p>두 자리씩 묶기 위해 수를 나누는 기준을 100으로 잡는다(가정). 그러면 1234=12×100+34이고 5678=56×100+78이다. 앞쪽끼리 곱하면 12×56=672, 뒤쪽끼리 곱하면 34×78=2652다. 앞뒤를 엇갈려 곱한 두 값은 12×78=936과 34×56=1904다.</p>
<p>높은 자리끼리 곱한 672에는 100을 두 번 곱한다. 엇갈려 곱한 두 값의 합 936+1904=2840에는 100을 한 번 곱한다. 낮은 자리끼리 곱한 2652는 그대로 더한다. 네 곱을 이렇게 합치면 6,720,000+284,000+2652=7,006,652다.</p>
<p>곱셈 횟수를 줄여도 각 조각이 차지하는 자리와 최종 답은 같아야 한다. 여기서 2652는 두 자리로 나타낼 수 있는 최댓값 99보다 크다. 한 묶음에 들어가는 값만 남기면 올림을 잃는다.</p>
</section>
<section id="picture" data-teach-level="1" className="space-y-5">
<h2 className="text-2xl font-bold">4. 가운데에 들어갈 두 곱의 합을 한 번에 구한다</h2>
<ModernKaratsubaViz />
<p>높은 자리끼리 곱한 672와 낮은 자리끼리 곱한 2652는 그대로 쓴다. 이제 12와 34를 더한 46에 56과 78을 더한 134를 곱한다. 그 결과인 6164에는 앞서 구한 두 곱도 들어 있다. 이 둘을 빼면 가운데에 들어갈 2840만 남는다.</p>
</section>
<section id="need" data-teach-level="2" className="space-y-5">
<h2 className="text-2xl font-bold">5. 덧셈이 늘어도 곱셈을 줄이면 유리할 수 있다</h2>
<ShortExplainer spec={NEED} />
<p>두 수를 한 자리씩 짝지어 곱할 때 두 수의 자릿수가 각각 두 배로 늘면 곱할 쌍은 네 배로 늘어난다. 그래서 큰 정수끼리 곱할수록 작은 곱셈이 많이 필요하다. 반면 덧셈과 뺄셈은 각 자리를 한 번씩 훑으면 된다.</p>
<p>큰 곱셈 한 번을 덧셈과 뺄셈 몇 번으로 바꾸면 계산 시간이 줄어들 수 있다. 다만 입력이 작으면 함수를 더 호출하고 임시 공간을 마련하는 시간이 곱셈에서 아낀 시간보다 길 수 있다.</p>
</section>
<section id="names" data-teach-level="3" className="space-y-5">
<h2 className="text-2xl font-bold">6. 수를 나누는 기준과 각 조각을 기호로 나타낸다</h2>
<ShortExplainer spec={NAMES} />
<p>앞뒤 조각을 짝지어 네 번 곱하는 방식을 학교식 곱셈이라고 한다. 높은 조각과 낮은 조각을 엇갈려 곱한 두 항을 교차항이라고 한다. 앞에서 구한 두 교차항의 합은 2840이다. 이미 구한 곱을 다시 써서 세 번만 곱하는 방법이 카라추바(Karatsuba) 곱셈이다.</p>
<p>수를 나누는 기준을 B로 쓰고 높은 조각에는 아래첨자 1, 낮은 조각에는 0을 붙인다. 여기서는 x₁=12, x₀=34, y₁=56, y₀=78이고 B=100이다. 작은 곱에도 같은 분할을 되풀이하는 과정을 재귀라고 한다.</p>
<p>큰 정수를 다루는 라이브러리는 보통 2의 거듭제곱을 한 자리의 크기로 쓴다. 컴퓨터가 한 번에 다루는 이 자리 단위를 림(limb)이라고 부른다. 입력이 충분히 작아지면 재귀를 멈추고 기본 곱셈을 쓴다. 이때 두 방법을 바꾸는 기준이 임계값(cutoff)이다.</p>
</section>
<section id="naive-mul" data-teach-level="4" className="space-y-5">
<h2 className="text-2xl font-bold">7. 분배법칙으로 네 곱이 들어갈 자리를 찾는다</h2>
<ShortExplainer spec={NAIVE_MUL} />
<ExplainedFormula question="각 곱에 100을 몇 번 곱해야 할까?" idea="높은 조각을 한 번 고를 때마다 B가 하나씩 붙는다. 두 수에서 모두 높은 조각을 고르면 B²이 붙고, 한쪽에서만 고른 두 항에는 각각 B가 붙는다."
formula={String.raw`\begin{aligned}x&=x_1B+x_0\\y&=y_1B+y_0\\xy&=x_1y_1B^2\\&\quad +(x_1y_0+x_0y_1)B+x_0y_0\end{aligned}`}
annotatedFormula={String.raw`\begin{gathered}\underbrace{672\cdot100^2}_{\text{높은 곱의 위치}}\\+\underbrace{(936+1904)\cdot100}_{\text{두 교차항의 위치}}\\+\underbrace{2652}_{\text{낮은 곱의 위치}}\end{gathered}`}
operations={[{expression:"x_1y_0+x_0y_1",annotation:["12×78과 34×56을 더하면 2840이다.","두 항을 먼저 더한 뒤 공통으로 붙는 B를 한 번 곱한다."]}]}
terms={[{symbol:"B",name:"분할 기준",description:"여기서는 100이다. 낮은 조각의 값은 0 이상 B 미만이다."},{symbol:"x₁·y₁",name:"높은 곱",description:"12×56=672다. 최종 값에 더할 때는 B²을 곱한다."},{symbol:"x₀·y₀",name:"낮은 곱",description:"34×78=2652다. 곱한 값은 B보다 클 수 있다."}]}
assumptions={["정수로 정확히 계산하고, 자리를 옮기거나 더할 때 올림을 버리지 않는다.","두 입력을 각각 크기가 비슷한 두 조각으로 나눈다."]}
interpretation="곱셈 네 번 중 가운데 두 번의 결과는 합만 있으면 된다. 두 값을 따로 저장할 필요가 없다." />
</section>
<section id="karatsuba-trick" data-teach-level="5" className="space-y-5">
<h2 className="text-2xl font-bold">8. 두 합을 곱한 값에서 이미 구한 두 곱을 뺀다</h2>
<ShortExplainer spec={KARATSUBA_TRICK} />
<ExplainedFormula question="46×134에서 무엇을 빼면 2840이 남을까?" idea="두 합을 곱해 펼치면 원래 네 곱이 모두 나온다. 이미 구한 높은 곱과 낮은 곱을 빼면 두 교차항의 합을 얻는다."
formula={String.raw`\begin{aligned}z_0&=x_0y_0,\quad z_2=x_1y_1\\s&=(x_0+x_1)(y_0+y_1)\\z_1&=s-z_0-z_2\\xy&=z_2B^2+z_1B+z_0\end{aligned}`}
annotatedFormula={String.raw`\begin{aligned}s&=46\cdot134=6164\\z_1&=6164-2652-672\\&=2840\end{aligned}`}
operations={[{expression:"s=z_0+z_2+x_0y_1+x_1y_0",annotation:["분배법칙으로 두 합의 곱을 전개한다.","z₀와 z₂를 빼면 두 교차항만 남는다."]}]}
terms={[{symbol:"z₀",name:"낮은 곱",description:"앞에서 구한 2652를 다시 쓴다."},{symbol:"z₂",name:"높은 곱",description:"앞에서 구한 672를 다시 쓴다."},{symbol:"s",name:"합의 곱",description:"세 번째로 곱해 얻은 6164다."},{symbol:"z₁",name:"교차항의 합",description:"두 교차항을 따로 곱하지 않고 뺄셈으로 얻은 2840이다."}]}
assumptions={["합의 자릿수가 하나 늘어날 수 있으므로 134의 세 자리를 모두 저장한다.","각 조각이 0 이상이면 교차항도 0 이상이다. 중간값의 부호와 올림은 따로 처리한다."]}
interpretation="이 등식은 정수의 크기에 관계없이 성립한다. 다만 덧셈과 뺄셈, 자리 이동까지 포함하면 실행 시간이 줄지 않을 수도 있다." />
</section>
<section id="trace" data-teach-level="5" className="space-y-5">
<h2 className="text-2xl font-bold">9. 세 번 곱한 뒤 자리를 맞추고 올림을 처리한다</h2>
<CarryRegroupViz />
<AlgorithmBlock title="1234×5678의 손계산 절차" input={["x=1234, y=5678, B=100"]} steps={[
{code:"split: x1=12, x0=34; y1=56, y0=78",note:"낮은 두 자리와 나머지 자리를 나눈다."},
{code:"z2=12*56=672; z0=34*78=2652",note:"높은 곱과 낮은 곱을 한 번씩 구한다."},
{code:"s=(12+34)*(56+78)=46*134=6164",note:"세 번째로 곱할 때는 덧셈에서 생긴 올림까지 포함한다."},
{code:"z1=6164-672-2652=2840",note:"같은 자리에 들어갈 두 교차항의 합을 구한다."},
{code:"result=672*10000+2840*100+2652=7006652",note:"각 값의 자리를 맞추고 올림까지 더한다."}
]} output="7,006,652. 네 번 곱해 구한 답과 같다." />
<p>100진법으로 두 자리씩 묶으면 올림이 어디로 가는지 보인다. 2652에서 끝의 52를 남기고 26을 가운데로 올린다. 가운데는 2840+26=2866이므로 66을 남기고 28을 위로 올린다. 위쪽의 672+28=700을 다시 나누면 7과 00이다. 높은 자리부터 7 | 00 | 66 | 52를 읽으면 앞에서 구한 답과 같다.</p>
<p>56+78=134에서 백의 자리를 버리고 34만 남기면 어떻게 될까? 세 번째 곱은 46×34=1564가 된다. 두 교차항의 합을 구하면 1564−672−2652=−1760이 나오고, 최종 값도 6,546,652로 달라진다. 음수가 나온 까닭은 중간 합의 올림을 버렸기 때문이다.</p>
</section>
<section id="source" data-teach-level="6" className="space-y-5">
<h2 className="text-2xl font-bold">10. GMP는 두 합을 곱하는 대신 두 차를 곱한다</h2>
<ShortExplainer spec={SOURCE} />
<p>GNU MP 6.3.0 공식 문서에서는 각 수의 두 조각을 빼고, 그렇게 구한 두 차를 곱한다. d=(x₁−x₀)(y₁−y₀)를 전개하면 z₂+z₀−z₁이다. 따라서 두 교차항의 합은 z₁=z₂+z₀−d로 구한다. 이 방법도 작은 곱셈이 세 번 필요하다.</p>
<ExplainedFormula question="두 차를 곱해도 가운데 항이 같을까?" idea="두 차의 곱을 펼치면 두 교차항 앞에 마이너스가 붙는다. 높은 곱과 낮은 곱을 더한 뒤 두 차의 곱을 빼면 두 교차항의 합만 남는다."
formula={String.raw`\begin{gathered}d=(x_1-x_0)(y_1-y_0)\\xy=(B^2+B)z_2-Bd+(B+1)z_0\end{gathered}`}
annotatedFormula={String.raw`\begin{aligned}d&=(-22)(-22)=484\\z_1&=672+2652-484\\&=2840\end{aligned}`}
operations={[{expression:"(B^2+B)z_2-Bd+(B+1)z_0",annotation:["B²z₂+B(z₂+z₀−d)+z₀로 묶으면 앞에서 자리를 맞춰 더한 식과 같다.","B=100을 대입하면 이번에도 7,006,652가 나온다."]}]}
terms={[{symbol:"d",name:"두 차의 곱",description:"두 차의 부호가 서로 달라도 곱의 부호를 알면 각 항을 합칠 수 있다."},{symbol:"|x₁−x₀|",name:"저장할 차의 크기",description:"두 조각이 모두 B 미만이면 차의 절댓값도 B 미만이다."}]}
assumptions={["공식 문서에서 한 limb의 기준 B는 2의 거듭제곱이다. 위의 B=100은 같은 등식에 십진수 예를 넣은 경우다.","차의 절댓값을 저장해 두고 두 차를 곱한 값의 부호에 따라 더하거나 뺀다."]}
interpretation="두 조각의 합 134는 B=100을 넘지만 차의 절댓값 22는 그보다 작다. GMP는 이 차이를 이용해 중간에 곱할 수가 한 자리 더 길어지는 부담을 줄인다." />
<p>두 차의 곱이 음수이면 그 절댓값을 더한다. 예를 들어 두 번째 수를 7856으로 바꾸면 두 차는 −22와 22이고, 곱은 −484다. 높은 곱 936과 낮은 곱 1904에 484를 더한 3324가 두 교차항의 합이다. 부호를 무시하고 빼면 답이 달라진다.</p>
<div id="paper-gmp-karatsuba"><CitationBlock source="GNU MP 6.3.0 · Karatsuba Multiplication" citeKey={1} href="https://gmplib.org/manual/Karatsuba-Multiplication">공식 문서에서 두 차를 곱한 뒤 자리를 맞춰 더하는 식에 같은 네 조각을 대입했다. 이 예로 합이 한 자리 더 길어지는 경우와 차의 부호를 따로 저장하는 이유를 확인할 수 있다.</CitationBlock></div>
</section>
<section id="limbs" data-teach-level="6" className="space-y-5">
<h2 className="text-2xl font-bold">11. C 코드에서 배열과 부호에 따른 계산을 따라간다</h2>
<LimbCombineViz />
<p>코드 창에는 GNU가 배포한 gmp-6.3.0.tar.xz에서 꺼낸 mpn/generic/toom22_mul.c 전체가 들어 있다. 원문은 이 함수가 내부용이라 인터페이스가 바뀔 수 있다고 밝힌다. 애플리케이션에서 직접 호출하는 공개 API로는 제공하지 않는다.</p>
<CodeViewButton label="원본 분할과 입력 조건 · 87–117행" onClick={()=>sidebar.open("split",codeRefs.split)} />
<p>앞에서 쓴 1234와 5678은 각각 64비트 limb 하나에 들어간다. 보통 라이브러리를 호출할 때 이렇게 작은 입력에도 Karatsuba 곱셈을 쓰리라는 보장은 없다. 배열이 어떻게 바뀌는지 보기 위해 같은 네 조각을 64비트 자리 두 개씩에 놓는다(가정). 낮은 자리부터 쓰면 ap=[34,12], bp=[78,56]이다. 이제 두 배열이 나타내는 정수는 12×2⁶⁴+34와 56×2⁶⁴+78이다.</p>
<p>an=bn=2를 대입하면 s=n=t=1이다. ap+n과 bp+n은 각각 높은 자리 12와 56을 가리킨다. 이 코드는 낮은 조각에서 높은 조각을 뺀다. 두 차가 34−12=22, 78−56=22로 모두 양수여서 음수 표시인 vm1_neg는 0으로 남는다. 앞 절에서 뺄셈의 방향만 두 곳 모두 뒤집었으므로 곱은 484로 같다.</p>
<CodeViewButton label="원본 절댓값과 부호 · 119–171행" onClick={()=>sidebar.open("difference",codeRefs.difference)} />
<p>179행에서는 두 차를 곱해 vm1=484를 구한다. 181–182행에서는 높은 곱 vinf=672를, 185행에서는 낮은 곱 v0=2652를 구한다. 세 곱의 입력이 각각 충분히 작으면 더 나누지 않고 기본 곱셈으로 끝낸다.</p>
<CodeViewButton label="원본 세 곱 호출 · 173–185행" onClick={()=>sidebar.open("products",codeRefs.products)} />
<p>188행부터는 결과 배열에서 자리가 겹치는 값을 더한다. 이 예에서는 188행에서 위쪽 자리에 672가 남고, 191행에서 가운데 자리에 672+2652=3324를 쓴다. 199행에서는 부호 표시가 0이므로 484를 빼서 가운데 값을 2840으로 바꾼다. 각 값이 2⁶⁴보다 작아 올림을 나타내는 cy와 cy2는 0이다. 결과를 낮은 자리부터 읽으면 [2652,2840,672,0]이다.</p>
<CodeViewButton label="원본 합산·뺄셈·올림 · 187–221행" onClick={()=>sidebar.open("combine",codeRefs.combine)} />
<p>이 배열이 나타내는 값은 672×(2⁶⁴)²+2840×2⁶⁴+2652다. 십진수로 계산한 9절에서는 올림 때문에 각 묶음의 값이 바뀌었다. 여기서는 네 조각과 세 곱은 그대로 두고 한 자리의 크기만 바꿨더니 각 계수가 limb 하나에 들어간다. 이 결과는 따로 정수 계산을 한 뒤 소스 코드의 분기와 대조했다. C 함수를 직접 컴파일해 실행하지는 않았다.</p>
<p>원문의 61–68행에서는 설정한 임계값에 따라 기본 곱셈을 쓰거나 재귀 호출을 한다. 하위 문제의 두 입력 길이가 다르면 76–85행에서 길이의 비율까지 따져 분할 방법을 고른다. 따라서 재귀식에 나오는 세 곱과 실제 함수 호출은 구분해야 한다.</p>
<CodeViewButton label="원본 재귀와 임계값 · 54–85행" onClick={()=>sidebar.open("cutoff",codeRefs.cutoff)} />
</section>
<section id="recursive" data-teach-level="7" className="space-y-5">
<h2 className="text-2xl font-bold">12. 한 단계마다 자릿수는 절반, 곱셈 수는 세 배가 된다</h2>
<RecursionLevelsViz />
<p>n자리 두 수를 똑같이 반으로 나눠 차를 곱하면 세 하위 문제의 입력 길이는 원래의 절반을 넘지 않는다. n=2ᵏ이고 한 자리까지 빠짐없이 나누는 모형을 생각한다(가정). 8자리에서 4자리, 2자리, 1자리까지 세 번 나눈다. 각 문제를 매번 세 개로 나누면 마지막에 한 자리끼리 곱하는 횟수는 3³=27번이다. 학교식 곱셈에서는 자리를 8²=64쌍으로 짝지어 곱한다.</p>
<p>실제 구현에서는 입력에 0이 있으면 따로 처리하거나 여러 자리가 남았을 때 재귀를 멈추기도 한다. 합을 곱하는 방식에서는 중간 합이 한 자리 늘 수도 있다. 따라서 27은 앞서 가정한 균형 잡힌 재귀 나무의 맨 아래에서 센 값이다. 실제 호출 횟수는 구현에 따라 달라진다.</p>
<ExplainedFormula question="덧셈 비용을 포함해도 지수가 약 1.585인 이유는 무엇일까?" idea="깊이 j에는 문제가 3ʲ개 있고 각 문제의 크기는 n/2ʲ이다. 각 층에서 자릿수에 비례해 드는 합산 비용에 마지막 작은 곱셈의 비용까지 더한다."
formula={String.raw`\begin{gathered}T(n)=3T(n/2)+cn\\T(n)=\Theta(n^{\log_2 3})\\\log_2 3\approx1.585\end{gathered}`}
annotatedFormula={String.raw`\begin{gathered}\text{깊이 }j:\quad cn(3/2)^j\\\text{마지막 곱}:\quad 3^k=n^{\log_2 3}\\\sum_{j=0}^{k-1}cn(3/2)^j\\=2cn((3/2)^k-1)\end{gathered}`}
operations={[{expression:"n(3/2)^k=3^k",annotation:["n=2ᵏ를 대입하면 합산 비용에서 가장 큰 항도 3ᵏ에 비례한다."]}]}
terms={[{symbol:"T(n)",name:"n자리의 계산 비용",description:"한 가지 비용 모형으로 각 크기의 계산량을 비교한다."},{symbol:"cn",name:"한 문제의 합산 비용",description:"덧셈과 뺄셈, 자리를 합치고 올림을 처리하는 비용을 자릿수에 비례한다고 본다."},{symbol:"Θ",name:"성장률의 범위",description:"n이 충분히 클 때 계산 비용이 기준 함수의 두 상수배 사이에 놓인다는 뜻이다."}]}
assumptions={["두 입력의 크기가 비슷하고 기본 곱셈으로 바꾸는 크기는 일정하다고 가정한다.","덧셈과 뺄셈, 올림에 드는 비용은 자릿수에 비례한다고 본다."]}
interpretation="마지막 곱셈과 중간 합산에 드는 비용은 같은 차수로 늘어난다. 지수가 2보다 작아도 작은 입력에서 실행 시간이 얼마나 줄어들지는 알 수 없다." />
<div id="paper-karatsuba-ofman"><CitationBlock source="Karatsuba & Ofman · 1962, 145(2), pp. 293–294" citeKey={2} href="https://www.mathnet.ru/eng/dan26729">원 논문의 저자와 제목, 연도, 쪽수는 MathNet 서지에서 확인했다. 계산과 유도 과정은 위에 적었다. 구현 설명은 GMP 공식 문서와 배포 소스를 따른다.</CitationBlock></div>
</section>
<section id="cost-comparison" data-teach-level="7" className="space-y-5">
<h2 className="text-2xl font-bold">13. 두 방법의 계산 비용이 같아지는 크기를 찾는다</h2>
<CrossoverRatioViz />
<p>학교식 곱셈의 비용을 n², 한 단계만 Karatsuba로 나눌 때의 비용을 3(n/2)²+4n으로 둔다(가정). 여기서 4n은 덧셈 등에 더 드는 비용으로, 실제 CPU에서 잰 값과는 구분한다. n=8이면 비용은 각각 64와 80으로 Karatsuba 쪽이 더 크다. n=16이면 둘 다 256이고, n=32이면 1024와 896으로 순서가 바뀐다.</p>
<p>이 모형에서 비용이 같아지는 크기 16을 실제 라이브러리의 임계값으로 그대로 쓸 수는 없다. 기본 곱셈이 빨라지면 곱셈을 줄여 아낄 수 있는 시간도 달라진다. 덧셈과 올림, 함수 호출과 임시 공간을 마련하는 데 드는 비용은 CPU와 컴파일러, 메모리 배치에 따라 바뀐다.</p>
<p>
            GMP 문서도 기본 곱셈 비용을 이차항과 선형항으로 나눈다. 이를 절반 크기의 곱셈 세 번과 추가 계산에 드는 비용의 합과 비교한다.
            원문의 매크로 MUL_TOOM22_THRESHOLD는 두 방법을 고르는 기준이다. 한 플랫폼의 설정값을 모든 기계에 그대로 적용할 수는 없다. 문서에 나온 예도 마찬가지다.
          </p>
<p>속도를 비교할 때는 임계값 근처의 여러 크기에서 두 방법에 같은 입력을 준다. 초기 실행의 영향을 줄인 뒤 실행 시간의 중앙값과 오래 걸린 쪽의 분포도 기록한다. 다른 결과와 비교할 수 있도록 CPU, 라이브러리 버전, 컴파일 옵션과 자리 폭을 함께 남긴다.</p>
</section>
<section id="boundaries" data-teach-level="7" className="space-y-5">
<h2 className="text-2xl font-bold">14. 홀수 자릿수와 제곱, 확장체에서는 조건을 다시 살핀다</h2>
<ShortExplainer spec={BOUNDARIES} />
<p>5자리를 나누면 낮은 쪽 3자리와 높은 쪽 2자리처럼 길이가 다를 수 있다. GMP 원문의 n=an−(an&gt;&gt;1)은 자릿수가 홀수일 때 낮은 쪽에 한 자리를 더 주는 계산이다. 두 입력의 길이까지 크게 다르면 절반씩 나누는 재귀식으로 시간이나 호출 수를 예측하기 어렵다. 76–85행에서 별도로 분기하는 이유다.</p>
<p>같은 수를 제곱할 때는 높은 조각의 제곱과 낮은 조각의 제곱, 두 조각의 차를 제곱한 값까지 세 가지를 다시 쓸 수 있다. 학교식 제곱도 대칭인 항을 한 번만 계산하므로 일반 곱셈과 비용이 다르다. 제곱의 임계값은 따로 측정해야 한다.</p>
<p>자리 기준 B를 문자 u로 바꿔도 분배법칙은 그대로 성립한다. (34+12u)(78+56u)를 펼치면 2652+2840u+672u²이다. u²=β라는 규칙을 쓰면 결과는 (2652+672β)+2840u가 된다. 계수를 나머지로 계산한다면 덧셈과 뺄셈도 같은 규칙을 따른다.</p>
<p>이 규칙으로 체를 만들려면 사용하는 다항식이 기약이어야 한다. 임의의 β를 골라서는 확장체가 된다는 보장이 없다. 구체적인 계수 순서와 β, 나머지 계산 비용은 <Link className="text-primary hover:underline" to="/cs/crypto/extension-fields">확장체 구현 글</Link>에서 살펴본다. 여러 층에서 세 곱을 쓴다는 사실만으로 모든 체에서 곱셈을 총 몇 번 하는지 정할 수는 없다.</p>
<p>정수가 훨씬 크면 더 많은 조각으로 나누는 Toom 계열이나 변환을 이용한 곱셈이 유리할 수 있다. Karatsuba의 성장률이 정수 곱셈 전체의 한계를 정하지는 않는다.</p>
</section>
<section id="release" data-teach-level="7" className="space-y-5">
<h2 className="text-2xl font-bold">15. 답이 정확한지 확인한 뒤 속도를 비교한다</h2>
<ShortExplainer spec={RELEASE} />
<p>0과 1, 한 자리에 들어갈 수 있는 최댓값, 올림이 이어지는 경우를 기준 정수 곱과 대조한다. 자릿수가 홀수일 때와 두 수의 길이가 다를 때도 확인한다. 합을 곱할 때는 늘어난 한 자리를, 차를 곱할 때는 절댓값과 부호를 점검한다. 모든 답이 맞아야 속도를 비교할 수 있다.</p>
<p>1234×5678을 합과 차로 각각 계산한 결과를 별도의 정수 계산 프로그램으로 검산했다. 부호를 바꾼 예와 올림을 버린 반례, 재귀 계산도 검산했다. GMP 소스 코드에서는 같은 조각으로 분할과 세 곱, 겹친 배열의 합산 과정을 대조했다. GMP의 실제 실행 시간과 모든 입력에서 상수 시간에 동작하는지는 측정하지 않았다.</p>
<ReviewPrompts questions={["56+78의 결과인 134에서 백의 자리를 버리면 최종 답은 얼마가 될까? (답: 9절)","두 차의 곱이 −484이면 왜 484를 더할까? 원문에서는 어느 부호 표시로 이 계산을 고를까? (답: 10·11절)","비용을 n²과 3(n/2)²+4n으로 두면 어느 크기에서 같아질까? 그 값을 실제 임계값으로 써도 될까? (답: 13절)"]} />
</section>
<CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{gmp:{id:"gmp",label:"GNU MP 6.3.0 · 공식 배포",badgeClass:"bg-sky-50 border-sky-300 text-sky-800"}}} />
</article>;
}
