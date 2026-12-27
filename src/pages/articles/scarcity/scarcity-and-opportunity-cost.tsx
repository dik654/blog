import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHOICE_CONDITIONS, CHOICE_EXCHANGE } from "./scarcity-and-opportunity-cost/viz/sectionHeads.shorts";
import OpportunityCostViz from "./scarcity-and-opportunity-cost/viz/OpportunityCostViz";
import MarginalStopViz from "./scarcity-and-opportunity-cost/viz/MarginalStopViz";
import PpfSlopeViz from "./scarcity-and-opportunity-cost/viz/PpfSlopeViz";
import SunkCostLedgerViz from "./scarcity-and-opportunity-cost/viz/SunkCostLedgerViz";

/**
 * 무엇을 고르면 무엇을 포기할까?
 *
 * 경제 시리즈의 1편. 바깥 선수 지식 없이 닫힌다. 고르는 일이 왜 생기는지,
 * 무엇으로 값을 재는지, 얼마나 할지를 어떻게 정하는지, 무엇을 계산에서
 * 빼는지까지가 범위다. 여럿이 서로의 사정을 모른 채 고르는 문제는 다음 글로
 * 넘긴다.
 */
export default function ScarcityAndOpportunityCostArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          토요일 오후 세 시간을 어디에 쓸까
        </h2>
        <OpportunityCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            토요일 오후 세 시간을 자격증 공부에 쓰기로 했다. 그 시간에 친구를 만나거나 아르바이트를 할 기회도 함께 사라진다. 무언가를 고르는 순간 같은 시간에 할 수 있던 다른 일을 포기한 셈이다.
          </p>

          <p className="leading-7">
            한 사람의 하루에서는 이 비용이 눈에 잘 띄지 않지만 한 나라가 한 해 동안 무엇을 지을지 정할 때도 같은 문제가 생긴다. 한곳에 사람과 자재를 쓰면 그만큼 다른 곳에 쓸 수 없기 때문이다.
          </p>

          <p className="leading-7">
            빵집에서도 케이크를 하나 더 굽기로 했다면 먼저 물어볼 게 있다. 그 시간에 구울 수 있었던 빵은 몇 판일까?
          </p>
        </div>

        <ContentBoundary article="scarcity-and-opportunity-cost" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>시간과 자재가 모자랄 때 무엇을 기준으로 고르고, 얼마나 잘 골랐는지는 무엇으로 잴까?</strong>
          </p>

          <p className="leading-7">
            왜 꼭 골라야 하는지 알면 포기한 것의 값을 잴 수 있다. 그 값으로 얼마나 더 할지 정하려면 계산에서 미리 빼야 할 비용도 있다.
          </p>

          <p className="leading-7">
            우선 혼자서 고를 때를 생각해 보자. 서로의 사정을 모르는 여러 사람이 각자 고를 때는 이 계산만으로 답을 낼 수 없어 다음 글부터는 서로의 선택을 함께 살핀다.
          </p>
        </div>
      </section>

      <section id="why-choose" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 부족하면 언제나 골라야 할까?
        </h2>
        <ShortExplainer spec={CHOICE_CONDITIONS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            흔히 경제 문제가 생기는 이유를 자원이 모자라기 때문이라고 설명한다. 그런데 고를 일이 생기려면 한 가지 조건이 더 필요하다.
          </p>

          <p className="leading-7">
            하고 싶은 일이 여럿이어도 시간과 수단이 넉넉하면 둘 다 할 수 있으니 굳이 고를 필요가 없다. 반대로 수단이 모자라도 쓸 곳이 하나뿐이면 선택의 여지가 없다. 아껴 봐야 다른 일을 하는 데 보탤 수 없기 때문이다.
          </p>

          <p className="leading-7">
            선택은 <strong>모자라는 것을 여러 곳에 쓸 수 있을 때</strong> 생긴다. 넉넉한 공기는 어디에 쓸지 고를 필요가 없고, 어제 지나간 시간은 아무리 아쉬워도 이제 쓸 데가 없어 고를 수 없다.
          </p>

          <p className="leading-7">
            무언가를 아끼자는 말이 나오면 먼저 어느 조건에 걸리는지 살펴보자. 모자라지 않은 것을 아껴도, 달리 쓸 곳이 전혀 없는 것을 아껴도 다른 일을 더 할 수 있게 되지는 않는다.
          </p>
        </div>

        <CitationBlock
          source="Lionel Robbins, An Essay on the Nature and Significance of Economic Science (Macmillan, 1932), ch. I, pp. 13–15"
          citeKey={1}
          href="https://archive.org/details/1932RobbinsEssayOnTheNatureAndSignificanceOfEconomicScienceOCRe"
        >
          로빈스는 두 조건을 따로 설명했다. 목적이 여럿인 것만으로는 부족하다는 대목에서 &ldquo;If I want to do two things, and I have ample time and ample means with which to do them, &hellip; then my conduct assumes none of those forms which are the subject of economic science&rdquo;라고 적고, 수단이 모자란 것만으로도 부족하다는 대목에서 &ldquo;If means of satisfaction have no alternative use, then they may be scarce, but they cannot be economised&rdquo;라고 썼다. 둘을 합쳐 &ldquo;But when time and the means for achieving ends are limited and capable of alternative application, then behaviour necessarily assumes the form of choice&rdquo;로 맺고, 15면에서 &ldquo;Economics is the science which studies human behaviour as a relationship between ends and scarce means which have alternative uses&rdquo;라는 정의를 내놓았다. 공기를 자유재의 예로 드는 대목도 같은 쪽에 나온다. 1932년 초판 본문을 Internet Archive의 스캔 전문으로 직접 대조했다. 여기서는 선택에 필요한 두 조건만 짚었다. 로빈스가 같은 책에서 이어서 논한 가치판단과 경제학의 관계는 다루지 않는다.
        </CitationBlock>
      </section>

      <section id="opportunity-cost" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 케이크 하나를 구울 때 포기한 빵
        </h2>
        <PpfSlopeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            무엇을 고를지 정하려면 각 선택에 얼마가 드는지부터 재야 한다. 지갑에서 나간 돈으로만 재면 하루를 통째로 쓰고도 지출이 없었다는 이유로 비용을 0원이라 적게 된다.
          </p>

          <p className="leading-7">
            하루를 다른 일에 썼다면 무엇을 얻었을까? 선택 때문에 하지 못한 일 가운데 가장 나은 하나를 골라 그 가치를 비용으로 센다. 이게 기회비용이다.
          </p>

          <p className="leading-7">
            포기한 일이 여럿이어도 그 값을 전부 더하면 안 된다. 토요일 오후 세 시간을 공부하지 않고 보냈더라도 친구 만나기와 아르바이트 중 하나만 할 수 있었다. 첫 절 그림의 세 번째 장면이 그 차이를 보여 준다.
          </p>

          <p className="leading-7">
            같은 세 시간이라도 그 시간에 할 수 있는 가장 좋은 일이 사람마다 다르니 기회비용도 다르다. 다음 글에서는 바로 그 차이 덕분에 두 사람 모두 교환으로 이득을 얻는다.
          </p>
        </div>

        <TermBreakdown
          title="값을 재는 세 가지 방식"
          description="똑같은 선택이라도 무엇을 비용으로 세느냐에 따라 결론이 갈린다."
          items={[
            {
              term: "치른 돈",
              description:
                "실제로 지갑에서 빠져나간 금액만 세는 회계상의 계산이다.",
              example:
                "석 달 동안 일을 쉬고 시험을 준비하면 교재값으로 쓴 30만 원만 비용에 넣는다.",
              boundary:
                "시간이 얼마나 들어도 돈을 쓰지 않으면 공짜로 보이므로 시간을 쓰는 선택끼리는 비교할 수 없다.",
            },
            {
              term: "포기한 최선",
              description:
                "선택 때문에 하지 못한 일 가운데 가장 나은 하나의 가치를 비용에 넣는다.",
              example:
                "그 석 달에 일해서 600만 원을 벌 수 있었다면 교재값까지 합한 비용은 630만 원이다.",
              boundary:
                "포기한 것들의 가치를 같은 기준으로 잴 수 있다고 가정한다. 실제로는 그 기준이 사람마다 다르고 본인도 정확히 모를 수 있다.",
            },
            {
              term: "포기한 것 전부의 합",
              description:
                "할 수 없게 된 일을 모두 적고 그 가치를 더하는 흔한 오해다.",
              example:
                "교재값 30만 원에 일해서 벌 수 있던 600만 원과 여행의 가치 200만 원을 모두 더해 830만 원으로 잡는다.",
              boundary:
                "일과 여행을 동시에 할 수 없으니 실제로 잃은 기회는 하나뿐이다. 둘을 더하면 비용이 부풀어 어떤 선택도 밑지는 것처럼 보인다.",
            },
          ]}
        />

        <ProgressiveDetail
          title="빵집에서 시간을 다 쓰는 조합을 이으면"
          preview="가진 시간을 남김없이 쓴 조합들이 한 선을 이룬다. 그 선의 기울기에서 케이크 한 개에 포기한 빵이 몇 판인지 읽을 수 있다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              빵집이 하루에 쓸 수 있는 시간은 8시간이다. 빵 한 판에 1시간, 케이크 하나에 2시간이 든다고 하자. 시간을 남김없이 쓰는 조합은 빵 8판과 케이크 0개에서 빵 0판과 케이크 4개까지 이어진다.
            </p>
          </div>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              이 조합들을 이은 선이 생산가능곡선이다. 선 안쪽의 점을 고르면 쓸 수 있는 시간이 남고, 선 바깥쪽의 조합에는 8시간으로 닿을 수 없다.
            </p>

            <p className="leading-7">
              선 위에서 케이크를 하나 더 만드는 쪽으로 옮겨 보자. 빵을 두 판 줄여야 시간이 맞는다. 케이크 한 개의 기회비용이 빵 두 판이라는 사실을 선의 기울기에서 읽을 수 있다.
            </p>

            <p className="leading-7">
              사람마다 잘하는 일이 다르고 장비마다 알맞은 용도도 달라 실제 생산가능곡선은 바깥으로 휜다. 빵을 주로 굽다가 케이크로 옮겨 갈수록 하나를 더 만들기 위해 포기하는 빵이 늘어나므로 어느 한쪽에 전부 몰아주는 편이 대개 손해다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="margin" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 빵을 한 판 더 구울까?
        </h2>
        <MarginalStopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            빵을 굽기로 했다면 이제 몇 판을 구울지 정해야 한다. 공부도 할지 말지를 정하고 나면 몇 시간을 쓸지가 남는다. 실제로 결정해야 할 일은 대개 이처럼 양에 달려 있다.
          </p>

          <p className="leading-7">
            빵집 전체로 보면 남는 장사라는 답을 얻었다고 하자. 그럼 한 판을 더 구워도 이익일까? 총액만 봐서는 몇 판에서 멈춰야 하는지 알 수 없다.
          </p>

          <p className="leading-7">
            그 한 판 때문에 더 들어오는 돈과 더 나가는 돈만 견줘 보자. 들어오는 쪽이 크면 한 판 더 굽고, 작으면 그만 굽는 편이 낫다.
          </p>

          <p className="leading-7">
            대개 한 단위 더 할 때 얻는 값은 차츰 줄고, 드는 값은 점점 커진다. 두 값이 이런 방향으로 계속 움직이면 크기가 한 번 뒤집힌다. 그 지점을 알면 어디서 멈출지도 정할 수 있다.
          </p>
        </div>

        <ExplainedFormula
          question="몇 판까지 굽는 게 좋을까?"
          idea="한 단위를 더 할 때 얻는 값과 드는 값만 견준다. 얻는 쪽이 크면 그 단위까지 하는 편이 낫고, 작으면 하지 않는 편이 낫다. 한 단위씩 비교해 두 값의 크기가 뒤집히기 직전에 멈추면 전체 순이득도 그 자리에서 가장 커진다."
          formula={String.raw`MB(q) > MC(q) \;\Rightarrow\; q\text{번째를 한다}, \qquad q^{*} = \max\{\, q : MB(q) > MC(q) \,\}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{MB(q) > MC(q)}_{q\text{번째 하나에 대한 판정}} \;\Rightarrow\; \text{한다}\\[5pt]q^{*} = \max\{\, q : \underbrace{MB(q) > MC(q)}_{\text{뒤집히기 직전까지}} \,\}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}MB(q)>MC(q)\\\Rightarrow q\text{번째를 한다}\\[3pt]q^*=\max_{MB(q)>MC(q)}q\end{gathered}`}
          operations={[
            {
              expression: String.raw`MB(q) > MC(q)`,
              annotation: [
                "q번째 하나로 더 버는 값과 그 하나에 더 드는 비용을 견준다.",
                "이번에 따지는 대상은 q번째 하나다. 1번째에 이득을 봤다고 5번째까지 이익이라는 뜻은 아니다.",
              ],
            },
            {
              expression: String.raw`\max\{\, q : MB(q) > MC(q) \,\}`,
              annotation: [
                "얻는 값이 비용보다 큰 마지막 단위까지 하고 멈춘다.",
                "MB가 줄고 MC가 늘어야 이 집합이 1부터 이어진 한 덩어리가 되어 max로 멈출 곳을 찾을 수 있다. 두 값이 오르내리면 이득인 구간이 여럿으로 나뉘므로 한 번 뒤집혔다고 바로 멈추면 안 된다.",
              ],
            },
            {
              expression: String.raw`\sum_{j=1}^{q} \bigl[\, MB(j) - MC(j) \,\bigr]`,
              annotation: [
                "1번째부터 q번째까지 단위마다 남긴 값을 더하면 q개를 했을 때의 전체 순이득이 나온다.",
                "양수인 항을 더하는 동안에는 합이 커지다가 음수인 항을 더하기 시작하면 작아진다. 한 단위씩 비교해도 전체 순이득의 최댓값을 찾는 까닭이다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`q`,
              name: "몇 번째 단위인가",
              description:
                "q는 순번이다. 지금까지의 총량을 재는 게 아니라 q번째 하나를 더 할지 묻는다.",
            },
            {
              symbol: String.raw`MB(q)`,
              name: "그 하나가 더 벌어 주는 것",
              description:
                "q번째를 더 해서 얻는 값이다. 앞의 q−1개에서 이미 번 돈은 포함하지 않는다.",
            },
            {
              symbol: String.raw`MC(q)`,
              name: "그 하나에 더 드는 것",
              description:
                "q번째 하나에 추가로 드는 비용이다. 이미 나간 돈은 들어가지 않는다.",
            },
          ]}
          assumptions={[
            "q번째 하나의 값을 앞뒤와 따로 잴 수 있다고 둔다. 묶음으로만 팔리거나 설비를 통째로 늘려야 하면 한 단위씩 나눠 볼 수 없다.",
            "MB는 줄고 MC는 는다고 가정한다. 규모가 커질수록 단가가 내려가면 처음 몇 단위에서는 밑지고 나중에 이득을 볼 수 있어 처음 뒤집힌 곳에서 멈추면 답을 놓친다.",
            "더 버는 값과 더 드는 값을 같은 기준으로 잴 수 있어야 한다. 시간과 돈이 섞이면 이 전제부터 깨진다.",
          ]}
          interpretation="빵 한 판을 더 구울 때 벌어들이는 값은 48에서 판마다 5씩 줄고, 드는 값은 12에서 판마다 3씩 는다고 하자. 첫 판은 43을 벌고 15가 들어 28이 남는다. 네 판째는 28을 벌고 24가 들어 겨우 4가 남지만 다섯 판째는 23을 벌고도 27이 들어 4를 밑진다. 그러니 네 판에서 멈춘다. 누적 순이득도 28, 48, 60, 64, 60으로 네 판에서 가장 크다. 네 판째처럼 적게 남아도 굽는 편이 더 낫고, 다섯 판째처럼 손해가 나야 멈춘다. 다만 한 단위씩 비교하는 규칙이 언제나 통하지는 않는다. 규모가 커지면서 단가가 내려가는 일에서는 처음 몇 단위에서 밑지고 그 뒤부터 이득을 보므로 첫 손해에서 멈추면 가장 좋은 답을 놓친다."
        />

        <AlgorithmBlock
          title="얼마나 할지 정하는 절차"
          input={[
            "한 단위 더 했을 때 늘어나는 값 MB(q)",
            "한 단위 더 하는 데 드는 값 MC(q)",
            "쪼갤 수 있는 최소 단위",
          ]}
          steps={[
            {
              code: "q ← 1; 누적 ← 0",
              note: "처음에는 총액 대신 판의 순번을 1로 둔다.",
            },
            {
              code: "이미 나간 것과 이미 들어온 것을 MB·MC에서 제외한다",
              note: "되돌릴 수 없는 돈은 어느 쪽을 고르든 똑같이 들어가므로 두 선택의 차이를 바꾸지 못한다.",
            },
            {
              code: "if MB(q) ≤ MC(q): return q - 1",
              note: "처음으로 이득이 남지 않는 단위가 나오면 그 직전까지가 답이다.",
            },
            {
              code: "누적 ← 누적 + (MB(q) - MC(q)); q ← q + 1",
              note: "누적값은 결과를 확인하는 데만 쓰고 한 단위 더 할지 정할 때는 쓰지 않는다.",
            },
            {
              code: "MB가 줄고 MC가 느는지 확인한다",
              note: "두 값이 이 방향으로 움직이지 않으면 위에서 일찍 멈춘 답은 틀릴 수 있다. 이때는 모든 q의 누적값을 계산해 가장 큰 곳을 찾아야 한다.",
            },
          ]}
          output="멈출 수량 q*와 그때의 누적 순이득"
          repeatUntil="MB(q)가 MC(q) 이하가 될 때까지"
        />
      </section>

      <section id="sunk" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 이미 낸 재료비는 어디에 적을까?
        </h2>
        <SunkCostLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 절에서 한 판을 더 구울지 정할 때는 지금부터 더 벌고 더 쓸 돈만 비교했다. 이미 쓴 돈은 왜 셈에서 뺐을까?
          </p>

          <p className="leading-7">
            기회비용은 선택에 따라 포기하는 것으로 잰다. 이미 냈고 돌려받을 수도 없는 돈은 무엇을 고르든 똑같이 사라진다. 양쪽에 같은 금액을 적으면 두 선택의 차이는 그대로다.
          </p>

          <p className="leading-7">
            재료비 30을 이미 냈고 돌려받을 수 없다고 하자. 지금 구우면 5가 더 들고 20을 받는다. 굽지 않으면 이제부터 오가는 돈은 없다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            굽는 쪽이 15만큼 낫다. 재료비까지 합치면 −30 + 15라 여전히 손해지만 굽지 않으면 −30이라 손해가 더 크다. 양쪽에 적힌 30을 지워도 차이는 같다.
          </p>

          <p className="leading-7">
            이미 쓴 돈을 셈에서 빼기가 어려운 이유는 따로 있다. 그 돈을 빼고 나면 애초에 돈을 쓰기로 한 판단이 틀렸다고 인정하는 기분이 들기 때문이다. 계산은 쉬워도 그 결정을 받아들이기는 어렵다.
          </p>
        </div>

        <ProgressiveDetail
          title="이미 쓴 돈에서 살펴야 할 것"
          preview="두 선택에 같은 금액이 남을 때만 그 금액을 비교에서 지울 수 있다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              일부라도 돌려받을 수 있다면 그 몫은 아직 사라지지 않았다. 이미 30을 썼어도 그만두면 10을 돌려받는다면, 계속하는 쪽은 10을 포기하므로 그 10이 계속하는 비용에 들어간다.
            </p>

            <p className="leading-7">
              과거 지출에서 앞으로의 성과를 짐작할 수도 있다. 같은 일에 세 번 돈을 넣었는데 세 번 다 결과가 나빴다면 그 지출 자체를 빼더라도 앞으로의 성공 확률은 다시 따져야 한다. 지출이 남긴 정보까지 지워서는 안 된다.
            </p>

            <p className="leading-7">
              이 두 경우를 구분하고 나면 처음 규칙은 그대로다. 되돌릴 수 없고 어느 쪽을 골라도 똑같이 사라지는 금액은 비교에서 뺀다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          혼자 고른 뒤에 남는 질문
        </h2>
        <ShortExplainer spec={CHOICE_EXCHANGE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모자라는 것을 여러 곳에 쓸 수 있을 때 선택이 생긴다. 포기한 최선으로 비용을 재고 한 단위 더 할 때의 득실로 수량을 정하되, 어느 쪽이든 이미 사라진 금액은 뺀다.
          </p>

          <p className="leading-7">
            이 계산이 통하려면 자기가 포기한 기회가 얼마나 값진지 알고 있어야 한다. 그런데 같은 시간의 기회비용도 사람마다 다르다. 내 사정을 안다고 남이 무엇을 포기할지까지 알 수는 없다.
          </p>

          <p className="leading-7">
            서로의 사정을 모른 채 저마다 고른 결과가 어떻게 맞물릴까? 다음 글에서는 두 빵집이 케이크를 만들면서 각각 빵을 몇 판 포기해야 하는지 비교한다. 그 차이 때문에 혼자 전부 만드는 것보다 나눠 만드는 편이 이득이 될 수 있다.
          </p>

          <p className="leading-7">
            한 단위씩 비교하는 방법은 경제 밖에서도 쓰인다. <Link to="/law/private-law/tort-and-accident-cost#how-much-care">사고의 비용</Link>에서는 얼마나 더 조심할지 따질 때, <Link to="/law/criminal-law/crime-and-punishment-purpose">범죄와 형벌</Link>에서는 형벌의 크기를 정할 때 같은 계산을 한다. 여기서 익힌 판단 기준을 두 글이 각각 다른 문제에 쓰는 셈이다.
          </p>

          <p className="leading-7">
            무엇을 얼마나 원하게 됐는지는 아직 설명하지 않았다. 원하는 정도가 이미 주어졌다고 놓고 그 가치를 어떻게 재며 어디서 멈출지까지만 살폈다.
          </p>
        </div>
      </section>
    </div>
  );
}
