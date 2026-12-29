import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_16 } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import ModernV2Viz from "./viz/ModernV2Viz";
import TeachCode from "./TeachCode";
import TwapWindowViz from "./viz/TwapWindowViz";
export default function FlashSwap(){return <div className="space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
<section id="flash-swap" data-teach-level="7"><h2>14. 먼저 받은 토큰도 같은 호출 안에서 갚아야 한다</h2>
      <ModernV2Viz mode="flash"/>
      <p>앞서 본 swap 코드에서 data가 비어 있지 않으면 토큰을 먼저 보낸 뒤 수신자의 <code>uniswapV2Call</code>을 호출한다. 수신자는 그 안에서 다른 거래를 처리하고 필요한 입력을 보낸다. 이후 Pair가 실제 잔액과 수수료를 반영한 곱을 검사하는 방식을 플래시 스왑(flash swap)이라고 한다.</p><p>같은 토큰을 100개 받고 그 토큰으로 갚는 예를 보자. 상환량 q에서 수수료를 뺀 0.997q가 100 이상이어야 하므로 q≥100/0.997≈100.3009027이다. 받은 100개 대비 비용 비율은 3/997≈0.3009027%다. 소수 6자리 토큰이면 부족하지 않게 100.300903으로 올려야 한다.</p><p>100개만 돌려주면 원금은 돌아왔어도 수수료 조건을 충족하지 못한다. 최상위 거래까지 이 실패가 전해지면 그 안의 상태 변경도 되돌아간다. 바깥 계약이 실패를 처리한다면 실패한 호출 범위와 그 밖의 처리를 구분해야 한다. V2 Pair의 lock은 swap·mint 등의 재진입을 제한하지만 임의의 외부 토큰 동작까지 모두 안전하다는 뜻은 아니다.</p><p>출력 전송, 콜백, 잔액 읽기, 조정한 곱 검사는 9절에서 본 swap 원문 159~186행의 순서다. 설명용 코드를 실제 구현처럼 제시하지 않았다.</p></section>
<section id="twap" data-teach-level="6"><h2>15. 누적 가격의 차이를 경과 시간으로 나눈다</h2>
      <TwapWindowViz/>
      <p>Pair는 이전 잔액의 비율에 경과 시간을 곱해 가격 누적값에 더한 뒤 잔액을 갱신한다. 서로 다른 두 시점의 누적값을 기록해 차이를 경과 시간으로 나누면 시간 가중 평균 가격(TWAP)을 얻는다. 현재 거래 한 건의 가격과는 다를 수 있다.</p><ExplainedFormula question="누적값이 1200에서 1800으로 늘고 300초가 지났다면 평균은 얼마일까?" idea="구간에 쌓인 가격과 시간의 곱을 경과한 초로 나누면 그 구간의 평균 가격이 나온다." formula={String.raw`P_{TWAP}=\frac{C(t_1)-C(t_0)}{t_1-t_0},\qquad C\leftarrow C+P_{old}\Delta t`}
            mobileFormula={String.raw`\begin{aligned}
P_{TWAP}&=\frac{C(t_1)-C(t_0)}{t_1-t_0},\\
C&\leftarrow C+P_{old}\Delta t
\end{aligned}`} annotatedFormula={String.raw`P_{TWAP}=\frac{\underbrace{C(t_1)-C(t_0)}_{\text{구간 가격 누적}}}{\underbrace{t_1-t_0}_{\text{경과 초}}}`} operations={[{expression:String.raw`P_{old}\Delta t`,annotation:"이전 잔액 비율로 구한 가격에 유지된 시간을 곱해 더한다."},{expression:String.raw`C(t_1)-C(t_0)`,annotation:"누적값의 차이 1800−1200=600이 해당 구간에 쌓인 몫이다."},{expression:String.raw`600/300`,annotation:"300초 동안의 평균 가격은 2다."}]} terms={[{symbol:"C",name:"가격 누적값",description:"실제 구현은 UQ112.112 고정 소수점 가격에 초를 곱해 누적한다."},{symbol:"P_{old}",name:"갱신 전 가격",description:"두 자산의 이전 잔액 비율이다."},{symbol:"\\Delta t",name:"경과 초",description:"32비트 시각의 모듈러 뺄셈으로 얻는다."}]} assumptions={["1200과 1800은 고정 소수점 배율을 제거한 설명용 값이다.","같은 Pair와 가격 방향의 누적값을 비교하고 경과 시간은 양수여야 한다."]} interpretation="평균은 2다. 토큰 순서, 소수 자릿수와 누적 배율을 맞춰야 한다. 현재가가 2이거나 어떤 주문이 2에 체결됐다는 뜻은 아니다."/><TeachCode codeKey="twap" label="이전 가격·시간 누적 실제 원문"/><p>원문의 _update는 이전 잔액으로 가격을 누적한 다음 새 실제 잔액을 저장한다. 기록의 최신성, 관측 구간, 풀의 자산 규모와 정수 넘침을 고려해 차이를 계산했는지 확인해야 한다. 구간이 0이면 나눌 수 없다. 작은 풀에서 짧게 관측하면 적은 비용으로도 가격이 왜곡될 수 있고 구간이 길어지면 가격 변화를 늦게 반영한다.</p></section>
<section id="uniswap-v2-release-gate" data-teach-level="7"><h2>16. 같은 입력에서 잔액과 실패 조건을 대조한다</h2>
      <ShortExplainer spec={SECTION_16} />
      <p>다른 구현을 검토할 때는 core와 Router의 정확한 커밋, Factory와 Pair 주소, 생성 코드 해시와 토큰 전송 규칙을 기록한다. 처음 입금과 비율이 어긋난 입금, 원하는 입력과 출력의 정수 반올림, 프로토콜 수수료의 활성화 여부를 나눠 검사한다.</p><p>콜백에서 상환량이 부족하거나 재진입하는 경우, 전송 수수료와 잔액 자동 변경, 여러 풀을 거친 뒤의 최저 수령량, 기한 경과와 32비트 시각이 한 바퀴 도는 경계도 확인한다. 같은 입력에서 실제 잔액과 저장한 잔액, LP 공급량, 이벤트와 실패 사유, 누적 가격을 대조한 뒤 가스 사용량을 비교한다. 여기서는 산술과 원문을 대조했으며 실제 EVM으로 이 목록 전체를 시험하지 않았다.</p><p>이미 배포된 V2 core를 임의로 이전 버전으로 되돌릴 수 있다고 가정하지 않는다. 새 Router나 별도 배포를 채택할 때 사용자 승인과 호출 경로를 확인하고 기존 경로를 유지할지 중단할지 구분한다.</p><ul className="list-disc space-y-3 pl-6"><li>A 100개를 넣고 B 100개를 요청하면 수수료를 반영한 검사를 통과할까? (7절)</li><li>A 100개와 B 300개를 추가로 넣은 사람은 LP 15를 받을까? (11절)</li><li>플래시 스왑으로 받은 100개만 그대로 돌려주면 충분할까? (14절)</li></ul></section>
</div>}
