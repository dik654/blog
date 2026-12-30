import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import PlanarProcessViz from "./wafer-and-planar-process/viz/PlanarProcessViz";
import MarginShiftViz from "./wafer-and-planar-process/viz/MarginShiftViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  EL_WAFER_OVERVIEW,
  EL_WAFER_CASE,
  EL_WAFER_WHY,
  EL_WAFER_WAFER,
  EL_WAFER_PROTECT,
  EL_WAFER_SOURCE,
  EL_WAFER_LIMITS,
} from "./wafer-and-planar-process/viz/sectionHeads.shorts";

import NumericPath from "../world-systems/NumericPath";

export default function WaferAndPlanarProcessArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 들어갈 자리와 끝까지 덮어 둘 자리</h2>
<ShortExplainer spec={EL_WAFER_OVERVIEW} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">실리콘 전체를 같은 종류로 바꿔 버리면 한 소자에 필요한 서로 다른 영역을 만들 길이 없다. 필요한 곳만 열어 원자를 넣고 나머지는 덮어 두어야 하는데, 원자를 넣은 뒤 덮개를 모두 걷어 내면 이번에는 보호해야 할 경계까지 드러난다.</p><p className="leading-7">그래서 작은 영역 하나가 만들어지는 순서를 따라가 본다. 첫 창으로 재료를 바꾸고 다음 창으로 전극을 붙이는데, 두 창의 크기를 왜 다르게 두는지 계산한 다음에는 실제 특허의 문장이 같은 보호 조건을 어떻게 정해 두었는지까지 확인한다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 창 두 번으로 접합과 접촉까지</h2>
<NumericPath title="가공 전후를 비교하기" steps={[{"label": "시작", "value": "한 종류의 실리콘", "detail": "윗면을 막으로 덮는다."}, {"label": "제어", "value": "첫 창과 다음 창", "detail": "재료를 바꿀 자리, 전극이 닿을 자리"}, {"label": "결과", "value": "안쪽 경계는 덮이고 전극은 닿음", "detail": "보호와 전기 연결을 함께 만족해야 한다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">들어가는 값이 창의 폭 하나는 아니다. 어떤 원자를 넣고 어떤 조건으로 가열하느냐에 따라서도 안쪽 영역의 모양이 달라진다. 여기서는 그 모양을 좌우 대칭인 단면으로 줄여 놓고 창과 경계 사이의 거리를 계산한다.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 첫 창 100 µm, 전극 창 80 µm</h2>
<ShortExplainer spec={EL_WAFER_CASE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">치수는 모두 <strong>가정</strong>이다. n형 실리콘을 덮은 막에 폭 100 µm의 창을 내고, 이 창으로 p형을 만드는 원자를 넣어 가열한다. 원자가 창 양쪽으로 2 µm씩 더 퍼진다고 두면 표면의 p형 폭은 104 µm가 된다.</p><p className="leading-7">그다음에는 p형 영역 한가운데에 폭 80 µm의 전극 창을 낸다. 전극 창 끝에서 p형 표면 끝까지는 양쪽에 각각 12 µm가 남는데, 이 거리가 왜 남는지, 그 위의 막은 왜 그대로 두는지를 같은 단면에서 살핀다.</p><p className="leading-7">100·2·80 µm는 역사적 특허의 공정 치수를 재현한 값이 아니다. 전극이 닿아야 할 면과 덮여 있어야 할 경계의 위치를 분명히 드러내려고 고른 가상 사례다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 첫 창은 원자 입구, 다음 창은 전극 자리</h2>
<NumericPath title="같은 단면의 가공 순서" steps={[{"label": "막 덮기", "value": "윗면 전체", "detail": "원자가 들어갈 곳은 아직 닫혀 있다."}, {"label": "첫 창 열기", "value": "100 µm", "detail": "드러난 실리콘으로 원자를 들인다."}, {"label": "안쪽 영역 만들기", "value": "표면 폭104 µm", "detail": "열을 받으면 아래와 옆으로 퍼진다."}, {"label": "전극 창 열기", "value": "중앙80 µm", "detail": "경계 위 막은 남기고 접촉 면을 연다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">구멍을 두 번 내니 같은 일을 되풀이하는 것처럼 보여도 목적은 다르다. 처음에는 원자를 넣을 면을 고르고, 나중에는 전극이 닿을 면을 고르되 새로 생긴 경계 위의 막은 남긴다. 다이오드의 반대쪽 전극은 아래쪽 실리콘에 연결한다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 열었던 창을 왜 다시 덮을까</h2>
<ShortExplainer spec={EL_WAFER_WHY} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">처음부터 표면을 전부 열면 필요한 작은 영역만 골라 원자를 넣을 수 없고, 끝까지 전부 덮어 두면 전극이 실리콘에 닿지 못한다. 면을 골라 여는 일이 두 번 필요하고 경계를 지키는 부분도 있어야 하는 까닭이다.</p><p className="leading-7">원자는 창 바로 아래로만 움직이지 않는다. 옆으로도 퍼지기 때문에 경계가 처음에 덮여 있던 막 아래에 닿을 수 있다. 처음에는 입구를 좁히던 그 막이 나중에는 경계를 보호하는 셈이라, 가공이 끝났다고 막을 무조건 벗기지는 않는다.</p></div>
</section>

<section id="wafer" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 웨이퍼, 산화막, 접촉 창이 맡는 일</h2>
<ShortExplainer spec={EL_WAFER_WAFER} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7"><strong>웨이퍼</strong>는 넓고 얇은 반도체 조각이다. 산화막을 덮고 창을 여러 개 내면 같은 공정을 여러 위치에서 한꺼번에 되풀이할 수 있고, 개별 소자의 경계는 나중에 절단하면 된다.</p>
      <p className="leading-7">다만 여기서 다루는 전기적 p-n 접합은 절단선이 아니라 실리콘 안에서 도핑이 다른 두 영역 사이를 가리킨다. 두 종류의 ‘경계’를 섞으면 어느 면을 보호해야 하는지 놓치고 만다.</p>
      <p className="leading-7">Hoerni의 1959년 출원 특허는 웨이퍼 위에 다이오드 영역을 여럿 만들고 뒤에 분리할 수도 있다고 설명한다. 특허가 내세운 새 생각은 단순히 많이 잘라 낸다는 것이 아니라, 확산 영역의 옆모양을 정한 산화막을 접합 보호에도 계속 쓴다는 것이다.</p>
      <p className="leading-7"><em>웨이퍼에서 되풀이하는 공정은 같은 무늬를 여러 소자에 옮기는 출발점이다.</em></p>
    </div><CitationBlock source="Jean A. Hoerni, US Patent 3,025,589, ‘Method of Manufacturing Semiconductor Devices’, 1959 출원·1962 등록, 원본 3쪽(도 1–4 설명)" citeKey={1} href="https://patentimages.storage.googleapis.com/cc/fb/db/690d609db55af5/US3025589.pdf">원본 3쪽은 실리콘 웨이퍼에 산화막을 덮고 여러 창을 낸 뒤, 개별 다이오드를 분리할 수도 있고 웨이퍼 위에서 함께 가공할 수도 있다고 설명한다. 본문의 100 µm는 특허의 공정 치수가 아니다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">불순물이 잘 지나가지 못하는 부분으로 덮어 가공 범위를 고르는 막을 <strong>마스크</strong>라고 부르는데, 여기서는 실리콘의 산화막이 그 일을 맡는다. 뒤에 전극이 닿도록 연 자리는 <strong>접촉 창</strong>이다. 단, 그 막이 해당 원자와 가열 조건에서 실제로 잘 막아 준다는 전제가 붙는다.</p></div>
</section>

<section id="mask" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 100 µm 입구에서 104 µm 표면 영역으로</h2>
<PlanarProcessViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">실리콘 표면의 산화막에 창을 내면 그 자리의 실리콘만 드러난다. 폭 100 µm(가정)인 창 바깥은 덮여 있으니 불순물이 들어갈 입구는 창의 위치로 제한된다. 열을 주어 p형 불순물이 퍼지게 하면(<strong>확산</strong>) 창 아래에 p형 영역이 생기고, 원래의 n형 실리콘과 만나는 곳이 p-n 접합이 된다.</p>
      <p className="leading-7">확산은 아래로만 가지 않고 옆으로도 간다. 계산을 쉽게 하려고 표면에서 창 양쪽으로 2 µm씩 더 퍼진다고 <strong>가정</strong>하면 p형 폭은 100+2+2=104 µm다.</p>
      <p className="leading-7">실제 옆 확산은 온도·시간·재료 농도와 산화막 경계에 따라 달라지므로 이 숫자를 제조 규격으로 쓰면 안 된다. 마스크 무늬 자체를 어떻게 옮기는지는 다음 글의 몫이다.</p>
      <p className="leading-7"><em>산화막은 닫힌 곳을 막고, 열린 곳을 통해 도핑 영역의 옆모양을 정한다.</em></p>
    </div><ExplainedFormula question="폭 100 µm 창에서 양쪽으로 2 µm씩 더 퍼졌다면 표면의 p형 폭은?" idea="가운데 창의 폭에 왼쪽과 오른쪽의 가상 옆 확산 거리를 더한다." formula={String.raw`W_p=W_m+2L_{\mathrm{lat}}`} annotatedFormula={String.raw`\underbrace{W_p}_{\text{p형 표면 폭}}=W_m+2L_{\mathrm{lat}}`} operations={[{expression:String.raw`W_m=100\,\mathrm{\mu m}`,annotation:"가정한 산화막 창 폭"},{expression:String.raw`L_{\mathrm{lat}}=2\,\mathrm{\mu m}`,annotation:"가정한 한쪽 옆 확산"},{expression:String.raw`W_p=104\,\mathrm{\mu m}`,annotation:"100+2+2 µm"}]} terms={[{symbol:"Wp",name:"p형 표면 영역 폭",description:"가정한 단면에서 확산을 마친 뒤의 표면 폭"},{symbol:"Wm",name:"산화막 창 폭",description:"가정한 100 µm"},{symbol:"Llat",name:"옆 확산 거리",description:"가정한 한쪽 2 µm"}]} assumptions={["단면은 좌우 대칭이고, 표면의 옆 확산 거리는 2 µm로 일정하다고 단순화한다.","특허의 계측치도, 실제 공정의 허용 오차도 아니다."]} interpretation="가정한 표면 p형 폭은 104 µm다. 옆 확산 수치는 실제 공정에서 따로 확인해야 한다." /><CitationBlock source="Hoerni, US Patent 3,025,589, PDF 3쪽(도 1–4 설명)·5쪽(청구항 5)" citeKey={2} href="https://patentimages.storage.googleapis.com/cc/fb/db/690d609db55af5/US3025589.pdf">원본은 산화막의 창으로 불순물을 확산시켜 영역의 옆 범위를 제한하고, 접합이 산화막 아래에 닿게 하는 과정을 설명한다. 2 µm 옆 확산과 104 µm 폭은 설명용 가정이다.</CitationBlock>
</section>

<section id="protect" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 접촉 창 80 µm, 양쪽에 남는 12 µm</h2>
<ShortExplainer spec={EL_WAFER_PROTECT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">p형 확산을 하는 동안 열려 있던 면에는 새 산화막이 생긴다. 이것을 모두 벗기면 표면까지 닿은 p-n 접합이 드러난다. Hoerni 특허는 접합 위의 산화막을 남겨 오염을 줄이고 접촉 과정에서 생기는 단락도 줄이는 구조를 내놓았다.</p>
      <p className="leading-7">전극이 닿아야 할 곳에만 창을 다시 내고 그 아래 p형 실리콘에 금속 접촉을 만든다. 다이오드 예에서 반대쪽 n형 접촉은 웨이퍼 밑면에 둔다. 특허의 도 10은 별도의 트랜지스터인데 윗면에 접촉이 여럿 있으므로, 둘을 같은 단면으로 섞어 읽지 않는다.</p>
      <p className="leading-7">한가운데에 폭 80 µm의 전극 창을 낸다고 가정하면 p형 표면 폭 104 µm의 양쪽 끝까지 (104−80)/2=12 µm씩 남는다. 완벽한 절연 간격이나 합격 보증은 아니어서, 마스크 정렬이 한쪽으로 치우치거나 접합 모양이 다르면 실제 최솟값은 줄어든다.</p>
      <p className="leading-7"><em>덮을 곳은 남기고 닿을 곳만 여는 순서가 접합의 표면을 지킨다.</em></p>
    </div><ExplainedFormula question="80 µm 전극 창의 양 끝에서 가상 p-n 경계까지는 몇 µm가 남을까?" idea="창이 가운데 정렬됐다고 두고, 남는 폭 전체를 양쪽에 똑같이 나눈다." formula={String.raw`M=\frac{W_p-W_c}{2}`} annotatedFormula={String.raw`\underbrace{M}_{\text{한쪽 명목 거리}}=\frac{W_p-W_c}{2}`} operations={[{expression:String.raw`\begin{gathered}W_p-W_c=104-80\\[4pt]=24\,\mathrm{\mu m}\end{gathered}`,annotation:"p형 표면 폭에서 전극 창을 뺀다."},{expression:String.raw`M=12\,\mathrm{\mu m}`,annotation:"가운데 정렬일 때 양쪽에 각각"}]} terms={[{symbol:"M",name:"한쪽 명목 거리",description:"전극 창 끝에서 가정한 p형 표면 끝까지"},{symbol:"Wc",name:"전극 창 폭",description:"가정한 80 µm"}]} assumptions={["전극 창은 p형 영역의 가운데에 정확히 정렬된다.","실제 마스크 정렬·확산 편차·접촉 손상을 뺀 기하학 계산이다."]} interpretation="명목 12 µm는 접합 보호를 설계할 때의 출발 숫자일 뿐, 실물의 허용 오차는 아니다." /><CitationBlock source="Hoerni, US Patent 3,025,589, 원본 3–4쪽(도 2–4·도 10)" citeKey={3} href="https://patentimages.storage.googleapis.com/cc/fb/db/690d609db55af5/US3025589.pdf">원본은 접합 위의 막을 그대로 두고 필요한 접촉 자리만 여는 예를 다이오드와 트랜지스터로 따로 그린다. 80 µm 창과 12 µm 거리는 특허 도면의 비율을 잰 값이 아니다.</CitationBlock>
</section>

<section id="source" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 남겨 둘 막을 원문에서 찾기</h2>
<ShortExplainer spec={EL_WAFER_SOURCE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">Hoerni 특허의 청구항 1(e)는 새 창을 여는 대목에 “while leaving permanently in place the coating”이라고 적는다. 영구히 남겨 두는 대상은 실리콘 표면에 닿는 p–n 접합을 덮은 부분이다. 원본 PDF 5쪽, 인쇄 열 번호 7에서 읽을 수 있다.</p><p className="leading-7">본문의 단면에 대 보면 p형 표면은 가운데에서 좌우로 52 µm, 전극 창은 좌우로 40 µm까지다. 그러니 양 끝의 52−40=12 µm 구간과 표면 접합 위에 막이 남는다. 이 12 µm는 본문의 기하에서 나온 값이지 특허가 보증한 안전 거리가 아니다.</p><p className="leading-7">원본 PDF 3쪽의 다이오드 설명은 위쪽 p형과 아래쪽 n형에 접촉을 만든다. PDF 4쪽의 도 10 설명은 별도의 트랜지스터에서 위쪽의 여러 접촉을 다룬다. 두 도면을 하나처럼 합치지 않고, 두 영역만 있는 이번 사례에는 다이오드 쪽을 적용했다.</p></div><CitationBlock source="Hoerni US3025589, PDF 5쪽 청구항 1(e), 인쇄 열 7" citeKey={4} href="https://patentimages.storage.googleapis.com/cc/fb/db/690d609db55af5/US3025589.pdf#page=5">원문의 ‘새 창 열기’와 ‘표면 접합의 덮개 보존’을 가정한 104/80 µm 단면에 대응시킨다.</CitationBlock>
</section>

<section id="alternatives" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 폭과 정렬을 바꿔 검산하기</h2>
<MarginShiftViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">옆으로 퍼지는 거리를 한쪽 5 µm로 새로 가정하면 p형 표면 폭은 100+5+5=110 µm다. 중앙의 80 µm 창을 그대로 두면 한쪽 거리는 (110−80)/2=15 µm가 된다. 접촉 둘레는 넉넉해지지만 p형 영역 자체가 넓어졌으니 옆 소자와의 간격까지 저절로 좋아지지는 않는다.</p><p className="leading-7">이번에는 p형 폭을 104 µm로 되돌리고 접촉 창만 100 µm로 넓혀 보자. 한쪽 거리는 (104−100)/2=2 µm다. 여기에 창이 오른쪽으로 3 µm 치우친다고 더 가정하면 오른쪽에 남는 거리는 2−3=−1 µm, 단순 기하에서는 창이 경계를 1 µm 넘어간 것이다.</p><p className="leading-7">처음에 고른 80 µm 창의 12 µm도 마찬가지로 정렬 오차와 확산 편차를 빼고서 판단해야 한다. 평균 폭이 맞는지 보는 일과 가장 가까운 접합이 계속 덮여 있는지 보는 일은 서로 다른 검사다.</p></div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 특허 하나로 현대 제조까지 말할 수 있을까?</h2>
<ShortExplainer spec={EL_WAFER_LIMITS} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">Hoerni의 특허가 주로 다루는 것은 확산으로 만든 다이오드와 양극성 트랜지스터의 산화막 보호와 접촉이다. 앞서 배운 MOSFET의 얇은 게이트 절연막이나 오늘날의 다층 배선·이온 주입·미세 노광을 이 특허 하나의 공정 순서로 바꿔 말할 수는 없다.</p>
      <p className="leading-7">그래도 ‘막을 덮고, 필요한 곳만 열고, 그 자리의 물질만 바꾸고, 보호할 곳은 남긴다’는 순서는 여기서 분명히 보인다.</p>
      <p className="leading-7">100·2·80 µm는 공간 관계를 드러내려고 고른 수치다. 정확한 창 폭과 정렬 오차를 따지려면 빛으로 무늬를 옮기는 방법과 그 해상도를 함께 봐야 하는데, 그 경계는 다음 글이 맡는다.</p>
      <p className="leading-7">산화막이 모든 원자를 어떤 조건에서나 똑같이 막아 주는 것도 아니다. 원본 PDF 4쪽의 인쇄 열 6은 갈륨을 쓸 때 산화막 마스크에 한계가 있다고 따로 경고한다. 그러니 필요한 영역만 바뀐다는 설명에는 불순물·막·열처리의 조합을 확인해야 한다는 조건이 붙는다.</p>
<p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 창은 100 µm인데 p형 폭은 왜 104 µm일까? (답: 7절) 접합 위의 막은 무슨 까닭으로 남길까? (답: 8·9절) 12 µm를 실제 제조에서 보증하는 거리로 읽어도 될까? (답: 8·10·11절)</p>
      <p className="leading-7"><Link to="/electronics/semiconductors/bands-and-doping#dopants">앞 글의 p형·n형 설명</Link>이 여기서는 창 안의 도핑과 원래 웨이퍼가 만나는 접합으로 이어진다.</p>
    </div>
</section>
</div>;
}
