import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2, SECTION_3, SECTION_4, SECTION_5, SECTION_8, SECTION_9 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import ModernV2Viz from "./viz/ModernV2Viz";
import TeachCode from "./TeachCode";
import SwapProductCheckViz from "./viz/SwapProductCheckViz";
import DivergenceValueViz from "./viz/DivergenceValueViz";
export default function Overview(){return <div className="mb-16 space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
<section id="overview" data-teach-level="S"><h2>1. 두 자산을 모아 둔 풀에서 상대 주문을 기다리지 않고 교환한다</h2>
      <ShortExplainer spec={SECTION_1} />
      <p>토큰 A를 B로 바꿀 때마다 B를 팔려는 사람을 기다리면 거래가 늦어진다. 두 토큰을 모아 둔 계약에 교환 규칙을 정해 두면 상대 주문이 동시에 들어오지 않아도 된다. 한쪽이 쉽게 바닥나지 않도록 풀에서 많이 가져간 자산은 다음 교환에서 더 비싸진다.</p><p>Uniswap V2는 두 자산의 잔액으로 이 규칙을 구현한다. A를 넣고 B를 받는 거래에서 출발해 자산을 맡긴 사람의 지분과 수수료를 살펴보자. 가격 구간별로 자산을 공급하는 방식은 <Link to="/cs/blockchain/uniswap-v3">Uniswap V3</Link>에서 이어진다.</p></section>
<section id="black-box" data-teach-level="B"><h2>2. 토큰을 넣고 받은 뒤 남은 잔액을 확인한다</h2>
      <ShortExplainer spec={SECTION_2} />
      <ol className="list-decimal space-y-3 pl-6"><li>입력을 준비할 때는 보낼 토큰과 받을 최소 수량을 정한다.</li><li>교환하면 계약에 입력이 들어가고 정해진 수량이 수신자에게 나간다.</li><li>계약은 실제 남은 토큰을 세어 교환이 규칙에 맞는지 검사한다.</li><li>통과하면 새 잔액을 저장하고 실패하면 이 거래를 되돌린다.</li></ol><p>교환 전에 계산한 견적과 교환 뒤 실제 잔액으로 한 검사를 같은 숫자로 비교해 보자.</p></section>
<section id="case" data-teach-level="0"><h2>3. 1000개씩 있는 풀에 A 100개를 넣으면 B는 얼마나 나올까?</h2>
      <ShortExplainer spec={SECTION_3} />
      <p>계약에 A와 B가 각각 1000개 들어 있고 사용자가 A 100개를 넣고 B를 받는다고 가정한다. V2의 입력 수수료 0.3%를 반영해 가격을 계산할 때 쓰는 A는 99.7개다. 받을 B는 약 90.661개이고, 계약에는 A 1100개와 B 약 909.339개가 남는다.</p><p>A와 B를 1대1로 바꾼다고 보고 B 100개를 빼면 잔액 검사를 통과하지 못한다. 거래 자체가 두 자산의 비율을 바꾸며 계약은 수수료를 반영한 잔액의 곱을 검사한다. 두 토큰 모두 소수 여섯 자리까지 나눌 수 있다고 가정하면 정수로 표시한 입력은 A 100000000단위, 출력은 B 90661089단위다. 즉 B 90.661089개를 받는다.</p><p>수수료를 뺀 99.7은 계산용 값이다. 실제로 들어온 A 100개 중 0.3개를 곧바로 다른 주소로 보냈다는 뜻은 아니다. 이 사례에서는 산술만 검산했으며 실제 체인에서 거래를 실행하지 않았다.</p></section>
<section id="parts" data-teach-level="1"><h2>4. 교환 경로를 안내하는 계약과 자산을 보관하는 계약</h2>
      <ShortExplainer spec={SECTION_4} />
      <p>사용자는 보낼 수량과 받을 주소, 허용할 최소 수량을 정한다. 경로 안내 계약은 예상 수량을 계산하고 토큰을 옮기며, 두 자산을 보관한 계약은 거래 뒤 실제 잔액이 규칙을 만족하는지 살핀다. 자산을 맡긴 참여자는 풀 전체에 대한 지분을 받는다.</p><p>보관 계약이 기억하는 이전 잔액과 현재 토큰 계약에서 읽은 잔액도 다를 수 있다. A의 이전 값이 1000이고 현재 잔액이 1100이라면 이번에 들어온 양은 100이다. 이 차이를 무시하면 어떻게 될까?</p></section>
<section id="why-parts" data-teach-level="2"><h2>5. 사용자가 보낸 수량과 풀에 들어온 수량은 다를 수 있다</h2>
      <ShortExplainer spec={SECTION_5} />
      <p>전송할 때 수수료를 떼는 토큰이라면 사용자가 100을 보내도 풀에는 99만 들어올 수 있다. 100을 다 받았다고 계산하면 B를 너무 많이 내주게 된다. 그래서 계약은 남은 잔액으로 실제 입력량을 확인한다.</p><p>먼저 실행된 거래가 잔액을 바꾸면 처음 견적과 실제 받을 양이 달라진다. 사용자가 정한 최저 수령량과 시간 제한이 실행을 허용하는 조건이다. 이 조건을 누가 확인할까?</p></section>
<section id="names" data-teach-level="3"><h2>6. Pair가 자산을 보관하고 Router가 교환을 연결한다</h2>
      <ModernV2Viz mode="swap"/>
      <dl className="space-y-4"><div><dt className="font-semibold">두 자산의 보관·검사 계약 → Pair</dt><dd>토큰을 정렬해 token0과 token1로 나누고 저장해 둔 이전 잔액(reserve)과 실제 잔액(balance)을 비교한다. 여기서는 A가 token0이다.</dd></div><div><dt className="font-semibold">경로와 사용자 조건을 처리하는 계약 → Router</dt><dd>한 개 또는 여러 Pair를 거치는 교환 수량을 계산해 입력을 전달한다.</dd></div><div><dt className="font-semibold">Pair 생성 담당 → Factory</dt><dd>같은 두 토큰 조합에 대응하는 Pair를 만들고 찾는다.</dd></div><div><dt className="font-semibold">자산 공급자와 지분 → LP·LP token</dt><dd>유동성 공급자(Liquidity Provider)가 자산을 맡기고 풀의 일부를 돌려받을 지분을 보유한다.</dd></div><div><dt className="font-semibold">항상 검사할 관계 → invariant</dt><dd>V2에서는 수수료를 반영한 잔액의 곱이 거래 전 기준보다 작아져서는 안 된다.</dd></div></dl><ContentBoundary article="uniswap-v2"/></section>
<section id="swap-trace" data-teach-level="4"><h2>7. 같은 100개 입력을 견적과 실제 잔액에서 확인한다</h2>
      <SwapProductCheckViz/>
      <p>Router는 이전 잔액 1000·1000으로 출력 90.661089 B를 계산한다. 사용자가 정한 최저 수령량보다 적으면 진행하지 않는다. 조건을 통과하면 A 100개를 Pair로 보내고 B를 내줄 것을 요청한다.</p><p>Pair가 B를 보낸 뒤 A의 실제 잔액은 1100이므로 이번 입력은 1100−1000=100이다. B는 909.338911이 남고 B로 넣은 양은 없다. 수수료를 반영한 두 잔액의 곱이 기준을 충족해야 새 잔액을 저장한다. 충족하지 못하면 해당 호출이 실패한다.</p><p>Router가 B 100개를 요청했다면 조정한 잔액의 곱은 1099.7×900=989730이다. 이전 곱 1000000보다 작으므로 검사를 통과할 수 없다. 다음 식으로 최대 출력이 90.661개 근처인 이유를 확인해 보자.</p></section>
<section id="swap-formula" data-teach-level="5"><h2>8. 받을 양을 구할 때 왜 분모에도 입력이 들어갈까?</h2>
      <ShortExplainer spec={SECTION_8} />
      <p>교환 전 A와 B의 잔액을 x와 y, 입력을 Δx, 출력을 Δy라고 하자. 가격 계산에 쓰는 A의 잔액은 x+0.997Δx이고 남은 B는 y−Δy다. 두 잔액의 곱이 xy와 같아지는 지점에서 최대로 받을 수 있는 양을 구한다. 식을 전개하면 0.997Δx·y=(x+0.997Δx)Δy가 된다.</p><ExplainedFormula question="입력을 100 늘리면 출력도 100 늘어날까?" idea="입력이 커지면 풀에 남는 자산의 비율도 달라진다. 그래서 출력 계산의 분모에도 입력이 들어간다." formula={String.raw`\Delta y=\frac{997\Delta x\,y}{1000x+997\Delta x}`}
            mobileFormula={String.raw`\Delta y=\frac{997\Delta x\,y}{1000x+997\Delta x}`} annotatedFormula={String.raw`\Delta y=\frac{\underbrace{997\Delta x}_{\text{수수료 반영 입력}}\,y}{\underbrace{1000x+997\Delta x}_{\text{교환 뒤 유효 입력 잔액}}}`} operations={[{expression:String.raw`997\Delta x`,annotation:"1000을 기준으로 입력의 0.3%를 뺀 997만큼을 가격에 반영한다."},{expression:String.raw`1000x+997\Delta x`,annotation:"기존 A 잔액에 유효 입력을 더해 거래로 바뀐 잔액을 반영한다."},{expression:String.raw`997\Delta x\,y/(1000x+997\Delta x)`,annotation:"기존 B에서 유효 입력이 차지하는 비율만큼 최대로 꺼낼 수 있다."}]} terms={[{symbol:"x,y",name:"거래 전 reserve",description:"각 토큰의 같은 시점 잔액이다. 토큰 순서를 고정한다."},{symbol:"\\Delta x",name:"실제 입력",description:"현재 잔액에서 확인한 입력량이다."},{symbol:"\\Delta y",name:"출력량",description:"수수료를 반영한 검사에서 허용한 B의 양이다."}]} assumptions={["이 예에서는 한쪽 토큰만 입력하고 일반적인 전송 동작을 가정한다.","토큰의 소수 자릿수를 반영한 정수로 계산하며 입력을 고정하면 출력 수량은 내림한다."]} interpretation="유효 입력은 99.7이고 출력은 약 90.661이다. 실제 A는 1100이므로 수수료가 남아 조정 전 잔액의 곱은 커진다. 코드는 소수 대신 정수 1000과 997을 쓴다."/></section>
<section id="swap-source" data-teach-level="6"><h2>9. 정수 100000000을 넣어 코드의 계산을 확인한다</h2>
      <ShortExplainer spec={SECTION_9} />
      <p><code>getAmountOut</code>은 입력에 997과 reserveOut을 곱해 분자를 만든다. 분모는 reserveIn×1000에 수수료를 반영한 입력을 더한 값이다. A와 B 1000개를 정수 1000000000으로 표시하고 입력에 100000000을 넣으면 나눗셈 결과는 90661089다.</p><TeachCode codeKey="quote" label="getAmountOut 실제 원문"/><p>Pair의 <code>swap</code>은 이 공식을 다시 호출하지 않는다. 출력 뒤 실제 잔액을 읽어 입력을 역산한 다음 <code className="[overflow-wrap:anywhere]">balance0×1000−amount0In×3</code>과 다른 쪽 조정값의 곱을 검사한다. 7절의 A 1100과 입력 100을 대입하면 같은 조건이 나온다. 코드 패널에 적용할 때는 모든 수량을 토큰의 정수 단위로 바꾼다.</p><TeachCode codeKey="swap" label="입력 관측·조정 곱 실제 원문"/><div id="paper-uniswap-v2-whitepaper"><CitationBlock source="Adams, Zinsmeister, Robinson · Uniswap v2 Core, 2020, §3.2" citeKey={1} href="https://app.uniswap.org/whitepaper.pdf"><p>백서에서는 핵심 계약이 거래의 유효성을 검사하고 주변 계약이 구체적인 거래 방법을 정한다. 이 예에서도 Router의 출력 계산과 Pair의 실제 잔액 검사를 나눠 읽는다.</p></CitationBlock></div><p>core v1.0.1이 가리키는 커밋 4dd5906과 periphery ed24991의 원본을 보존했다. 여기서 대조한 범위는 원본 코드의 분기와 정수 계산까지다. 배포 주소의 코드를 확인하거나 EVM으로 교환을 실행하는 시험은 따로 해야 한다.</p></section>
<section id="divergence-loss" data-teach-level="7"><h2>10. 풀에 맡긴 자산과 그대로 보유한 자산의 가치를 비교한다</h2>
      <DivergenceValueViz/>
      <p>앞의 거래와 별개로 A와 B가 처음 1000개씩 있던 풀을 생각해 보자. 수수료를 제외하고 B로 나타낸 A의 외부 가격만 두 배가 됐다고 가정한다. 가격을 맞춘 뒤 xy=1000000과 y/x=2를 함께 만족하는 잔액은 A 약 707.107개와 B 약 1414.214개다. 풀 전체의 가치는 약 2828.427 B이고 처음 자산을 그대로 보유했다면 3000 B다.</p><ExplainedFormula question="그대로 보유했을 때보다 얼마나 적을까?" idea="외부 가격에 맞춰 조정된 풀의 가치 2√r을 초기 자산을 그대로 보유한 가치 1+r로 나눈다." formula={String.raw`IL(r)=\frac{2\sqrt r}{1+r}-1`}
            mobileFormula={String.raw`IL(r)=\frac{2\sqrt r}{1+r}-1`} annotatedFormula={String.raw`IL(r)=\frac{\underbrace{2\sqrt r}_{\text{조정된 풀 가치}}}{\underbrace{1+r}_{\text{그대로 보유한 가치}}}-1`} operations={[{expression:String.raw`2\sqrt r`,annotation:"잔액의 곱이 일정하고 새 가격비가 r일 때 두 자산의 합산 가치를 구한다."},{expression:String.raw`1+r`,annotation:"초기 자산을 그대로 보유했을 때의 가치를 구한다."},{expression:String.raw`2\sqrt r/(1+r)-1`,annotation:"풀의 가치가 그대로 보유한 가치의 몇 배인지 구하고 1을 빼 상대적인 차이를 나타낸다."}]} terms={[{symbol:"r",name:"가격 변화 비율",description:"A의 가격을 B로 나타냈을 때 처음의 몇 배인지 뜻한다."},{symbol:"IL",name:"보유 대안 대비 차이",description:"같은 초기 자산을 그대로 보유한 가치와 LP 지분의 가치를 비교한다."}]} assumptions={["두 자산의 초기 가치 비율이 50:50이고 수수료와 거래 마찰을 제외하며 가격비가 새 외부 가격에 맞춰졌다고 가정한다."]} interpretation="r=2이면 2√2/3−1≈−5.72%다. 풀 가치가 처음 2000 B보다 커졌어도 그대로 보유한 3000 B에는 못 미친다. 실제 수수료와 비용은 평가 시점과 기준을 맞춰 더해야 한다."/><p>풀에 맡길 때와 그대로 보유할 때의 가치가 달라졌다. 새로운 참여자가 자산을 맡기면 기존 참여자의 몫을 부당하게 줄이지 않고 지분을 얼마나 줄 수 있을까?</p></section>
</div>}
