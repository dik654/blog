import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SMOKE_BOOK, SMOKE_LIMIT, SMOKE_OPEN } from "./externalities-and-social-cost/viz/sectionHeads.shorts";
import SocialCostViz from "./externalities-and-social-cost/viz/SocialCostViz";
import CoaseViz from "./externalities-and-social-cost/viz/CoaseViz";
import PricingInViz from "./externalities-and-social-cost/viz/PricingInViz";

/**
 * 생산자가 적지 않은 비용은 누가 낼까?
 *
 * 경제 시리즈 6편. 5편이 전제로 둔 "한 사람의 결정이 남의 숫자를 바꾸지
 * 않는다"가 깨지는 첫 경우다. 두 비용의 분리, 과잉의 크기, 값에 얹는 길과
 * 권리를 정해 협상시키는 길까지가 범위다. 상대를 특정할 수 없는 경우는 7편.
 */
export default function ExternalitiesAndSocialCostArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          네 번째 물건을 만들 때 이웃이 잃는 것
        </h2>
        <SocialCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글의 시장에서는 각자 가격 하나만 보고도 거래할 수량을 정했다. 거기에는 한 사람의 결정이 남의 비용이나 최대 금액을 바꾸지 않는다는 가정이 있었다.
          </p>

          <p className="leading-7">
            이번에는 물건을 하나 만들 때마다 매연이 나오고 이웃이 그 매연을 마신다고 하자. 생산자의 장부에는 이웃이 입는 피해가 적히지 않는다.
          </p>

          <p className="leading-7">
            시장에서는 장부에 적힌 비용을 기준으로 가격이 정해진다. 첫 그림에서 네 번째 물건을 만드는 비용은 7이지만 이웃의 피해 2까지 합하면 9다.
          </p>
        </div>

        <ContentBoundary article="externalities-and-social-cost" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>장부에서 빠진 피해 때문에 시장은 몇 개를 더 만들까? 그 피해까지 세려면 무엇을 바꿔야 할까?</strong>
          </p>

          <p className="leading-7">
            두 비용이 어디서 갈라지는지 알면 수량과 이득이 얼마나 달라지는지 셀 수 있다. 그 뒤에는 빠진 비용을 가격에 반영하는 방법과 권리를 정해 당사자들이 협상하는 방법을 견주자.
          </p>

          <p className="leading-7">
            누가 매연을 마셨는지조차 모르면 두 번째 방법은 쓰기 어렵다. 상대를 특정하지 못하는 경우는 다음 글에서 다룬다.
          </p>
        </div>
      </section>

      <section id="two-costs" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 비용 7과 비용 9는 어떻게 다를까?
        </h2>
        <ShortExplainer spec={SMOKE_BOOK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            만드는 사람은 재료와 시간, 전기를 얼마나 썼는지 장부에 적는다. 앞 세 글에서는 이 비용이 낮은 순서로 팔려는 쪽의 줄을 세웠다.
          </p>

          <p className="leading-7">
            물건 한 개마다 매연으로 이웃이 2만큼 손해를 입는다. 이 사람은 물건을 사지도 팔지도 않는다. 어느 줄에서도 이 2를 찾을 수 없다.
          </p>

          <p className="leading-7">
            이웃은 거래의 영향을 받으면서도 가격을 정하는 두 줄 밖에 있다. 5편에서는 영향을 받는 사람이 모두 어느 한쪽 줄에 있었지만 이제는 피해 2가 빠진 채 가격이 정해진다.
          </p>

          <p className="leading-7">
            생산을 막으면 매연을 피할 수 있다. 대신 만드는 사람이 물건을 팔 기회를 잃는다. <strong>생산을 허용할 때와 막을 때 양쪽에 각각 손해가 생긴다.</strong>
          </p>

          <p className="leading-7">
            어느 쪽에 잘못이 있는지 따지기에 앞서 두 손해 중 어느 쪽이 더 큰지 물어야 한다. 이웃이 피할 수 있는 피해와 생산을 막아 잃을 이득을 같은 단위로 견줘 보자.
          </p>
        </div>

        <CitationBlock
          source="R. H. Coase, “The Problem of Social Cost”, The Journal of Law and Economics, Volume III, October 1960"
          citeKey={1}
          href="https://www.law.uchicago.edu/sites/default/files/file/coase-problem.pdf"
        >
          코스는 한쪽이 다른 쪽에 해를 끼쳤다는 설명만으로는 문제의 구조를 놓친다고 썼다. &ldquo;We are dealing with a problem of a reciprocal nature. To avoid the harm to B would inflict harm on A. The real question that has to be decided is: should A be allowed to harm B or should B be allowed to harm A? The problem is to avoid the more serious harm.&rdquo; 제과점 기계의 소음이 이웃 의사의 진료를 방해한 사건에서 의사를 보호하면 제과점에 손해가 생긴다는 점을 짚었다. 1960년 10월 제3권 원문 PDF를 내려받아 이 대목과 뒤에서 인용한 문장을 직접 대조했다. 문제의 구조와 거래비용에 관한 논지만 인용했다. 같은 글의 판례 분석과 규제 방식 비교까지 다루지는 않는다.
        </CitationBlock>
      </section>

      <section id="overproduction" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 몇 개째부터 손해일까?
        </h2>
        <ShortExplainer spec={SMOKE_LIMIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            4편에서는 한 쌍마다 사는 쪽의 최대 금액에서 만드는 비용을 뺐다. 이번에는 만드는 비용에 이웃의 피해 2를 더한 뒤 같은 계산을 하자.
          </p>

          <p className="leading-7">
            장부만 볼 때 쌍별 차이는 6, 4, 2, 0, −2, −4였다. 이득의 합이 가장 큰 마지막 수량은 넷이다. 비용에 2를 더하면 차이는 4, 2, 0, −2, −4, −6으로 바뀐다. 이제 셋까지가 최대다.
          </p>

          <p className="leading-7">
            시장에서는 여전히 가격이 7이다. 7 이상을 낼 사람과 7 이하의 비용으로 만들 사람이 넷씩이어서 네 개를 만든다. <strong>이웃의 피해까지 셌을 때보다 한 개가 더 나온다.</strong>
          </p>

          <p className="leading-7">
            넷째는 7에 팔고 7이 들어 생산자에게 남는 몫이 0이다. 이웃은 2를 잃는다. 전체 차이가 −2라 이 한 개가 총잉여를 2만큼 줄인다.
          </p>

          <p className="leading-7">
            장부에서 빠진 비용이 있으면 이처럼 더 만드는 쪽으로 기운다. 반대로 다른 사람에게 돌아가는 이득이 장부에 빠져 있으면 덜 만드는 쪽으로 기운다. <strong>누락된 몫이 비용인지 이득인지에 따라 방향이 달라진다.</strong>
          </p>

          <p className="leading-7">
            그렇다고 전부 막을 까닭은 없다. 이웃이 입는 피해까지 세어도 첫 세 개의 차이는 0 이상이다. 몇 개째부터 손해가 생기는지 따져야 한다.
          </p>
        </div>

        <ExplainedFormula
          question="빠진 비용 때문에 몇 개를 더 만들까?"
          idea="시장은 장부에 적힌 비용과 최대 금액을 견준다. 이웃의 피해까지 따질 때는 그 피해를 비용에 더해 다시 견준다. 시장이 더 많이 만든 경우 두 수량 사이의 물건은 한 개씩 만들 때마다 손해가 난다. 피해를 더한 비용이 최대 금액을 넘는 만큼을 모두 합하면 전체 손실이다."
          formula={String.raw`Q^{m} = \max\{Q : v_Q \ge c_Q\}, \quad Q^{s} = \max\{Q : v_Q \ge c_Q + e\}, \quad L = \sum_{i=Q^{s}+1}^{Q^{m}} (c_i + e - v_i)`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{Q^{m} = \max\{Q : v_Q \ge c_Q\}}_{\text{장부만 보는 시장}}\\[5pt]\underbrace{Q^{s} = \max\{Q : v_Q \ge c_Q + e\}}_{\text{빠진 몫까지 센 자리}}\\[5pt]\underbrace{L = \sum_{i=Q^s+1}^{Q^m} (c_i + e - v_i)}_{\text{더 만든 몫이 깎아먹은 양}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}Q^m=\max\{Q:v_Q\ge c_Q\}\\Q^s=\max\{Q:v_Q\ge c_Q+e\}\\L=\sum_{i=Q^s+1}^{Q^m}(c_i+e-v_i)\end{gathered}`}
          operations={[
            {
              expression: String.raw`v_Q \ge c_Q`,
              annotation: [
                "시장에서는 장부에 적힌 비용만 최대 금액과 비교한다.",
                "5편에서 각자의 비교가 전체 이득을 가장 크게 만든 까닭은 그때 비용에 빠진 부분이 없었기 때문이다.",
              ],
            },
            {
              expression: String.raw`v_Q \ge c_Q + e`,
              annotation: [
                "거래에 참여하지 않는 제삼자가 떠안는 몫도 비용에 더해 비교한다.",
                "e가 양수이면 조건이 더 까다로워져 수량이 줄어들 수 있다. e가 음수라면 남에게 이득이 생긴 경우라 수량이 늘어나는 쪽으로 바뀐다.",
              ],
            },
            {
              expression: String.raw`\sum_{i=Q^{s}+1}^{Q^{m}} (c_i + e - v_i)`,
              annotation: [
                "시장에서 더 만든 단위마다 전체 비용이 구매자의 최대 금액보다 얼마나 컸는지 더한다.",
                "이 합은 사회 전체의 손실이다. 생산자는 그 구간에서도 손해 보지 않았다. 손해를 본 쪽은 제삼자다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`e`,
              name: "장부에 적히지 않는 몫",
              description:
                "한 단위를 만들 때마다 생산자가 내지 않고 제삼자가 부담하는 비용이다. 제삼자가 이득을 얻을 때는 음수로 적는다.",
            },
            {
              symbol: String.raw`Q^{m},\; Q^{s}`,
              name: "시장 수량과 사회 비용을 반영한 수량",
              description:
                "첫 수량은 생산자 장부만 보고 정한다. 두 번째 수량은 빠진 비용까지 더해 정한다.",
            },
            {
              symbol: String.raw`L`,
              name: "전체 손실",
              description:
                "두 수량 사이에서 더 만든 물건 때문에 줄어든 총잉여다.",
            },
          ]}
          assumptions={[
            "빠진 몫이 한 단위마다 같다고 가정한다. 실제로는 첫 단위와 백 번째 단위의 피해가 다르고 대개 뒤로 갈수록 커진다.",
            "빠진 몫을 숫자로 알 수 있다고 가정한다. 다음 절에서 이 숫자를 알아내는 어려움을 다룬다.",
            "피해를 줄이려고 이웃이 별도로 대응하지 않는다고 가정한다. 창문을 닫거나 이사할 수 있으면 실제 피해는 더 작아질 수 있다.",
          ]}
          interpretation="최대 금액이 10, 9, 8, 7, 6, 5이고 생산자 장부의 비용이 4, 5, 6, 7, 8, 9다. 시장은 가격 7에 네 개를 만든다. 이웃의 피해 2를 더하면 비용은 6, 7, 8, 9, 10, 11이다. 쌍별 차이는 4, 2, 0, −2, −4, −6이라 셋까지 합이 최대다. 더 만든 넷째 한 개의 차이는 −2여서 합이 2 줄어든다. 7에 팔아 7이 든 생산자는 본전이고 거래에 끼지 않은 이웃이 손해를 봤다. 그렇다고 생산을 전부 막으면 첫 세 개까지 포기하게 된다. 그 세 개는 피해를 다 세어도 밑지지 않는다."
        />
      </section>

      <section id="pricing-in" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 한 개를 만들 때마다 2를 더 내면
        </h2>
        <PricingInViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            생산자가 물건을 하나 만들 때마다 이웃의 피해만큼 더 내게 하면 장부에 적는 비용과 실제로 드는 비용이 같아진다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            한 개당 2를 물리면 장부에는 6, 7, 8, 9, 10, 11이 적힌다. 5편에서 생산 비용이 올랐을 때와 같은 계산이다. 가격은 8로 오르고 세 개가 나온다.
          </p>

          <p className="leading-7">
            이웃의 피해까지 세어 정한 수량이다. 넷째를 만들려던 사람은 자기 비용이 9인데 받을 가격은 8이라는 것만 보고 물러난다. 당사자가 이웃의 사정을 직접 알 필요는 없다.
          </p>

          <p className="leading-7">
            그런데 <strong>누가 피해액이 2라는 걸 알까?</strong> 처음 금액을 정하려면 누가 매연 때문에 얼마를 잃었는지 알아야 한다. 5편에서 한곳에 모으기 어렵다고 본 정보다.
          </p>

          <p className="leading-7">
            피해를 크게 말하는 편이 자신에게 유리하다면 물어봐도 답을 부풀릴 수 있다. 5편에서 본 검증 문제가 여기서도 생긴다.
          </p>

          <p className="leading-7">
            액수가 지나치면 필요한 물건까지 덜 만들 수 있고 모자라면 여전히 더 만들 수 있다. 어느 방향으로 바꿀지 알아도 얼마를 더해야 할지 맞히기는 어렵다.
          </p>
        </div>

        <TermBreakdown
          title="피해액을 잘못 짚으면"
          description="방향을 맞춰도 액수가 틀리면 다른 수량에서 멈출 수 있다."
          items={[
            {
              term: "정확히 맞으면",
              description: "장부의 비용과 사회 전체의 비용이 같아져 두 계산이 같은 수량을 가리킨다.",
              example:
                "2를 물리면 가격이 8이 되고 세 개를 만들어 총잉여가 최대다.",
              boundary:
                "이 경우에도 걷은 돈이 저절로 이웃에게 가지는 않는다. 누구에게 줄지는 별도로 정한다.",
            },
            {
              term: "실제보다 작으면",
              description:
                "장부의 비용이 여전히 더 낮아 과잉 생산이 남을 수 있다.",
              example:
                "이 예에서는 1만 물려도 넷째 비용이 8이 되어 최대 금액 7을 넘는다. 그래서 세 개에 멈춘다. 한 단위씩 건너뛰는 폭이 커서 같은 수량을 얻은 경우다. 간격이 촘촘하면 덜 반영한 만큼 과잉이 남을 수 있다.",
              boundary:
                "적게라도 반영하면 과잉을 줄이는 쪽으로 움직인다. 실제 피해액을 모르면 얼마나 남았는지 재기 어렵다.",
            },
            {
              term: "실제보다 크면",
              description:
                "장부의 비용이 실제보다 커져 만들어도 손해 보지 않을 물건까지 막을 수 있다.",
              example:
                "4를 물리면 두 개만 남는다. 셋째는 피해까지 세어도 손해가 없는데도 빠진다.",
              boundary:
                "아예 만들지 못한 물건은 눈에 보이지 않아 덜 만든 탓에 잃은 이득을 놓치기 쉽다.",
            },
          ]}
        />
      </section>

      <section id="bargaining" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 넷째를 만들 권리를 놓고 협상한다면
        </h2>
        <CoaseViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            피해액을 미리 정하지 않고 넷째를 만들지 결정할 권리만 정한 뒤 양쪽에 협상을 맡길 수도 있다.
          </p>

          <p className="leading-7">
            생산자에게 만들 권리가 있다고 하자. 넷째를 팔아 얻는 이득은 0이고 이웃이 잃는 값은 2다. 이웃이 0과 2 사이의 돈을 주고 넷째를 만들지 말라고 하면 둘 다 더 이득이다.
          </p>

          <p className="leading-7">
            이웃이 막을 권리를 가지면 생산자가 허락을 얻어야 한다. 이웃은 적어도 2를 요구하는데 생산자가 얻을 수 있는 건 0이다. 돈을 내고 허락을 살 이유가 없어 넷째를 만들지 않는다.
          </p>

          <p className="leading-7">
            <strong>어느 쪽에 권리가 있어도 세 개에서 멈춘다.</strong> 다만 누가 누구에게 돈을 제안할지, 실제로 돈이 오갈지는 다르다. 수량이 같아도 몫은 달라질 수 있다는 점에서 2편의 교환 비율과 4편의 거래 가격을 떠올릴 수 있다.
          </p>

          <p className="leading-7">
            이 결과가 나오려면 서로 상대를 찾고 양쪽의 숫자를 알아내고 약속을 맺는 데 비용이 들지 않아야 한다.
          </p>

          <p className="leading-7">
            넷째를 막아서 얻는 이득이 2인데 협상에 3이 든다고 하자. 협상할 이유가 없다. 생산자에게 권리가 있으면 넷째가 그대로 나온다.
          </p>

          <p className="leading-7">
            협상으로 바꿀 수 없다면 처음에 권리를 어디에 두는지가 중요해진다. <strong>이 예에서는 협상이 성사됐다면 권리를 얻었을 이웃에게 처음부터 막을 권리를 두는 편이 손실이 작다.</strong> 권리를 어떻게 보호할지는 법의 문제와 이어진다.
          </p>
        </div>

        <CitationBlock
          source="R. H. Coase, “The Problem of Social Cost”, The Journal of Law and Economics, Volume III, October 1960, §VI"
          citeKey={2}
          href="https://www.law.uchicago.edu/sites/default/files/file/coase-problem.pdf"
        >
          코스는 먼저 비용이 들지 않으면 &ldquo;if such market transactions are costless, such a rearrangement of rights will always take place if it would lead to an increase in the value of production&rdquo;이라고 쓰고 곧바로 이 전제를 &ldquo;a very unrealistic assumption&rdquo;이라고 불렀다. 실제로 비용이 드는 일도 열거했다. &ldquo;to discover who it is that one wishes to deal with, to inform people that one wishes to deal and on what terms, to conduct negotiations leading up to a bargain, to draw up the contract, to undertake the inspection needed to make sure that the terms of the contract are being observed&rdquo;라는 대목이다. 이어서 내린 결론은 &ldquo;In these conditions the initial delimitation of legal rights does have an effect on the efficiency with which the economic system operates.&rdquo;이다. 거래비용이 없을 때의 결과가 자주 인용되지만 코스는 이 가정이 깨지면 처음에 권리를 어디에 두는지가 결과를 바꾼다고 강조했다. 2편에서 상대를 찾고 확인하고 이행을 강제하는 비용까지 센 것도 이 열거를 따른 것이다.
        </CitationBlock>

        <AlgorithmBlock
          title="두 방법의 조건을 따지는 절차"
          input={[
            "빠진 몫을 숫자로 잴 수 있는지",
            "피해를 입는 쪽을 특정할 수 있는지",
            "협상 비용과 생산을 막아서 얻는 이득",
          ]}
          steps={[
            {
              code: "if 상대를 특정할 수 없다: 협상 경로를 지운다",
              note: "누가 매연을 마셨는지 모르면 권리를 줄 상대를 특정할 수 없다. 다음 글에서는 이 문제도 살핀다.",
            },
            {
              code: "if 협상 비용 < 막아서 생기는 이득: 권리만 정해 주고 맡긴다",
              note: "밖에서 피해액을 맞힐 필요 없이 당사자들이 각자 아는 금액으로 협상할 수 있다.",
            },
            {
              code: "else: 권리를 협상이 열렸다면 갔을 쪽에 둔다",
              note: "협상으로 바꿀 수 없다면 처음 정한 권리가 결과를 좌우한다. 여기서 법의 문제가 생긴다.",
            },
            {
              code: "if 빠진 몫을 잴 수 있다: 그만큼을 값에 얹는다",
              note: "상대를 특정하지 못해도 총피해를 잴 수 있으면 쓸 수 있다. 액수가 틀리면 다른 수량에서 멈출 수 있다.",
            },
            {
              code: "잰 값이 부풀려졌는지 확인할 방법을 함께 정한다",
              note: "피해액을 부풀릴 이유가 있다면 5편의 검증 문제가 다시 생긴다.",
            },
          ]}
          output="빠진 몫을 값에 얹는 길과 권리를 배치하는 길 가운데 이 상황에서 가능한 것"
        />

        <ProgressiveDetail
          title="권리를 옮기려면 동의를 받아야 할까?"
          preview="협상이 가능할 때와 어려울 때 권리를 보호하는 방법이 왜 달라지는지 법을 다룬 글에서 살핀다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              <Link to="/law/private-law/property-and-entitlement#two-protections">권리를 보호하는 두 방법</Link>에서는 누구에게 권리를 주고 어떻게 보호할지 비교한다. 동의를 얻어야 옮길 수 있도록 할지, 가치를 매겨 옮긴 뒤 보상하게 할지의 문제다.
            </p>

            <p className="leading-7">
              그 글에서도 협상 비용과 권리를 옮겨 얻을 이득을 견준다. 비용이 더 작을 때는 동의를 요구하는 편이 낫고, 더 클 때는 가치를 매겨 옮기는 방법을 고려한다.
            </p>

            <p className="leading-7">
              사고처럼 미리 협상할 상대를 모를 때는 <Link to="/law/private-law/tort-and-accident-cost#how-much-care">사고의 비용</Link>에서 한 단계 더 조심하면 손해가 얼마나 줄어들지 따진다. 여기서 물건을 한 개 더 만들 때와 같은 계산이다.
            </p>

            <p className="leading-7">
              두 주제가 만나는 데는 까닭이 있다. 앞에서 인용한 논문이 법학 학술지에 실렸고 어느 쪽 손해가 더 큰지 묻는 데서 논증을 시작했다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          비용도 모르고 상대도 찾을 수 없다면
        </h2>
        <ShortExplainer spec={SMOKE_OPEN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            이웃에게 피해가 가도 장부에서 빠지면 물건을 더 만들 수 있다. 빠진 비용을 가격에 반영하거나 권리를 정하고 협상하도록 하면 그 차이를 줄일 수 있다.
          </p>

          <p className="leading-7">
            가격에 반영하려면 얼마가 빠졌는지 알아야 한다. 협상하려면 상대를 찾을 수 있고 협상 비용도 그로 얻는 이득보다 작아야 한다.
          </p>

          <p className="leading-7">
            두 방법을 다 쓰기 어려운 때도 있다. 누가 얼마나 피해를 보는지 알기 어렵고 이득을 누릴 사람을 가려내 빼기도 어렵다면 어떨까? 깨끗한 공기와 등대, 기초 연구가 이런 질문을 던진다.
          </p>

          <p className="leading-7">
            이때는 가격을 잘못 붙이는 데서 한발 더 나아가 아예 값을 받기 어려울 수 있다. 다음 글에서는 가로등처럼 다들 원하는데도 아무도 만들지 않는 일이 어떻게 생기는지 살핀다.
          </p>

          <p className="leading-7">
            여기서는 단위당 피해가 같다고 보고 이웃이 창문을 닫거나 이사하는 경우는 빼 두었다. 걷은 돈을 누구에게 줄지도 다루지 않았다. <Link to="/economics/prices/surplus-and-efficiency#not-fairness">4편에서 총잉여로 답할 수 없던 분배 문제</Link>와 같은 판단이 필요하기 때문이다.
          </p>
        </div>
      </section>
    </div>
  );
}
