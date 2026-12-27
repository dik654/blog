import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LITHO_CASE, LITHO_CD, LITHO_LIMITS, LITHO_NAMES, LITHO_OVERVIEW, LITHO_WHY } from "./lithography-and-resolution/viz/section-flows.shorts";
import LithographyViz from "./lithography-and-resolution/viz/LithographyViz";
import PatternTransferViz from "./lithography-and-resolution/viz/PatternTransferViz";

import NumericPath from "../world-systems/NumericPath";

export default function LithographyAndResolutionArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 창의 폭과 놓인 위치, 연결에는 둘 다 필요하다</h2>
<ShortExplainer spec={LITHO_OVERVIEW} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">아래에 놓인 금속선 위로 작은 연결 창을 낸다고 해 보자. 창이 원하는 폭으로 나왔더라도 옆으로 밀려 있으면 금속선의 가장자리를 벗어날 수 있다. 그래서 무늬를 얼마나 작게 만들 수 있는지와 그 무늬를 어디에 놓았는지는 따로 확인해야 한다.</p><p className="leading-7">같은 선과 창을 끝까지 따라간다. 빛으로 무늬를 기록해 아래 층에 옮기는 순서를 먼저 본 다음 무늬 크기와 층 사이 위치를 각각 계산하고, 마지막에는 장비 제조사가 공개한 식과 측정 방법에 이 숫자를 대 본다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 빛으로 기록한 무늬가 아래 층의 열린 자리가 되기까지</h2>
<NumericPath title="한 층의 가공을 밖에서 보기" steps={[{"label": "넣기", "value": "옮길 무늬·찍을 위치", "detail": "이전 층의 선 위에 다음 창을 놓는다."}, {"label": "가공", "value": "빛으로 기록하고 선택한 곳을 열기", "detail": "빛에 반응하는 막을 거쳐 아래 층을 가공한다."}, {"label": "확인", "value": "실제 폭·이전 층과의 위치 차이", "detail": "두 측정이 모두 필요하다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">완성된 창의 크기만 봐서는 어느 자리에 놓였는지 알 수 없다. 거꾸로 중심이 맞았더라도 창이 너무 크거나 작게 만들어졌다면 원하는 접촉 면적을 얻지 못한다. 이제 두 검사를 같은 단면에 표시해 보자.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 200 nm 선 위에 놓는 120 nm 창</h2>
<ShortExplainer spec={LITHO_CASE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이 글의 모든 치수 조합은 설명용 <strong>가정</strong>이다. 이전 층의 선은 폭이 200 nm이고 새로 낼 연결 창은 120 nm다. 두 중심을 맞추면 선 끝부터 창 끝까지 양쪽에 (200−120)/2=40 nm씩 남는다.</p><p className="leading-7">창을 오른쪽으로 30 nm 옮기면 오른쪽 거리는 10 nm로 줄고 왼쪽은 70 nm로 늘어난다. 50 nm를 옮기면 오른쪽 창 끝이 선을 10 nm 넘어서게 된다. 이 단면에서 달라진 것은 창의 폭이 아니라 중심 위치다.</p><p className="leading-7">무늬를 얼마나 작게 찍을 수 있는지 계산할 때 쓸 빛의 파장은 193 nm로 따로 가정한다. 120 nm 창을 실제로 만들 수 있다는 제품 사양과는 다른 이야기다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 기록할 막, 무늬를 비출 경로, 아래 층의 순서</h2>
<NumericPath title="무늬가 아래 층에 도달하는 순서" steps={[{"label": "빛에 반응할 막", "value": "가공할 층 위에 바르기", "detail": "아래 층을 바로 깎기 전에 무늬를 기록할 자리를 둔다."}, {"label": "무늬가 담긴 판과 빛", "value": "판의 무늬를 줄여 비추기", "detail": "선택한 위치의 막 성질이 바뀐다."}, {"label": "기록된 막", "value": "굽고 선택한 부분을 씻어 내기", "detail": "아래 층이 드러날 자리를 만든다."}, {"label": "아래 층", "value": "열린 곳을 가공하기", "detail": "임시 막의 무늬가 실제 구조로 옮겨진다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이 순서에서 빛을 받는 일과 물질을 없애는 일은 서로 다른 단계다. 빛에 반응하는 막이 중간에서 어느 부분을 남길지 정해 두면, 뒤따르는 가공이 아래 층의 실제 모양을 만든다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 왜 기록과 물질 제거를 나눠 원하는 부분만 가공할까?</h2>
<ShortExplainer spec={LITHO_WHY} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">아래 층 전체를 같은 조건으로 깎아서는 120 nm 창만 골라 열 수 없다. 그래서 빛으로 구분할 수 있는 막에 무늬를 먼저 기록하고, 그 막이 아래 층에서 가공할 범위를 가리게 한다. 임시로 쓴 막은 마지막에 없앤다.</p><p className="leading-7">새 층을 찍을 때마다 이전 층과 위치를 맞추는 일도 해야 한다. 120 nm 폭을 일정하게 찍는 조절과 창의 중심을 200 nm 선 위에 놓는 조절은 서로 다른 값을 다루기 때문에, 폭이 맞았다고 위치까지 맞았다고 판단할 수는 없다.</p></div>
</section>

<section id="names" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 기록·투영·위치 차이에 붙는 이름</h2>
<ShortExplainer spec={LITHO_NAMES} />
<div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th className="p-3">그림에서 본 역할</th><th className="p-3">이름</th></tr></thead><tbody><tr><td className="p-3">빛에 반응해 무늬를 기록하는 막</td><td className="p-3">감광막</td></tr><tr><td className="p-3">옮길 무늬가 들어 있는 판</td><td className="p-3">레티클</td></tr><tr><td className="p-3">두 층 사이의 상대 위치 차이</td><td className="p-3">오버레이</td></tr><tr><td className="p-3">감광막에 빛을 비추는 단계</td><td className="p-3">노광</td></tr><tr><td className="p-3">감광막의 선택한 부분을 씻어 내는 단계</td><td className="p-3">현상</td></tr><tr><td className="p-3">아래 층의 물질을 제거하는 단계</td><td className="p-3">식각</td></tr></tbody></table></div><p className="my-6 leading-7">새 창의 중심이 30 nm 이동했다는 말은 오버레이 차이를 가리키며, 창 폭이 30 nm 늘었다는 말과는 다르다. 나머지 공정 이름은 앞 그림에서 빛으로 기록해 아래 층에 옮기던 순서에 하나씩 대응한다.</p>
</section>

<section id="transfer" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 120 nm 창의 무늬가 감광막에서 아래 층으로 옮겨 간다</h2>
<PatternTransferViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">웨이퍼 위에 빛에 반응하는 <strong>감광막</strong>을 바르고 무늬가 담긴 레티클을 통해 빛을 비추면, 광학계가 그 무늬를 줄여 감광막에 기록한다. 이어서 굽고 현상하면 선택한 부분이 씻겨 나가 창이 생긴다.</p><p className="leading-7">그 창으로 아래 막을 식각하거나 필요한 물질을 바꾼 뒤 남은 감광막을 없앤다. 앞 글의 ‘산화막 창’은 이 단계들을 거쳐 아래 산화막에 실제로 옮겨진 결과다.</p><p className="leading-7">빛을 비춘 자리와 마지막에 열린 자리가 언제나 같다고 단정하지는 않는다. 감광막의 종류나 현상·식각 조건이 바뀌면 어느 쪽이 남는지도 달라진다. 그래서 여기서는 양성·음성 감광막의 색을 정해 두지 않고, 무늬가 감광막을 거쳐 아래 층으로 전달되는 순서에 집중한다.</p><p className="leading-7"><em>레티클 무늬는 감광막에 기록되고, 가공을 거쳐 아래 층의 창이 된다.</em></p></div><CitationBlock source="ASML, ‘Six crucial steps in semiconductor manufacturing’ (주소의 2021 게시, 페이지 표기 2023-10-04 갱신), Photoresist coating·Lithography·Etch 절" citeKey={1} href="https://www.asml.com/en/company/stories/2021/semiconductor-manufacturing-process-steps">장비 제조사의 공식 설명은 감광막 도포, 레티클 투영 노광, 베이크·현상, 열린 자리의 식각을 차례로 보여 준다. 이 글의 200·120 nm 선과 창은 그 공정의 제품 치수가 아니다.</CitationBlock>
</section>

<section id="resolution" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 원문의 크기 식에 193 nm를 넣으면 96.5 nm</h2>
<ShortExplainer spec={LITHO_CD} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">ASML은 인쇄할 수 있는 가장 작은 무늬의 기준인 <strong>임계 치수 CD</strong>를 CD=k<sub>1</sub>λ/NA로 설명한다. λ는 빛의 파장, NA는 빛을 모으는 광학계의 수치 개구, k<sub>1</sub>은 광학·감광막·공정 최적화를 묶은 계수다.</p><p className="leading-7">이 식 안에서는 파장이 작을수록, NA가 클수록 CD가 작아진다. k<sub>1</sub> 역시 따로 떨어진 마법 숫자가 아니라 공정 조건에서 나오는 결과다.</p><p className="leading-7">설명용으로 λ=193 nm, NA=0.8, k<sub>1</sub>=0.4를 함께 <strong>가정</strong>하면 CD=0.4×193/0.8=96.5 nm가 나온다. 나머지 조건을 모두 그대로 두고 k<sub>1</sub>만 0.3으로 바뀌었다고 가정하면 약 72.4 nm다.</p><p className="leading-7">이 값은 특정 ASML 장비가 보증하는 선폭도, ‘공정 노드’도 아니다. 따로 정렬 예로 든 120 nm 접촉 창과 200 nm 선도 이 96.5 nm보다 크게 골랐다.</p><p className="leading-7"><em>식은 가능한 무늬 크기를 따져 보는 출발점일 뿐, 인쇄한 모든 모양의 보증서는 아니다.</em></p></div><ExplainedFormula question="가상 λ=193 nm·NA=0.8·k₁=0.4에서 CD는?" idea="파장에 공정 계수를 곱한 다음 광학계의 수치 개구로 나눈다." formula={String.raw`\mathrm{CD}=k_1\frac{\lambda}{\mathrm{NA}}`} annotatedFormula={String.raw`\underbrace{\mathrm{CD}}_{\text{임계 치수}}=k_1\frac{\lambda}{\mathrm{NA}}`} operations={[{expression:String.raw`0.4\times193\,\mathrm{nm}=77.2\,\mathrm{nm}`,annotation:"가정한 파장과 계수다."},{expression:String.raw`77.2/0.8=96.5\,\mathrm{nm}`,annotation:"NA는 무차원이다."},{expression:String.raw`0.3\times193/0.8\approx72.4\,\mathrm{nm}`,annotation:"k₁만 바꾼 별도 가정이다."}]} terms={[{symbol:"CD",name:"임계 치수",description:"이 광학·공정식이 주는 최소 무늬 기준."},{symbol:String.raw`\lambda`,name:"빛의 파장",description:"가상 193 nm."},{symbol:"NA",name:"수치 개구",description:"가상 0.8. 빛을 모으는 범위를 나타낸다."},{symbol:"k₁",name:"공정 계수",description:"가상 0.4 또는 0.3."}]} assumptions={["λ·NA·k₁ 조합은 설명용 가정이지 특정 장비의 승인 조건이 아니다.","CD 식만으로는 초점, 감광막, 식각 뒤 모양과 수율이 정해지지 않는다."]} interpretation="가상 CD는 96.5 nm다. 층 정렬이 맞는지는 이 수치로 알 수 없다." /><CitationBlock source="ASML, ‘The Rayleigh criterion for resolution’, CD=k₁·λ/NA 절" citeKey={2} href="https://www.asml.com/en/technology/lithography-principles/rayleigh-criterion">CD·λ·NA·k₁의 뜻과 식은 ASML 공식 설명에서 확인했다. 193 nm·0.8·0.4 조합과 96.5 nm 계산은 이 글의 가정이며 제품 사양을 인용한 것이 아니다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">식만 놓고 NA를 0.8에서 1.6으로 두 배 늘리면 0.4×193/1.6=48.25 nm, 곧 절반이 된다. 다른 조건을 고정하고 한 대수 계산일 뿐, 같은 광학계와 매질에서 NA를 실제로 두 배로 만들 수 있다는 뜻은 아니다. 초점과 감광막 반응, 식각 뒤 형태도 따로 확인해야 한다.</p></div>
</section>

<section id="overlay" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 같은 120 nm 창을 30 nm 옮기고 원문의 위치 정의를 대 본다</h2>
<LithographyViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">이전 층의 200 nm 선 가운데에 120 nm 연결 창을 얹은 가상 단면을 보자. 중심이 같으면 양쪽에 (200−120)/2=40 nm씩 남는다. 새 창의 중심이 한쪽으로 30 nm 밀리면 가까운 쪽 여유는 40−30=10 nm이고 먼 쪽은 70 nm다.</p><p className="leading-7">50 nm가 밀리면 가까운 쪽이 −10 nm가 되는데, 창이 이전 선의 경계를 10 nm 넘었다는 뜻이다.</p><p className="leading-7">이렇게 두 층의 위치가 어긋난 정도를 <strong>오버레이</strong>라고 부른다. CD=96.5 nm를 달성해도 위치가 어긋나면 이 연결은 부족할 수 있고, 위치가 정확해도 무늬가 너무 넓거나 좁게 인쇄되면 그것은 또 다른 문제다.</p><p className="leading-7">위 그림의 폭은 설명용이며 실제 장비의 오버레이 성능이나 생산 수율을 뜻하지 않는다.</p><p className="leading-7"><em>가장 가까운 한쪽의 거리만 봐도 어떤 오차가 연결을 먼저 위협하는지 알 수 있다.</em></p></div><ExplainedFormula question="새 창 중심이 30 nm 밀리면 가까운 쪽 여유는?" idea="가운데 정렬일 때의 절반 여유에서 중심 이동 거리를 뺀다." formula={String.raw`M_{\min}=M_0-|\Delta x|`} annotatedFormula={String.raw`\underbrace{M_{\min}}_{\text{가까운 쪽 여유}}=M_0-|\Delta x|`} operations={[{expression:String.raw`(200-120)/2=40\,\mathrm{nm}`,annotation:"정렬이 정확할 때의 한쪽 여유다."},{expression:String.raw`40-30=10\,\mathrm{nm}`,annotation:"30 nm 밀리면 가까운 쪽에 이만큼 남는다."},{expression:String.raw`40-50=-10\,\mathrm{nm}`,annotation:"50 nm면 창이 선 밖으로 10 nm 나간다."}]} terms={[{symbol:"M₀",name:"중앙 정렬 한쪽 여유",description:"(이전 선 폭−새 창 폭)/2. 가상 40 nm."},{symbol:"Wline",name:"이전 층 선 폭",description:"가상 200 nm."},{symbol:"Wwindow",name:"새 층 창 폭",description:"가상 120 nm."},{symbol:String.raw`\Delta x`,name:"중심 위치 차이",description:"두 층 사이의 가상 이동 거리."}]} assumptions={["두 무늬는 직사각형이고 폭 변동 없이 옆으로만 움직인다고 둔다.","거리는 기하학적 명목값이며 식각·전기 접촉 품질을 보증하지 않는다."]} interpretation="30 nm 이동이면 최소 여유가 10 nm, 50 nm면 −10 nm다. CD와는 다른 측정이다." /><CitationBlock source="ASML, ‘Measuring accuracy’, YieldStar·Fast, accurate wafer metrology 절" citeKey={3} href="https://www.asml.com/en/technology/lithography-principles/measuring-accuracy">공식 자료는 오버레이를 두 칩 층의 정렬 정확도로 설명하며, 계측 표적에서 오버레이와 초점을 측정한다고 밝힌다. 200·120·30·50 nm는 본문에서 가정한 정렬 기하다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">ASML의 계측 설명에서 오버레이는 두 층을 얼마나 정확히 맞췄는지를 가리킨다. 이 글의 단면에 대 보면 중심 차이는 30 nm, 가까운 끝에 남은 거리는 10 nm다. 중심 차이와 가장자리 거리는 서로 같은 숫자가 아닌 데다 답하는 질문도 다른 셈이다.</p><p className="leading-7">따라서 검사표에는 창의 실제 폭, 이전 선의 실제 폭, 두 중심의 차이를 따로 적어야 한다. 이 가정에서 가까운 쪽 10 nm를 계산하려면 120·200·30 nm를 함께 알아야 한다.</p></div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 찍힌 감광막과 식각 뒤 실제 구조는 다시 재야 한다</h2>
<ShortExplainer spec={LITHO_LIMITS} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">노광 장비가 위치와 초점을 맞추더라도 아래 층의 높낮이, 감광막 화학, 식각이 최종 구조를 바꾼다. ASML은 오버레이와 초점을 계측 표적에서 살피고 식각 뒤 구조도 따로 측정한다고 설명한다.</p><p className="leading-7">그러니 이 글의 CD 계산과 10 nm 여유가 ‘검사 없이 양품’이라는 뜻은 아니다. 원하는 전기적 연결이 생겼는지는 이후 공정과 검사까지 이어서 확인해야 한다.</p><p className="leading-7">창의 위치를 잘 잡아도 이후 가열에서 접합 깊이와 옆 범위가 달라질 수 있다. 그래서 다음 글은 창 안에 넣은 불순물이 열을 받는 동안 어디까지 퍼지는지 계산한다.</p><p className="leading-7"><strong>읽은 뒤 답을 예측해 보자.</strong> λ·NA·k₁에서 CD는 무엇일까? (답: 8절) 30 nm 오버레이 오차가 생기면 한쪽 여유는 얼마일까? (답: 9절) CD=96.5 nm가 실제 접촉 성공을 보증할까? (답: 9·10절)</p><p className="leading-7"><Link to="/electronics/semiconductors/wafer-and-planar-process#mask">앞 글의 산화막 창</Link>은 이번에 본 무늬 전달 순서가 아래 층까지 내려간 결과다.</p></div>
</section>
</div>;
}
