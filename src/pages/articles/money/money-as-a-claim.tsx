import ShortExplainer from "@/components/viz/ShortExplainer";
import { CLAIM_LUNCH, CLAIM_ISSUER, CLAIM_CARD } from "./money-as-a-claim/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ClaimNetworkViz from "./money-as-a-claim/viz/ClaimNetworkViz";
import MoneyAsAClaimViz from "./money-as-a-claim/viz/MoneyAsAClaimViz";
import BarterCostViz from "./money-as-a-claim/viz/BarterCostViz";
import AggregateFilterViz from "./money-as-a-claim/viz/AggregateFilterViz";

/**
 * 통장에 든 돈은 누구의 빚일까?
 *
 * 금융 카테고리의 입구 글이다. 먼저 금융 전체를 청구권의 그물로 한 화면에 놓고,
 * 그 그물의 가장 아래 한 칸을 여는 것으로 범위를 좁힌다. 이자·현재가치 계산은
 * 다음 글이, 예금이 생기는 자리는 은행 글이 소유한다.
 */
export default function MoneyAsAClaimArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          통장에 찍힌 금액은 은행 장부에 어떻게 적힐까?
        </h2>
        <ClaimNetworkViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            통장 잔액을 놓고 보면 가계와 기업은 은행에 돈을 달라고 할 권리가 있다. 이를 예금이라 한다. 은행도 지급준비금만큼 중앙은행에 돈을 청구할 수 있다. 시장에서는 기업이 채권과 주식을, 정부가 채권을 발행한다. 이처럼 청구권이 그물처럼 얽혀 있어 한 곳의 손실이 옆으로 번질 수 있다. 감독기관이 금융기관에 미리 자본을 쌓게 하는 이유다.
          </p>

          <p className="leading-7">
            그물의 맨 아래에는 매일 쓰면서도 정체를 좀처럼 묻지 않는 돈이 있다. 통장의 100만 원은 창고 어딘가에 따로 둔 금괴일까? 은행이 예금자에게 진 빚이다. 지갑 속 만 원권도 한국은행 장부에서 부채로 잡힌다.
          </p>

          <p className="leading-7">
            그림의 화살표마다 다른 질문이 따라온다. 예금은 어떻게 생길까? 중앙은행은 금리를 정할 때 무엇을 움직일까? 시장에서 청구권에 값을 매기는 법이나 규제가 자본을 쌓도록 하는 이유도 이 관계에서 찾을 수 있다. 뒤에서 만날 글들이 이 화살표를 하나씩 다룬다.
          </p>
        </div>

        <ContentBoundary article="money-as-a-claim" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            그물의 맨 아래부터 보자. <strong>왜 조개껍데기나 금 같은 물건 대신 누군가 반드시 갚아야 하는 약속이 돈으로 자리 잡았을까?</strong> 이 질문을 풀면 나머지 화살표가 왜 그 방향으로 이어지는지도 읽기 쉽다.
          </p>

          <p className="leading-7">
            물건끼리 바꾸는 거래가 막히면 둘 사이를 이어 줄 수단이 필요하다. 그 수단이 하는 일을 세 가지로 나눠 보면 그중 하나는 물건 없이도 해낼 수 있다. 약속이 바로 그 자리를 차지한다. 그렇게 돈으로 쓰이는 약속이 얼마나 쌓였는지 세려면 그 범위도 따져야 한다.
          </p>

          <p className="leading-7">
            시점이 다른 돈을 견주는 이자와 현재가치 계산은 여기서 다루지 않는다. 돈이 누구의 약속인지 짚은 뒤 다음 글 <Link to="/finance/money/time-value-and-discounting">시간의 값을 재는 법</Link>에서 그 계산을 이어 간다.
          </p>
        </div>
      </section>

      <section id="exchange-problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          쌀을 가진 사람과 신발을 가진 사람이 만나도 거래가 안 될 때
        </h2>
        <MoneyAsAClaimViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            돈 없이 쌀과 신발을 바꾼다고 하자. 쌀을 가진 사람이 신발을 사려면 마침 쌀이 필요한 신발 주인을 만나야 한다. 이처럼 두 사람의 필요가 서로 맞물려야 한다는 조건을 <strong>욕구의 이중 일치</strong>라고 부른다. 두 물건이 다 있어도 짝이 맞지 않으면 거래가 깨진다.
          </p>

          <p className="leading-7">
            짝을 못 찾았을 때 이 거래를 둘로 나눠 보자. 당장은 쓸 일이 없어도 남들이 잘 받아 주는 물건을 먼저 받아 둔다. 이렇게 다음 거래에서 넘기려고 받아 두는 물건을 <strong>교환 매개</strong>라고 한다. 소금이든 조개껍데기든 담배든 공동체 안에서 서로 받아 줄 거라고 믿는 동안에는 돈처럼 쓰인다.
          </p>

          <p className="leading-7">
            내가 그 물건을 쓸 일이 없어도 <em>남들이 다시 받아 준다는 믿음</em>이 있으면 매개로 삼을 수 있다. 이 믿음에 따라 돈을 받아 주는 범위와 그 가치가 달라진다.
          </p>
        </div>

        <div id="price-count" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            모든 값을 한 단위로 적으면 외울 비율이 줄어든다
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              교환 매개를 쓰면 거래할 상대를 찾는 수고도 덜고 기억할 값도 줄어든다. 직접 바꾸려면 물건 한 쌍마다 비율 하나를 알아야 한다. 한 가지 매개로 모든 값을 적으면 물건 하나당 하나면 된다. 물건 종류가 늘수록 이 차이는 빠르게 벌어진다.
            </p>
          </div>

          <ExplainedFormula
            question="물건 종류가 늘어날 때 사람들이 알고 있어야 할 교환 비율은 몇 개가 되는가?"
            idea="직접 교환에서는 두 물건을 고르는 모든 방법마다 비율이 하나씩 필요하다. 반대로 모든 물건의 값을 공통의 한 물건으로 적기로 정하면, 그 공통 물건과의 비율만 물건 수만큼 있으면 나머지 비율은 나눗셈으로 만들어진다."
            formula={String.raw`N_{\text{직접}} = \frac{n(n-1)}{2}, \qquad N_{\text{매개}} = n-1`}
            mobileFormula={String.raw`\begin{aligned}N_{\text{직접}}&=\frac{n(n-1)}{2}\\N_{\text{매개}}&=n-1\end{aligned}`}
            annotatedFormula={String.raw`\begin{gathered}N_{\text{직접}} = \underbrace{\frac{n(n-1)}{2}}_{\text{서로 다른 두 물건을 고르는 경우의 수}}\\[5pt]N_{\text{매개}} = \underbrace{n-1}_{\text{매개를 뺀 나머지 물건 수}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`n(n-1)`,
                annotation: [
                  "첫 물건을 n가지 중에 고르고 두 번째를 남은 n-1가지 중에 고른 경우의 수다.",
                  "곱은 두 선택을 결합해 순서가 있는 쌍을 센다.",
                ],
              },
              {
                expression: String.raw`\frac{n(n-1)}{2}`,
                annotation: [
                  "쌀과 신발의 비율은 신발과 쌀의 비율과 같은 정보이므로 순서가 있는 쌍을 2로 나눠 중복을 지운다.",
                ],
              },
              {
                expression: String.raw`n-1`,
                annotation: [
                  "매개 자신은 자기와의 비율이 필요 없으므로 전체 n에서 하나를 뺀다.",
                  "나머지 비율은 두 값의 나눗셈으로 얻으므로 따로 외우지 않는다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: String.raw`n`,
                name: "거래되는 물건의 종류 수",
                description:
                  "시장에서 값이 매겨지는 서로 다른 상품의 개수다. 같은 쌀이라도 등급이 다르면 다른 종류로 센다.",
              },
              {
                symbol: String.raw`N_{\text{직접}}`,
                name: "직접 교환에서 필요한 비율 개수",
                description:
                  "어떤 두 물건을 만나든 바로 교환할 수 있으려면 알고 있어야 하는 비율의 총수다.",
              },
              {
                symbol: String.raw`N_{\text{매개}}`,
                name: "매개를 쓸 때 필요한 비율 개수",
                description:
                  "모든 물건의 값을 한 물건으로만 적을 때 필요한 비율의 총수다.",
              },
            ]}
            assumptions={[
              "모든 물건 쌍이 실제로 거래될 수 있다고 둔다. 일부 쌍이 아예 거래되지 않으면 직접 교환 쪽 개수는 이보다 작아진다.",
              "한 물건에 하나의 값만 있다고 둔다. 품질·시점·장소에 따라 값이 갈리면 n 자체가 커진다.",
              "비율을 기억하고 전달하는 비용만 센다. 상대를 찾아다니는 비용은 이 식에 들어 있지 않는다.",
            ]}
            interpretation="물건이 10가지면 45개와 9개, 100가지면 4,950개와 99개로 갈린다. 늘어나는 속도가 제곱과 직선으로 다르다는 것이 요점이다. 다만 이 식은 값을 적는 자를 하나로 모을 때 생기는 이익만 센다. 뒤에 나올 가치 저장이나 신용 기능의 이익은 여기에 들어 있지 않으므로, 이 식 하나로 화폐의 존재 이유를 다 설명했다고 읽으면 안 된다."
          />

          <BarterCostViz />

          <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
            <p className="leading-7">
              방금 센 이익은 거래에서 무엇을 주고받느냐보다 값을 무엇으로 적느냐에 달려 있다. 같은 물건이 두 일을 맡아 왔지만 둘을 꼭 함께 맡아야 할까?
            </p>
          </div>
        </div>
      </section>

      <section id="three-functions" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          점심값으로 받은 돈이 하는 세 가지 일
        </h2>
        <ShortExplainer spec={CLAIM_LUNCH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            점심값을 치를 때 돈은 물건을 건네받는 <strong>교환 매개</strong>다. 가격표에 값을 적는 기준으로 쓰이면 <strong>계산 단위</strong>, 오늘의 구매력을 나중으로 옮겨 주면 <strong>가치 저장</strong> 수단이 된다. 한 물건이 이 세 일을 겸하는 경우가 흔해도 각 기능은 따로 성립할 수 있다.
          </p>

          <p className="leading-7">
            이제 &ldquo;매개에는 물건이 필요한가&rdquo;라는 질문을 세 기능으로 나눠 볼 수 있다. 남에게 건넬 때와 장부에 값을 적을 때, 구매력을 남겨 둘 때 필요한 조건이 같은지 따져 보자.
          </p>
        </div>

        <TermBreakdown
          title="세 기능을 각각 무엇으로 판정하는가"
          items={[
            {
              term: "교환 매개 (medium of exchange)",
              description:
                "쓰려고가 아니라 다음 거래에 넘기려고 받아 두는 성질이다. 받는 쪽이 다시 넘길 수 있다고 믿어야 성립하므로, 개인의 선호가 아니라 남들의 수용 여부가 판정 기준이다.",
              example:
                "점심값 1만 원을 받은 식당은 그 돈으로 식재료를 산다.",
              boundary:
                "널리 받아들여진다는 것이 값이 안정적이라는 뜻은 아니다. 매일 값이 흔들려도 교환은 계속될 수 있다.",
            },
            {
              term: "계산 단위 (unit of account)",
              description:
                "다른 모든 것의 값을 적는 공통의 자이다. 회계 장부·계약서·세금 고지서가 무엇으로 쓰였는지를 보면 그 사회의 계산 단위를 알 수 있다.",
              example:
                "한국의 임대차 계약서에는 보증금과 월세를 원으로 적는다.",
              boundary:
                "계산 단위는 실제로 그 물건이 오가지 않아도 유지된다. 결제는 카드로 해도 값은 원으로 적힌다.",
            },
            {
              term: "가치 저장 (store of value)",
              description:
                "오늘의 구매력을 미래로 옮기는 성질이다. 얼마나 잘 옮기는지는 보관 비용과 값의 변동, 그리고 필요할 때 팔 수 있는지로 갈린다.",
              example:
                "1년 뒤 등록금을 낼 돈을 예금에 두면 금액은 유지되지만 그사이 물가가 오르면 살 수 있는 양은 줄어든다.",
              boundary:
                "가치 저장은 돈만의 성질이 아니다. 주식·부동산·금이 모두 이 일을 하며, 돈은 대체로 가장 확실하지만 수익은 가장 낮은 선택지다.",
            },
          ]}
        />

        <div id="functions-split" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            값은 달러로 적고 저축은 금으로 한다면
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              물가가 빠르게 오르는 나라에서 세 기능이 갈라지는 모습을 볼 수 있다. 물건을 살 때는 자국 통화를 건네도 값은 달러로 적고 저축은 금이나 부동산으로 한다. 자국 통화가 교환 매개인 동안에도 다른 대상이 계산 단위와 가치 저장을 맡는 셈이다.
            </p>

            <p className="leading-7">
              잘 팔리지 않는 그림 한 점을 떠올려 보자. 오래도록 가치를 간직해도 점심값으로 건네기는 어렵다. 가치를 저장하는 데는 좋아도 매개로 쓰기는 힘든 경우다.
            </p>

            <p className="leading-7">
              세 기능 가운데 교환 매개에는 &ldquo;남들이 다시 받아 준다는 믿음&rdquo;만 있으면 됐다. 그렇다면 건네는 것이 꼭 물건이어야 할 이유는 없다.
            </p>
          </div>
        </div>
      </section>

      <section id="credit-money" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          약속도 사람들 손에서 돈처럼 오간다
        </h2>
        <ShortExplainer spec={CLAIM_ISSUER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            믿을 만한 발행자가 &ldquo;이 증서를 가져오면 갚겠다&rdquo;고 약속했다. 다른 사람도 그 약속을 받아 준다면 증서는 계속 손에서 손으로 넘어간다. 이렇게 누군가의 채무가 물건을 대신해 돈으로 쓰일 때 그 돈을 <strong>신용화폐</strong>라고 한다.
          </p>

          <p className="leading-7">
            오늘 쓰는 돈은 거의 전부 이런 약속이다. 처음 그림의 세 칸을 다시 보자. 예금은 은행이 예금자에게 진 빚이다. 현금과 은행이 중앙은행에 맡긴 지급준비금은 모두 중앙은행이 진 빚으로 잡힌다.
          </p>

          <p className="leading-7">
            여기에 법이 한 겹 더 얹힌다. <strong>법정통화</strong>는 채무를
            갚겠다고 내밀었을 때 채권자가 거절할 수 없도록 법이 강제 통용력을
            부여한 화폐이다. 한국에서는 한국은행권이 이에 해당한다. 다만
            이것은 &ldquo;빚을 갚는 수단으로 인정된다&rdquo;는 뜻이지, 모든 가게가
            현금을 반드시 받아야 한다는 뜻도, 그 값이 보장된다는 뜻도 아니다.
          </p>
        </div>

        <CitationBlock
          source="McLeay, Radia, Thomas · Money in the modern economy: an introduction (Bank of England Quarterly Bulletin 2014 Q1)"
          citeKey={1}
          href="https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-in-the-modern-economy-an-introduction"
        >
          중앙은행이 직접 쓴 개론으로, 현대의 돈을 &ldquo;모두가 남들도 받아 줄
          것이라 믿기 때문에 특별해진 차용증&rdquo;으로 정의하고 현금·예금·지급
          준비금을 각각 어느 부문이 어느 부문에 진 채무인지로 나눈다. 다만 이
          자료는 영국 제도를 기준으로 쓰였고 예금의 대부분이 은행 대출로
          만들어진다는 주장의 근거는 이 글이 아니라 같은 호의 별도 논문에
          있다. 그 구조는 예금 창조를 다루는 다음 단계에서 따로 확인한다.
        </CitationBlock>

        <div id="issuer-layers" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            같은 원이라도 누가 발행했느냐에 따라 위험이 다르다
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              약속한 돈을 돌려받지 못할 가능성도 있다. 예금 1억 원과 현금 1억 원은 액수는 같아도 갚을 상대가 달라 위험도 다르다. 처음 그림에서 돈을 발행자별로 나눈 이유다.
            </p>
          </div>

          <ProgressiveDetail
            title="예금과 현금은 같은 원인데 왜 위험이 다른가?"
            preview="예금은 개별 은행이, 현금은 중앙은행이 갚아야 하는 빚이라서 갚지 못할 가능성이 다르다."
          >
            <p className="leading-7">
              예금은 그 은행이 부실해지면 약속대로 돌려받지 못할 수 있다. 그래서 대부분의 나라는 일정 한도까지 예금을 보장하는 장치를 따로 둔다. 한국에서는 예금보험공사가 이
              역할을 맡는다. 한도를 넘는 금액은 은행이 정리될 때 다른 채권자들과 함께 손실을 나눠 진다.
            </p>
            <p className="leading-7">
              현금과 지급준비금은 중앙은행의 채무이다. 중앙은행은 자국 통화로 진 빚을 자국 통화를 발행해 갚을 수 있으므로 &ldquo;약속한 원을 못 준다&rdquo;는 의미의
              부도는 일어나지 않는다. 하지만 그 원으로 살 수 있는 양이 줄어드는 일은 얼마든지 일어난다. 상환 불능 위험과 구매력 하락 위험은 서로 다른 위험이다. 하나가 없다고
              다른 하나가 없는 것은 아니다.
            </p>
            <p className="leading-7">
              보장 한도와 적용 범위는 나라마다 다르고 제도 개편으로 바뀐다. 구체적인 금액을 외우기보다 &ldquo;한도 안은 보장, 한도 밖은 채권자로서 손실 분담&rdquo;이라는
              구조를 기억하는 편이 오래간다.
            </p>
          </ProgressiveDetail>
        </div>
      </section>

      <section id="money-aggregates" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          돈을 셀 때 어느 예금까지 넣을까?
        </h2>
        <AggregateFilterViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            돈이 여러 발행자가 진 빚이라면 &ldquo;돈의 총량&rdquo;을 어떻게 셀까? 어떤 빚까지 넣을지 먼저 정해야 한다. 현금으로 바꾸기 쉬운 정도, 곧 유동성을 기준으로 범위를 정해 합산한 숫자가 <strong>통화지표</strong>다.
          </p>

          <p className="leading-7">
            한국은행은 국제통화기금의 통화금융통계 기준에 맞춰 좁은 것부터 넓은
            것까지 여러 지표를 함께 낸다. 현금과 바로 꺼내 쓸 수 있는 예금까지
            세면 M1, 여기에 2년 미만 정기예적금처럼 큰 손실 없이 빠르게 현금화할
            수 있는 상품을 더하면 M2이다. 더 넓히면 금융기관유동성 Lf와
            광의유동성 L이 된다.
          </p>
        </div>

        <div id="aggregation-procedure" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            누가 발행했고 누가 갖고 있을까?
          </h3>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              발행 기관끼리 주고받은 잔액은 빼야 한다. 은행이 다른 은행에 맡긴 예금까지 세면 같은 돈을 두 번 세기 때문이다. 통계에서는 예금을 받는 금융기관과 현금을 찍는 중앙은행을 <strong>예금취급기관</strong>으로 묶는다. 돈이 &ldquo;누구의 빚인가&rdquo;를 물어 발행자 자신과 다른 발행 기관을 집계 대상에서 가려낸다.
            </p>
          </div>

          <AlgorithmBlock
            title="어떤 금융상품을 통화지표에 넣을지 정하는 절차"
            input={[
              "금융상품 목록: 상품마다 발행 기관, 보유 주체, 만기와 중도 해지 조건",
              "포함 기준: 지표가 목표로 하는 유동성 문턱 (예: 즉시 인출 가능 / 2년 미만)",
            ]}
            steps={[
              {
                code: "발행자가 예금취급기관인지 확인한다. 아니면 더 넓은 지표의 후보로만 남긴다.",
                note: "돈은 지급 약속이므로 누가 그 약속을 졌는지가 첫 갈림길이다. 발행자가 다르면 위험도 다르다.",
              },
              {
                code: "보유 주체가 비은행 민간(가계·기업)인지 확인한다. 발행 기관끼리 주고받은 잔액은 제외한다.",
                note: "같은 잔액이 발행자의 부채이면서 다른 발행자의 자산이면 두 번 세게 된다. 이 단계가 중복을 지운다.",
              },
              {
                code: "유동성 문턱을 적용한다. 문턱보다 꺼내기 쉬우면 포함, 어려우면 제외한다.",
                note: "M1과 M2를 가르는 것이 바로 이 문턱이다. 문턱을 낮추면 좁은 지표, 높이면 넓은 지표가 된다.",
              },
              {
                code: "남은 잔액을 합산하고, 어떤 문턱을 썼는지 지표 이름과 함께 기록한다.",
                note: "같은 나라의 M2라도 문턱 정의가 바뀌면 시계열이 끊긴다. 숫자만 보고 시점을 넘나들며 비교하면 안 되는 이유이다.",
              },
            ]}
            output="선택한 유동성 문턱에서의 통화 잔액과, 그 숫자가 어떤 발행자·보유자·문턱 조합을 뜻하는지에 대한 정의"
          />

          <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
            <p className="leading-7">
              어떤 기준을 쓰느냐에 따라 통화량은 달라진다. &ldquo;통화량이 늘었다&rdquo;는 말만으로는 절반밖에 알 수 없다. 무엇을 포함한 지표인지 함께 밝혀야 한다.
            </p>
          </div>

          <CitationBlock
            source="IMF · Monetary and Financial Statistics Manual and Compilation Guide, Chapter 6: Money, Liquidity, Credit, and Debt (2016)"
            citeKey={2}
            href="https://www.imf.org/external/pubs/ft/mfsmcg/c6.pdf"
          >
            각국 통계 작성자를 위한 국제 기준으로, 통화 총량을 발행 부문과 보유
            부문을 먼저 가른 뒤 유동성 기준으로 묶어 정의하라고 규정한다. 위
            절차의 첫 두 단계가 여기서 나온다. 다만 이 매뉴얼은 지표를 어떻게
            만들지에 대한 기준이지, 어떤 지표가 경기를 잘 설명하는지에 대한
            연구가 아니다. 통화량과 물가의 관계를 이 문서로 뒷받침할 수는
            없다.
          </CitationBlock>

          <CitationBlock
            source="한국은행 · 최근 유동성 상황에 대한 이해 (2025-12-16)"
            citeKey={3}
            href="https://www.bok.or.kr/portal/bbs/B0000347/view.do?nttId=10095141&menuNo=201106"
          >
            한국의 M1·M2·Lf·L이 각각 무엇까지 포함하는지 발행 기관과 상품 범위로
            정리한 한국은행 자료이다. 본문의 한국 지표 구분은 여기에 맞췄다.
            특정 시점의 잔액 수치는 발표 시점 기준이므로 여기서는 숫자가
            아니라 구분 기준만 가져왔다.
          </CitationBlock>
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          카드로 결제할 때 실제로 오가는 돈
        </h2>
        <ShortExplainer spec={CLAIM_CARD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            신용카드로 결제해도 카드 자체가 돈은 아니다. 직불카드는 &ldquo;내 예금을 당신에게 옮겨 달라&rdquo;는 지시를 전하고, 이때 쓰는 돈은 은행 장부에 적힌 예금이다. 신용카드는 먼저 돈을 빌려 쓰고 나중에 대금을 갚는다. 결제 수단과 그 대금으로 쓰는 돈을 구분해야 한다.
          </p>

          <p className="leading-7">
            교통카드 잔액이나 상품권처럼 발행자가 좁게 정해진 것들도 마찬가지로
            경계에 있다. 발행자의 빚이라는 점은 예금과 같지만 받아 주는
            범위가 좁고 M1·M2에도 들어가지 않는다. 앞 절의 절차로 따지면
            발행자가 예금취급기관이 아니기 때문에 첫 단계에서 M1·M2 후보에서
            갈린다.
          </p>

          <p className="leading-7">
            이제 그림 맨 아래의 화살표가 예금자의 청구권을 가리킨다는 걸 알 수 있다. 그렇다면 은행은 어떻게 처음에 그 빚을 지게 됐을까? 중앙은행이 금리를 정할 때 움직이는 것과 시장에서 청구권에 값을 매기는 방법도 남은 화살표에 담겨 있다.
          </p>

          <p className="leading-7">
            이 질문에는 &ldquo;지금의 1원과 1년 뒤의 1원은 다르다&rdquo;는 계산이 공통으로 필요하다. 은행이 예금을 만드는 과정을 보기 전에 <Link to="/finance/money/time-value-and-discounting">시간의 값을 재는 법</Link>에서 할인과 현재가치부터 살펴보자.
          </p>
        </div>
      </section>
    </div>
  );
}
