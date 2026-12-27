import ShortExplainer from "@/components/viz/ShortExplainer";
import { BANKCAP_SPILL, BANKCAP_WEIGHTS, BANKCAP_CASH } from "./capital-requirements-and-systemic-risk/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ContagionViz from "./capital-requirements-and-systemic-risk/viz/ContagionViz";
import CapitalBufferViz from "./capital-requirements-and-systemic-risk/viz/CapitalBufferViz";
import WeightFloorViz from "./capital-requirements-and-systemic-risk/viz/WeightFloorViz";
import ProcyclicalityViz from "./capital-requirements-and-systemic-risk/viz/ProcyclicalityViz";

/**
 * 은행에 자본을 미리 쌓게 하는 이유와 손실이 번지는 경로
 *
 * 금융 카테고리의 마지막 글. 1편의 청구권 그물 그림으로 돌아가 그 그물이
 * 왜 규제 대상인지를 닫는다. 개별 감독 절차와 인증 체계는 이 글의 범위가
 * 아니며 CS 쪽 isms-aml 카테고리가 소유한다.
 */
export default function CapitalRequirementsAndSystemicRiskArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한 은행의 손실이 다른 은행으로 번지는 과정
        </h2>
        <ContagionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            첫 글에서 가계가 은행에, 은행이 중앙은행에 받을 돈이 있고 기업은 시장에서 자금을 조달하는 관계를 화살표로 그렸다. 감독기관이 은행에 자본을 미리 쌓으라고 하는 이유도 이 관계에서 찾을 수 있다.
          </p>

          <p className="leading-7">
            앞 글에서는 개인 투자자가 감수하는 위험의 값을 계산했다. 개인의 손실은 대체로 본인에게 돌아간다. 은행이 크게 손실을 보면 예금자가 돈을 돌려받지 못하거나 다른 금융기관이 결제받을 금액을 회수하지 못할 수 있다.
          </p>

          <p className="leading-7">
            어떤 대출을 내줄지는 은행이 결정하지만 그로 인해 생긴 비용은 다른 사람도 치른다. 각 은행이 스스로 정한 자본만으로는 사회 전체가 감수하는 손실에 충분히 대비하기 어려운 이유다.
          </p>
        </div>

        <ContentBoundary article="capital-requirements-and-systemic-risk" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>은행은 왜 미리 자본을 쌓아야 할까?</strong> 또 <strong>얼마나 쌓아야 하는지 무엇을 기준으로 정할까?</strong>
          </p>

          <p className="leading-7">
            먼저 은행의 손실이 누구에게 돌아가는지 살핀다. 이어 같은 금액이라도 위험에 따라 필요한 자본이 얼마나 달라지는지 계산한다. 끝으로 자본만으로 막기 어려운 지급 차질과 규제 때문에 대출이 위축될 수 있는 상황을 짚는다.
          </p>

          <p className="leading-7">
            여기서는 자본과 유동성에 관한 건전성 규제를 다룬다. 개별 금융기관의 정보보호 인증과 자금세탁방지 절차는 범위에서 제외한다. 정보보호 통제 체계는 <Link to="/cs/isms-aml/isms-overview">ISMS-P 관리체계</Link>에서 살펴볼 수 있다.
          </p>
        </div>
      </section>

      <section id="why-regulate" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 은행이 내린 결정에 다른 사람도 비용을 치른다
        </h2>
        <ShortExplainer spec={BANKCAP_SPILL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            은행이 자기자본을 얼마나 둘지 스스로 정한다고 하자. 자기자본은 주주의 몫이다. 이익이 같다면 자기자본이 커질수록 자기자본이익률은 낮아진다. 이 비율만 보면 주주에게는 적은 자본을 유지할 유인이 있다.
          </p>

          <p className="leading-7">
            예금보험도 은행의 선택에 영향을 준다. 한도 안에서 예금을 보호받는 사람은 은행의 재무 상태를 살필 유인이 줄어든다. 은행이 더 큰 위험을 져도 자금 조달 비용이 그만큼 오르지 않을 수 있다. 이익은 주주에게 돌아가지만 손실이 크면 예금보험도 일부를 부담할 수 있다.
          </p>

          <p className="leading-7">
            다른 이유는 손실이 번진다는 점이다. 은행이 무너지면 결제받을 돈이 남아 있던 다른 기관도 손해를 볼 수 있다. 은행이 자산을 급히 팔아 가격이 떨어지면 같은 자산을 가진 다른 기관의 평가액도 줄어든다. 결정에 참여하지 않은 쪽까지 이런 비용을 치르는 현상이 외부효과다.
          </p>
        </div>

        <TermBreakdown
          title="손실이 그 은행 밖으로 나가는 세 경로"
          items={[
            {
              term: "직접 익스포저",
              description:
                "무너진 기관에서 받을 돈이 남아 있으면 회수하지 못한 만큼 손실을 본다. 지급결제 글에서 본 미결제 잔액이 대표적이다.",
              example:
                "정산 시각 전에 상대가 무너지면 이미 넘긴 금액을 회수하지 못할 수 있다.",
              boundary:
                "상계와 최종성 규칙이 잘 설계되면 이 경로는 상당 부분 막을 수 있다.",
            },
            {
              term: "급매를 통한 전염",
              description:
                "한 기관이 자산을 급히 팔면 그 자산 가격이 내려가고, 같은 자산을 들고 있던 다른 기관의 평가액도 함께 깎인다.",
              example:
                "장부가 깎인 기관이 규제 비율을 맞추려 또 팔면 하락이 이어진다.",
              boundary:
                "서로 다른 기관이 같은 자산을 많이 들고 있을수록 강해지므로, 개별 기관의 건전성만 봐서는 크기를 알 수 없다.",
            },
            {
              term: "예상을 통한 전염",
              description:
                "한 은행이 무너지는 것을 보고 예금자들이 비슷한 은행도 위험하다고 판단해 인출에 나서는 경로이다.",
              example:
                "자산 구성이 닮은 은행에서 같은 인출이 연쇄적으로 일어난다.",
              boundary:
                "건전한 은행에서도 일어날 수 있다는 점에서 앞 글의 자기실현적 인출과 같은 성질이다.",
            },
          ]}
        />
      </section>

      <section id="loss-absorption" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 자산에서 부채를 뺀 자기자본이 먼저 손실을 흡수한다
        </h2>
        <CapitalBufferViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            자기자본은 은행의 자산에서 부채를 뺀 차액이다. 자본을 더 쌓으면 은행 자산의 가치가 떨어질 때 주주가 먼저 부담할 수 있는 금액이 커진다. 금고에 현금을 얼마나 두는가는 별도로 판단한다.
          </p>

          <p className="leading-7">
            자기자본이 자산의 8%라면 자산 가치가 8% 떨어질 때까지 주주 몫이 줄어든다. 손실이 이 선을 넘으면 예금과 그 밖의 부채를 모두 갚을 자산이 남지 않는다. 실제로 어떤 채권자가 얼마를 부담할지는 변제 순위와 보호 제도에 따라 달라진다.
          </p>

          <p className="leading-7">
            기존 연재 7편에서 본 청구권의 변제 순위를 거꾸로 살피면 된다. 단순화한 사례에서는 보통주가 먼저 손실을 흡수하고 그다음은 후순위 채권, 이어 일반 채권과 예금 순이다. 자본의 질을 판단할 때도 각 항목이 언제 얼마까지 손실을 흡수할 수 있는지 따진다.
          </p>
        </div>

        <ExplainedFormula
          question="자산 가치가 얼마나 떨어질 때까지 자기자본으로 손실을 감당할까?"
          idea="자기자본은 자산에서 부채를 뺀 금액이다. 부채가 그대로라면 자산 가치가 떨어진 만큼 자본이 줄어든다. 자본이 0이 될 때까지 감당할 수 있는 손실을 총자산으로 나누면 자산 대비 자기자본비율이 나온다."
          formula={String.raw`\ell^{*} = \frac{E}{A} \quad \text{where} \quad E = A - D`}
            mobileFormula={String.raw`\begin{aligned}E&=A-D\\\ell^{*}&=\frac{E}{A}\end{aligned}`}
          annotatedFormula={String.raw`\ell^{*} = \frac{\overbrace{E}^{\text{먼저 깎이는 층의 두께}}}{\underbrace{A}_{\text{깎일 수 있는 자산 전체}}}`}
          operations={[
            {
              expression: String.raw`A - D`,
              annotation: [
                "자산에서 갚아야 할 것을 빼 주주 몫을 구한다.",
                "차액이 0이면 자본을 모두 쓴 상태다. 손실이 더 나면 자산으로 부채 전액을 갚을 수 없다.",
              ],
            },
            {
              expression: String.raw`\frac{E}{A}`,
              annotation: [
                "자기자본을 총자산으로 나누면 자기자본이 흡수할 수 있는 손실률이 나온다.",
                "나눗셈 덕분에 규모가 다른 은행들을 같은 자로 비교할 수 있다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`A`,
              name: "자산",
              description: "은행이 받을 권리의 총액이며 가치가 깎일 수 있는 대상이다.",
            },
            {
              symbol: String.raw`D`,
              name: "부채",
              description:
                "예금과 차입 등 갚아야 할 총액이며 액면이 정해져 있어 자산이 깎여도 줄지 않는다.",
            },
            {
              symbol: String.raw`E`,
              name: "자기자본",
              description: "자산에서 부채를 뺀 차액이며 손실을 먼저 받는 층이다.",
            },
            {
              symbol: String.raw`\ell^{*}`,
              name: "감당 가능한 자산 손실률",
              description:
                "자산 손실률이 이 비율을 넘지 않으면 주주 몫만 줄어든다.",
            },
          ]}
          assumptions={[
            "부채의 액면이 고정되어 있다고 둔다. 손실을 분담하도록 설계된 부채가 있으면 완충 층이 더 두꺼워진다.",
            "자산 가치가 장부에 제때 반영된다고 둔다. 부실이 인식되지 않으면 자본비율이 실제보다 높게 보인다.",
            "자산 전체가 같은 비율로 깎인다고 둔다. 실제로는 자산 종류마다 손실 정도가 다르다.",
          ]}
          interpretation="자산 100에서 부채 92를 빼면 자본은 8이다. 총자산의 8%에 해당하는 손실까지 주주가 감당할 수 있다. 이 계산만으로는 은행이 보유한 안전자산의 양을 알 수 없다. 같은 8%라도 어떤 자산이 얼마나 손실을 볼지에 따라 실제 여유는 달라진다."
        />

      </section>

      <section id="rwa" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 은행이 보유한 자산의 위험에 따라 요구 자본을 계산한다
        </h2>
        <ShortExplainer spec={BANKCAP_WEIGHTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            국채 100억 원과 신용대출 100억 원은 장부에 같은 100억 원으로 잡혀도 손실 가능성이 다르다. 자산별 금액에 위험 가중치를 곱한 뒤 더하면 자본비율의 분모로 쓸 <strong>위험가중자산</strong>이 나온다.
          </p>

          <p className="leading-7">
            이 예에서 가중치가 0이면 해당 자산은 이 분모에 기여하지 않는다. 가중치가 100%면 자산 금액이 그대로 들어간다. 같은 총자산이라도 가중치가 높은 자산을 많이 가진 은행은 같은 비율을 지키려면 자본이 더 필요하다.
          </p>

          <p className="leading-7">
            문제는 누가 어떻게 가중치를 정하느냐다. 은행은 실제 위험이 그대로여도 가중치가 낮은 자산으로 옮길 유인이 있다. 규제 당국은 이런 행동에 따라 기준을 보완해 왔다.
          </p>
        </div>

        <ExplainedFormula
          question="같은 금액이라도 위험이 다른 자산들에 자본을 어떻게 요구할 것인가?"
          idea="자산마다 손실 가능성이 다르므로 금액을 그대로 더하지 않고 위험 가중치를 곱해 더한다. 그렇게 만든 분모로 자본을 나누면, 같은 비율을 요구해도 위험한 자산을 담은 은행이 더 많은 자본을 쌓게 된다."
          formula={String.raw`CAR = \frac{C}{\sum_i w_i A_i}, \qquad CAR \ge \text{최저 기준}`}
            mobileFormula={String.raw`\begin{aligned}CAR&=\frac{C}{\sum_i w_i A_i}\\CAR&\ge \text{최저 기준}\end{aligned}`}
          annotatedFormula={String.raw`CAR = \frac{\overbrace{C}^{\text{손실을 먼저 받는 자본}}}{\underbrace{\sum_i w_i A_i}_{\text{위험으로 환산한 자산}}}`}
          operations={[
            {
              expression: String.raw`w_i A_i`,
              annotation: [
                "자산 금액에 그 자산의 위험 가중치를 곱해 위험 기준 크기로 바꾼다.",
                "가중치가 0인 자산은 이 계산의 분모에 들어가지 않는다. 별도의 레버리지 비율에는 반영될 수 있다.",
              ],
            },
            {
              expression: String.raw`\sum_i w_i A_i`,
              annotation: [
                "모든 자산의 위험 환산액을 더해 은행 전체가 진 위험의 크기를 만든다.",
                "이 단순 합산식에는 자산 간 위험이 상쇄되는 효과가 직접 드러나지 않는다.",
              ],
            },
            {
              expression: String.raw`\frac{C}{\sum_i w_i A_i}`,
              annotation: [
                "완충재를 위험 크기로 나눠, 규모가 다른 은행을 같은 기준으로 견준다.",
                "분모가 위험이므로 같은 자본으로도 안전한 자산만 담으면 비율이 높아진다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`C`,
              name: "규제 자본",
              description:
                "손실을 먼저 받기로 되어 있는 항목만 인정한다. 보통주 자본이 가장 질이 높은 층이다.",
            },
            {
              symbol: String.raw`w_i`,
              name: "위험 가중치",
              description:
                "자산 종류별로 정해진 계수다. 표준화된 값을 쓰기도 하고 은행의 내부 모형으로 산출하기도 한다.",
            },
            {
              symbol: String.raw`A_i`,
              name: "각 자산의 금액",
              description: "장부에 적힌 익스포저 금액이다.",
            },
          ]}
          assumptions={[
            "위험 가중치가 실제 손실 가능성을 잘 반영한다고 둔다. 이 전제가 깨지면 비율이 높아도 안전하지 않는다.",
            "자산 사이의 상관을 명시적으로 다루지 않는다. 앞 글에서 본 대로 위기에는 상관이 함께 올라간다.",
            "장부에 잡히지 않는 익스포저가 없다고 둔다. 부외 항목이 많으면 분모가 실제 위험보다 작아진다.",
          ]}
          interpretation="자본이 8인 은행이 국채 50(가중치 0)과 기업대출 50(가중치 100%)을 보유했다고 가정하자. 위험가중자산은 50이고 자본비율은 16%다. 전부 기업대출이면 분모가 100으로 커져 비율은 8%가 된다. 실제 위험에 비해 가중치가 낮으면 은행이 안전해지지 않아도 비율이 높아 보인다. 그래서 가중치를 쓰지 않는 비율도 함께 확인한다."
        />

        <div id="gaming-the-weights" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            분모가 줄어도 실제 위험이 그대로라면?
          </h3>
          <WeightFloorViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              가중치만 낮아져도 분모가 줄어 비율은 오른다. 그래서 위험 가중치를 쓰지 않는 레버리지 비율에도 최저 기준을 둔다. 이 예에서는 두 기준에 모두 인정되는 자본만 있다고 가정한다. 그러면 두 계산에서 더 큰 금액을 요구하는 쪽이 실제 제약이 된다.
            </p>
          </div>

          <AlgorithmBlock
            title="한 은행이 요구 자본을 맞추는지 판정하는 절차"
            input={[
              "자산별 종류와 금액, 적용하는 위험 가중치",
              "보통주 자본을 포함한 자본 항목과 손실 흡수 순위",
              "위험 기준 비율과 단순 비율의 최저 기준",
            ]}
            steps={[
              {
                code: "자본을 손실 흡수 순위대로 층으로 나눈다. 먼저 깎이지 않는 항목은 제외한다.",
                note: "어떤 조건에서 어느 순서로 손실을 흡수하는지 살펴야 규제 자본의 질을 알 수 있다.",
              },
              {
                code: "위험가중자산 = sum over i of w_i × A_i. 부외 항목도 환산해 더한다.",
                note: "장부에 안 잡히는 약정·보증도 손실이 날 수 있으므로 일정 방식으로 환산해 분모에 넣는다. 빠뜨리면 분모가 실제 위험보다 작아진다.",
              },
              {
                code: "위험 기준 비율 = 자본 ÷ 위험가중자산. 최저 기준과 비교한다.",
                note: "앞의 식으로 자산의 위험에 견줘 충분한 자본을 갖췄는지 확인한다.",
              },
              {
                code: "단순 비율 = 기본자본 ÷ 총 익스포저. 위험 가중치를 적용하지 않고 별도 최저 기준과 비교한다.",
                note: "가중치가 실제 위험을 작게 나타내는 경우에도 이 기준이 남는다. 이 예에서는 두 계산에 같은 자본을 쓰므로 더 큰 금액을 요구하는 쪽이 제약이 된다.",
              },
              {
                code: "스트레스 시나리오를 적용해 자본비율을 다시 계산하고, 그 상태에서도 최저 기준을 넘는지 본다.",
                note: "평상시 숫자만 보면 정확히 필요할 때 모자란다. 앞 글에서 본 대로 위기에는 상관이 올라가 손실이 함께 몰리기 때문이다.",
              },
            ]}
            output="평상시와 스트레스 상황 각각에서의 자본비율과, 두 판정 가운데 실제로 구속력을 갖는 기준"
          />
        </div>
      </section>

      <section id="liquidity" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 자본이 충분한 은행도 오늘 내줄 현금이 모자랄 수 있다
        </h2>
        <ShortExplainer spec={BANKCAP_CASH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            기존 연재 3편에서 본 만기 불일치를 떠올려 보자. 자본이 충분해도 은행이 대출금을 회수할 날보다 예금자가 돈을 찾는 날이 앞서면 현금이 모자랄 수 있다. 자산을 급히 팔면 가격이 떨어져 다른 금융기관까지 손실을 본다.
          </p>

          <p className="leading-7">
            건전성 규제에서는 손실을 견디는 능력과 제때 현금을 내주는 능력을 따로 살핀다. 단기 유출에 대비해 빨리 현금으로 바꿀 수 있는 자산을 확보하도록 한다. 자금 조달을 지나치게 단기에 의존하지 않도록 안정적으로 조달한 자금의 비중도 따진다.
          </p>

          <p className="leading-7">
            규모가 크고 다른 기관과 연결이 많으며 대신할 곳도 마땅치 않은 은행이 무너지면 피해가 널리 번진다. 이런 시스템적 중요 은행에는 더 높은 자본 기준이 적용된다.
          </p>
        </div>

        <CitationBlock
          source="Basel Committee on Banking Supervision · Basel III (BIS)"
          citeKey={1}
          href="https://www.bis.org/bcbs/basel3.htm"
        >
          2007~09년 금융위기에 대응해 바젤은행감독위원회가 마련한 국제 기준이다. 위험 기준 자본 요건과 가중치를 쓰지 않는 레버리지 비율, 단기 유출에 대비하는 유동성커버리지비율과 자금 조달의 안정을 위한 순안정자금조달비율을 다룬다. 경기대응 완충자본과 시스템적 중요 은행에 관한 기준도 포함한다. 국제적으로 활동하는 은행에 적용하는 최저 기준이다. 적용 시기와 세부 수치는 각국이 정하므로 특정 국가의 규제 수준을 이 문서로 인용할 수 없다.
        </CitationBlock>

        <div id="two-axes" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            자본과 유동성은 각각 어떤 위험에 대비할까?
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              예금보험과 최종대부자가 서로 다른 문제에 대응했듯 자본 규제와 유동성 규제도 막으려는 위험이 다르다. 대출 손실이 커진 은행과 갑자기 인출 요구가 몰린 은행을 비교해 보자.
            </p>
          </div>

          <TermBreakdown
            title="자본 규제와 유동성 규제의 역할 구분"
            items={[
              {
                term: "자본 규제",
                description:
                  "자산 가치가 깎였을 때 그 손실을 예금자보다 먼저 받아 낼 층을 미리 두껍게 만들어 둔다. 막는 것은 지급 불능이다.",
                example:
                  "대출 부실로 자산 가치가 5% 줄어도 자기자본이 자산의 8%라면 손실은 주주 몫에서 흡수할 수 있다.",
                boundary:
                  "손실을 견디는 능력이지 오늘 현금을 내줄 능력이 아니므로, 자본이 두꺼워도 인출이 몰리면 지급하지 못할 수 있다.",
              },
              {
                term: "유동성 규제",
                description:
                  "짧은 기간에 빠져나갈 수 있는 자금을 추정하고, 그만큼을 빨리 팔 수 있는 자산으로 들고 있게 한다. 막는 것은 급매와 지급 정지이다.",
                example:
                  "한 달 치 순유출 추정액만큼 국채처럼 바로 현금화되는 자산을 보유하게 한다.",
                boundary:
                  "손실 자체를 막지는 못한다. 자산이 실제로 부실해졌다면 유동성이 아무리 많아도 결국 자본이 깎인다.",
              },
            ]}
          />
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          경기가 나쁠 때 대출을 더 줄이는 악순환에 어떻게 대비할까?
        </h2>
        <ProcyclicalityViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            경기가 나빠지면 대출 손실로 분자인 자본이 줄어들 수 있다. 동시에 위험 가중치가 오르면 분모인 위험가중자산이 커진다. 자본을 더 조달하기 어려운 은행들이 비율을 맞추려고 대출을 줄이거나 자산을 팔면 경기가 더 나빠질 수 있다.
          </p>

          <p className="leading-7">
            경기 변화에 은행이 대응하는 과정에서 그 변화가 더 커지는 성질을 경기순응성이라고 한다. 이를 완화하는 장치가 경기대응 완충자본이다. 신용이 과도하게 늘어날 때 자본을 더 쌓게 했다가 위험이 현실로 나타날 때 추가 요건을 낮춰 손실을 흡수할 여유를 준다.
          </p>
        </div>

        <ProgressiveDetail
          title="왜 규제 기준을 계속 보완할까?"
          preview="위험을 재는 방식이 바뀌면 금융기관이 자산을 선택하는 기준도 달라질 수 있다."
        >
          <p className="leading-7">
            은행은 가중치가 낮은 자산으로 옮겨 갈 유인이 있다. 규제 대상을 은행으로 한정하면 같은 활동이 은행 밖으로 옮겨 갈 수도 있다. 측정한 위험은 줄어도 실제 위험은 그대로 남거나 관찰하기 어려워진다.
          </p>
          <p className="leading-7">
            가중치를 쓰는 비율과 쓰지 않는 비율을 함께 살피는 이유가 여기에 있다. 평상시의 비율을 계산한 뒤에는 시장이 크게 흔들리는 상황도 가정해 다시 계산한다. 한 지표가 놓친 위험을 다른 지표로 확인할 수 있다.
          </p>
          <p className="leading-7">
            기준을 정하면 금융기관의 행동이 달라지고 그 행동이 다시 규제 기준에 영향을 준다. 금융 규제를 읽을 때는 기준 수치와 함께 그 수치가 바꾸는 행동을 살핀다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            처음에는 돈이 무엇이며 어떻게 생겨나고 어떤 가격으로 오가는지 살폈다. 이어 돈을 받을 권리에 값을 매기고 그 값이 얼마나 달라질 수 있는지 살펴보았다. 이때 자본을 쌓게 하는 이유는 한 은행의 손실이 다른 기관까지 번질 수 있기 때문이다.
          </p>

          <p className="leading-7">
            첫 글 <Link to="/finance/money/money-as-a-claim#overview">돈은 누군가의 빚이다</Link>의 그림으로 돌아가 보자. 은행이 부실해지면 어느 화살표를 따라 손실이 번질지, 그전에 누가 손실을 얼마나 감당할 수 있을지 계산해 볼 수 있다.
          </p>
        </div>
      </section>
    </div>
  );
}
