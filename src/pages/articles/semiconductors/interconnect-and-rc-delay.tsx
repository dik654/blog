import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import InterconnectDelayViz from "./interconnect-and-rc-delay/viz/InterconnectDelayViz";
import RcPathsViz from "./interconnect-and-rc-delay/viz/RcPathsViz";
import CountOrderViz from "./interconnect-and-rc-delay/viz/CountOrderViz";
import LengthDoublingViz from "./interconnect-and-rc-delay/viz/LengthDoublingViz";
import StepThresholdViz from "./interconnect-and-rc-delay/viz/StepThresholdViz";

import NumericPath from "../world-systems/NumericPath";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  CASE_HEAD_SHORT,
  DELAY_HEAD_SHORT,
  MATERIALS_HEAD_SHORT,
  NAMES_HEAD_SHORT,
  OVERVIEW_HEAD_SHORT,
  WIRE_HEAD_SHORT,
} from "./interconnect-and-rc-delay/viz/sectionHeads.shorts";

export default function InterconnectAndRcDelayArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 멀리 있는 입력을 바꾸려면 선의 전하부터 채워야 한다</h2>
<ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">한 소자의 출력이 바뀌어도 다른 소자의 입력이 곧바로 같은 전압이 되지는 않는다. 그 사이의 선으로 전하가 옮겨 가야 하고 선도 주변과의 사이에 전하를 저장하기 때문에, 소자만 보던 계산에는 연결선의 몫을 더해야 한다.</p><p className="leading-7">같은 출력과 입력 사이에 선 하나를 놓아 보자. 전하가 어느 저항을 지나 어느 용량을 채우는지 먼저 그려야 시간 척도가 계산되고, 선을 두 배로 늘리거나 재료를 바꿨을 때 그 식의 어느 항이 달라지는지도 짚을 수 있다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 바뀐 출력 전압이 선 끝 입력에 닿기까지</h2>
<NumericPath title="연결을 밖에서 보기" steps={[{"label": "입력", "value": "출력 쪽 전압이 바뀜", "detail": "신호를 보내는 소자가 전하를 공급한다."}, {"label": "경로", "value": "금속선과 그 주변", "detail": "가는 동안 저항을 거치고 주변 용량을 충전한다."}, {"label": "관찰", "value": "받는 입력의 전압이 바뀜", "detail": "끝 쪽 파형이 기준 전압에 도달하는 때를 본다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">여기서는 실제 배선을 선형 저항과 용량으로 줄인 회로를 두고 응답이 얼마나 느려지는지 그 시간 척도를 비교한다. 실제 칩의 입력에서 논리값이 정확히 어느 순간 바뀌는지는 뒤에서 실제 파형과 판정 기준까지 확인해야 알 수 있다.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 같은 출력·입력 사이에 200 Ω·100 fF 선을 놓으면</h2>
<ShortExplainer spec={CASE_HEAD_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">수치는 모두 <strong>가정</strong>이다. 신호를 보내는 쪽의 출력 저항은 500 Ω, 받는 쪽 입력 용량은 20 fF라서, 연결선을 빼고 보면 둘의 곱 500×20=10000 fs, 곧 10 ps가 시간 척도가 된다.</p><p className="leading-7">여기에 저항 200 Ω, 주변 용량 100 fF를 가진 선을 넣는다. 선의 용량은 절반인 50 fF를 선 시작 쪽에, 나머지 50 fF를 끝 쪽에 놓아 근사하는데, 같은 시간 척도로 재면 합계가 74 ps다. 저항 두 개를 더해 용량 전체에 한 번 곱한 84 ps는 왜 답이 아닐까? 충전 경로를 보면 드러난다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 시작 쪽 용량과 끝 쪽 용량은 거치는 저항이 다르다</h2>
<NumericPath title="같은 선의 두 충전 경로" steps={[{"label": "공통 입구", "value": "출력 저항500 Ω", "detail": "시작·끝·받는 입력으로 갈 전하가 모두 지난다."}, {"label": "첫 갈림", "value": "시작 쪽50 fF", "detail": "이 용량으로 가는 전하는 선의200 Ω을 거치지 않는다."}, {"label": "선 안쪽", "value": "배선 저항200 Ω", "detail": "끝 쪽 용량으로 갈 전하가 더 거친다."}, {"label": "끝 쪽", "value": "50 fF+입력20 fF", "detail": "합계70 fF가 두 저항 뒤에 있다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">실제로는 선을 따라 이어져 있는 용량을 두 점에 모아 그린 것이다. 시작 쪽 50 fF와 끝 쪽 70 fF를 갈라 놓으면 어느 충전 경로에 선의 저항이 끼는지가 보인다. 다만 실제 전하는 선을 따라 분포하므로 이 그림은 계산을 위한 근사다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 용량을 전부 선 끝에 몰면 무엇이 틀릴까</h2>
<RcPathsViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">120 fF를 전부 700 Ω 뒤에 놓는다면, 시작 쪽 50 fF까지 선 저항 200 Ω을 거친다고 가정하는 셈이다. 이때 200 Ω×50 fF=10 ps라는 항이 덧붙기 때문에 84 ps는 두 점 근사로 구한 74 ps보다 크다.</p><p className="leading-7">거꾸로 선의 저항만 더하고 용량을 빼먹으면, 출력을 보내는 소자가 새로 떠안은 100 fF가 계산에서 통째로 사라진다. 두 실수를 모두 피하려면 저항 하나하나에 그 저항을 거쳐 충전되는 용량을 짝지어야 한다.</p></div>
</section>

<section id="names" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 두 점으로 줄인 선과 그 시간 척도의 이름</h2>
<ShortExplainer spec={NAMES_HEAD_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">저항과 용량이 선 전체에 퍼져 있다는 말이 <strong>분포 RC</strong>다. 지금처럼 선 저항 양쪽에 용량을 절반씩 놓은 근사 회로는 생긴 모양을 따라 <strong>π 모형</strong>이라고 부른다.</p><p className="leading-7">이런 선형 RC망에서 저항마다 그 뒤의 용량을 곱해 얻는 값이 <strong>Elmore 첫 모멘트</strong>다. 정규화한 임펄스 응답을 시간으로 가중 적분한 척도여서, 어느 한 전압 문턱에 도착한 시각과는 다르다. 아래에서는 줄여서 Elmore 값이라고 쓴다.</p></div>
</section>

<section id="wire" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 선의 시작과 끝에 용량을 절반씩 둔다</h2>
<ShortExplainer spec={WIRE_HEAD_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">재료와 단면적이 같은 선은 길이가 두 배면 저항도 두 배다. 선과 주변 금속·기판 사이의 용량도 단면 구조가 같다면 길이에 거의 비례하니, 가상의 200 Ω·100 fF 배선을 두 배로 늘리면 400 Ω·200 fF로 놓을 수 있다. 실제 칩에서는 선폭, 두께, 인접 선, 층과 유전체가 달라지므로 길이만으로 정확한 값을 알 수는 없다.</p>
      <p className="leading-7">배선 용량 전체를 한 점에 모으면 선 중간의 충전 경로가 사라진다. 그래서 π 근사는 100 fF의 절반을 선 시작 쪽에, 나머지 절반을 끝 쪽에 둔다. 출력 저항은 배선 용량 전부와 20 fF 입력을 충전하고, 배선 저항은 끝 쪽 배선 용량 절반과 입력 용량을 충전한다.</p>
      <p className="leading-7"><em>저항이 커지면 전하가 지나는 길이 좁아지고, 용량이 커지면 채워야 할 전하가 늘어난다.</em></p>
    </div><CitationBlock source="MIT OpenCourseWare 6.884, Lecture 4, ‘Wires’ (2005), 원본 11–13쪽" citeKey={1} href="https://ocw.mit.edu/courses/6-884-complex-digital-systems-spring-2005/fd75994e0ea84378705dd12ee8c16326_l04_wires.pdf">MIT 공식 강의안은 분포 RC 배선을 π 모형으로 줄여 Elmore 지연을 계산한다. 아래의 500 Ω·20 fF·200 Ω·100 fF는 강의안의 측정 사례가 아니라 설명을 위한 가정이다.</CitationBlock>
</section>

<section id="delay" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 출력 쪽 60 ps와 선 쪽 14 ps를 합치기</h2>
<ShortExplainer spec={DELAY_HEAD_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">출력 저항 500 Ω이 보는 용량은 배선 100 fF와 입력 20 fF를 합한 120 fF라서 이 몫이 60 ps다. 배선 저항 200 Ω이 보는 것은 배선의 끝 쪽 절반 50 fF와 입력 20 fF, 합쳐 70 fF이므로 14 ps가 나온다. 둘을 더한 Elmore 근사는 74 ps이고, 1 Ω·1 fF가 1 fs이니 단위도 맞는다.</p>
      <p className="leading-7">배선이 없을 때의 10 ps에 견주면 64 ps가 늘었다. 그중 50 ps는 <strong>출력 저항이 새로 생긴 배선 용량을 충전</strong>하는 몫이고 배선 저항을 거치는 몫은 14 ps다. 저항이 생긴 만큼만 늦어진다고 생각하면 큰 쪽을 놓친다.</p>
      <p className="leading-7"><em>배선 자체의 R과 C만이 아니라, 원래 있던 출력이 새 C를 떠안는 시간까지 함께 세야 한다.</em></p>
    </div><InterconnectDelayViz /><ExplainedFormula question="이 가상 배선의 Elmore 지연 척도는 얼마일까?" idea="출력 저항에는 전체 용량을, 배선 저항에는 끝 쪽 용량을 따로 곱한 다음 더한다." formula={String.raw`t_E=t_d+t_w`} annotatedFormula={String.raw`t_E=\underbrace{t_d}_{\text{출력 항}}+\underbrace{t_w}_{\text{배선 항}}`} operations={[{expression:String.raw`C_{\mathrm{all}}=120\,\mathrm{fF}`,annotation:"배선 100 fF와 입력 20 fF를 더한다."},{expression:String.raw`C_{\mathrm{end}}=70\,\mathrm{fF}`,annotation:"배선의 끝 절반 50 fF에 입력 20 fF를 보탠다."},{expression:String.raw`t_d=60\,\mathrm{ps}`,annotation:"500 Ω×120 fF의 값이다."},{expression:String.raw`t_w=14\,\mathrm{ps}`,annotation:"200 Ω×70 fF를 곱해 얻는다."},{expression:String.raw`t_E=74\,\mathrm{ps}`,annotation:"두 항 60 ps와 14 ps의 합이다."}]} terms={[{symbol:"tₑ",name:"Elmore 지연 척도",description:"실제 50% 전파 지연과는 다르다."},{symbol:"tᵈ",name:"출력 저항 항",description:"Rᵈ(Cʷ+Cᴸ)로 60 ps다."},{symbol:"tʷ",name:"배선 저항 항",description:"Rʷ(Cʷ/2+Cᴸ)로 14 ps가 된다."}]} assumptions={["한 가닥의 수동 RC 배선을 π 근사로 나타낸다.","저항·용량은 선형이라고 두며 유도성·인접 선 결합과 구동기 파형은 뺀다."]} interpretation="이 근사의 첫 모멘트는 74 ps다. 실제 50% 전파 지연을 알려면 파형을 따로 해석해야 한다." />
</section>

<section id="source" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 원문의 π 식에 같은 네 값 넣기</h2>
<CountOrderViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT 6.884 강의안 12쪽은 <code>Rdriver×Cw/2+(Rdriver+Rw)×(Cw/2+Cload)</code>로 두 경로를 센다. 시작 쪽에 500 Ω×50 fF=25 ps, 끝 쪽에 (500+200) Ω×(50+20) fF=49 ps를 넣으면 합이 74 ps로 앞의 계산과 같다.</p><p className="leading-7">8절에서는 저항을 기준으로 60+14를 더했고 원문 식은 용량의 위치를 기준으로 25+49를 더한다. 전개하면 둘 다 <code>Rdriver(Cw+Cload)+Rw(Cw/2+Cload)</code>가 된다. 같은 회로를 세는 순서만 바꿨으니 결과가 같을 수밖에 없다.</p><p className="leading-7">원문 13쪽에 실린 장비·공정 수치는 여기서 가정한 네 값과 다르다. 12쪽에서 가져온 것은 연결 관계와 식이고 수치는 따로 정해 넣었으므로, 식이 같다고 74 ps를 원문의 측정 결과라고 부를 수는 없다.</p></div>
</section>

<section id="length" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 길이가 두 배면 전체는 158 ps</h2>
<LengthDoublingViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">단면과 주변 구조가 같다고 두고 길이만 두 배로 하면 배선은 400 Ω·200 fF가 된다. 출력 저항 항은 500 Ω×(200+20) fF=110 ps, 배선 저항 항은 400 Ω×(100+20) fF=48 ps여서 합계 158 ps, 기준의 약 2.14배다.</p>
      <p className="leading-7">식에서 <strong>배선 자체 항 R<sub>w</sub>C<sub>w</sub>/2</strong>만 떼어 보면, R과 C가 각각 두 배라 곱이 네 배가 되어 10 ps에서 40 ps로 뛴다. 그런데 전체 74→158 ps에는 길이에 비례하는 출력 저항×배선 용량과 배선 저항×입력 용량, 길이와 무관한 출력 저항×입력 용량도 섞여 있어서 전체 지연이 네 배라고는 말할 수 없다.</p>
      <p className="leading-7"><em>‘배선 고유 항의 제곱 길이 효과’와 ‘회로 전체의 지연’은 서로 다른 숫자다.</em></p>
    </div>
</section>

<section id="materials" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 금속과 절연막은 식의 다른 자리를 바꾼다</h2>
<ShortExplainer spec={MATERIALS_HEAD_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">가상 기준에서 금속만 바꿔 배선 저항이 200→140 Ω이 되고 용량은 그대로라면 60+140×70 fF=69.8 ps다. 절연막만 바꿔 배선 용량이 100→50 fF가 되고 저항은 그대로라면 500×70 fF+200×45 fF=44 ps이고, 둘을 함께 바꾼 가정에서는 41.3 ps가 나온다. 재료를 바꾼 효과를 식에서 갈라 보려고 임의로 잡은 수치다.</p>
      <p className="leading-7">구리 배선과 유전율이 낮은 절연막을 고르는 이유가 여기에 있다. 다만 실제 공정의 저항은 선폭·두께·장벽층에, 용량은 간격과 층 구조에도 좌우된다. 인텔의 2002년 원문은 당시 특정 피치의 공정 비교에서 시트 저항과 RC 지연이 줄었다고 보고하는데, 그 값을 위에서 가정한 30% 저항 감소나 50% 용량 감소로 바꿔 읽으면 안 된다.</p>
      <p className="leading-7"><em>재료 이름만 볼 것이 아니라 완성된 배선의 R·C·기하를 함께 재야 한다.</em></p>
    </div><CitationBlock source="Intel Technology Journal, 2002 Vol. 6 No. 2, 130 nm logic interconnect, 원본 10–11쪽" citeKey={2} href="https://www.intel.com/content/dam/www/public/us/en/documents/research/2002-vol06-iss-2-intel-technology-journal.pdf">인텔의 원문은 당시 구리·FSG 낮은 유전율 배선을 동일 피치에서 비교해 시트 저항과 RC가 나아졌다고 보고한다. 본문 계산의 140 Ω·50 fF는 그 측정값에서 가져온 수치가 아니다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">원문 10쪽의 30%는 같은 금속 피치에서 비교한 시트 저항 감소이고 11쪽의 50%는 특정 비교에서의 RC 감소여서 서로 다른 측정량이다. 50%를 용량만 절반으로 줄었다는 뜻으로 읽을 수 없다. 본문에서 C를 100→50 fF로 둔 것은 이 차이를 연습하려고 따로 잡은 가정이다.</p></div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">12. 정확한 도착 시각은 파형과 배치에서 다시 구한다</h2>
<StepThresholdViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">배선을 뺀 가장 단순한 500 Ω·20 fF 회로에서조차 RC=10 ps는 50% 도달 시각과 다르다. 전압이 순간적으로 바뀌는 이상적인 경우에 50% 도달 시각은 RC×ln2≈6.93 ps다. 배선을 더해 저장 노드가 여럿이 된 회로에서는 첫 모멘트에 이 계수 하나를 곱한다고 정확한 답이 나오지 않는다.</p></div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
      <p className="leading-7">Elmore 식은 수동 RC망의 응답을 빠르게 비교하는 척도다. 실제 50% 도착 시각에는 구동 트랜지스터의 비선형 출력, 입력 스위칭 문턱, 인접 선 결합, 긴 선의 유도성, 버퍼 삽입과 층별 기하가 끼어든다. 그래서 배치를 마친 뒤 추출한 R·C망으로 파형과 타이밍을 다시 분석해야 한다.</p>
      <p className="leading-7">도핑·노광 글에서 본 것이 소자 자체를 만드는 조건이었다면, 여기서 더한 것은 소자 사이를 잇는 데 드는 시간이다. 남은 질문은 결함이 있을 때 몇 개의 다이가 실제로 동작하고, 패키징과 시험을 거친 뒤 몇 개가 남느냐다.</p>
      <p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 기준 74 ps에서 출력 저항이 담당하는 시간은 얼마일까? (답: 8·9절) 길이를 두 배로 했을 때 네 배가 되는 항은 무엇일까? (답: 10절) 배선 용량만 절반으로 하면 출력 저항 항은 얼마가 될까? (답: 11절)</p>
      <p className="leading-7"><Link to="/electronics/semiconductors/doping-and-thermal-budget#limits">앞 글의 확산 경계</Link>가 그랬듯 여기의 π 근사도 실제 구조를 측정한 뒤에 적용해야 한다.</p>
    </div>
</section>
</div>;
}
