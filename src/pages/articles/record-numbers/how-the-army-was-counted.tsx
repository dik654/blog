import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import EnclosureCountViz from "./how-the-army-was-counted/viz/EnclosureCountViz";
import WhereItCanSlipViz from "./how-the-army-was-counted/viz/WhereItCanSlipViz";
import AccumulatedErrorViz from "./how-the-army-was-counted/viz/AccumulatedErrorViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  COUNTED_SPEC,
  HANDOFF_SPEC,
  OPENING_SPEC,
  TWO_NUMBERS_SPEC,
} from "./how-the-army-was-counted/viz/sections.shorts";

/**
 * 170만이라는 수가 어떤 절차로 나왔는지 적혀 있다
 *
 * 역사 4편, 두 번째 분류의 첫 글. 사료에 적힌 숫자를 센 결과로 받지 않고
 * 센 절차를 묻는다. 1차 자료는 헤로도토스 『역사』 7권 60절이고 Macaulay
 * 영역본(Project Gutenberg eBook 2456) 전사본으로 읽었다. facsimile이
 * 아니므로 쪽수를 적지 않고 권·절 번호까지만 적는다.
 */
export default function HowTheArmyWasCountedArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          170만이라고 적은 다음 줄에 세는 방법이 있다
        </h2>
        <ShortExplainer spec={OPENING_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            페르시아 군대의 규모를 적은 대목에는 육군 전체가 170만이라는 수가
            나온다. 오늘 읽는 쪽은 이런 수를 보면 누군가 사람을 헤아려 얻은
            결과로 받기 쉬운데, 이 사료는 드물게{" "}
            <strong>그 수를 어떻게 얻었는지를 바로 다음 줄에 적어 두었다.</strong>
          </p>

          <p className="leading-7">
            먼저 1만 명을 한곳에 모아 할 수 있는 만큼 빽빽하게 세우고 그
            바깥으로 원을 두른다. 사람들을 내보낸 뒤 원의 둘레에 거친 돌로
            배꼽 높이의 담을 쌓고, 그다음부터는 다른 사람들을 그 안으로 들여보내
            공간을 채우고 비우기를 되풀이한다.
          </p>

          <p className="leading-7">
            <strong>
              그렇다면 170만은 사람을 헤아린 결과일까, 아니면 다른 무엇을 헤아린
              결과일까?
            </strong>{" "}
            <Link to="/history/testimony/speeches-were-reconstructed">
              앞 분류
            </Link>
            가 서술이 어떻게 만들어졌는지를 물었다면, 이 분류는 숫자가 어떻게
            만들어졌는지를 묻는다.
          </p>

          <p className="leading-7">
            답을 찾으려면 같은 문장에 출처가 다른 두 숫자가 함께 앉은 사정부터
            봐야 한다. 그 뒤에 절차가 무엇이었고 그래서 무엇이 세어졌는지, 이
            절차가 어디서 어긋나는지를 차례로 따라간다.
          </p>

          <p className="leading-7">
            <em>
              여기서 멈추더라도 하나는 가져갈 수 있다. 사료의 숫자를 읽을 때
              먼저 물을 것은 크기가 아니라 단위다.
            </em>
          </p>
        </div>
      </section>

      <section id="two-numbers" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          적지 못한 수와 적을 수 있던 수
        </h2>
        <ShortExplainer spec={TWO_NUMBERS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            이 절은 못 하겠다는 말로 시작한다. 각 민족이 얼마씩 보냈는지는 아무도
            보고하지 않아 확실한 정보를 줄 수 없다고 적은 뒤에, 육군 전체의 수는
            170만으로 나왔다고 덧붙인다.
          </p>

          <p className="leading-7">
            한 문장 안에서 두 숫자의 처지가 갈린다. 민족별 수는{" "}
            <strong>보고가 없어서</strong> 적을 수 없고, 전체 수는{" "}
            <strong>절차가 있어서</strong> 적을 수 있다. 전해 들은 것에 기대는 수와
            절차에서 나오는 수는 종류가 다른데, 저자는 둘을 나란히 두어 그 차이를
            보인다.
          </p>

          <p className="leading-7">
            겉보기에 두 숫자는 같은 꼴로 적힐 수 있어서 이 구분이 중요하다. 만약
            민족별 수가 어딘가에서 전해졌다면 그것도 숫자로 적혔을 테고, 독자는
            170만과 같은 무게로 읽었을 것이다. 둘을 갈라 주는 것은 숫자의 모양이
            아니라 그 옆에 적힌 말이다.
          </p>
        </div>

        <TermBreakdown
          title="같은 절의 두 숫자"
          description="적을 수 있었는지가 출처에 따라 갈린다."
          items={[
            {
              term: "민족별 수 · 적지 못함",
              description:
                "각 민족이 얼마씩 보냈는지는 확실한 정보를 줄 수 없다고 적는다.",
              example:
                "아무도 그것을 보고하지 않았다는 것을 이유로 든다. 들은 바가 없으면 수를 만들지 않는다는 뜻이다.",
              boundary:
                "민족별 구성이 궁금해도 이 절에서는 답을 얻을 수 없다. 얻을 수 있는 정보는 저자가 그 사실을 적어 두었다는 것까지다.",
            },
            {
              term: "전체 수 · 170만",
              description:
                "육군 전체의 수는 그렇게 나왔다고 적고, 어떻게 나왔는지를 이어서 적는다.",
              example:
                "1만 명이 들어가는 담을 만들고 채움을 되풀이해 얻었다.",
              boundary:
                "절차에서 나온 수이므로 절차의 한계가 곧 수의 한계다. 뒤에서 그 한계를 따져 본다.",
            },
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>두 숫자의 처지가 갈렸으니, 이제 절차에서 나온 수의 속을 열어
            보자.</em>
          </p>
        </div>
      </section>

      <section id="procedure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          눈금을 만드는 일, 채우는 일
        </h2>
        <EnclosureCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            적힌 절차를 단계로 끊어 보면 앞의 세 단계는 눈금을 만드는 일이고 뒤의
            두 단계는 그 눈금을 쓰는 일이다. 눈금은 한 번만 만들면 되지만, 쓰는
            일은 사람이 남아 있는 동안 되풀이한다.
          </p>
        </div>

        <AlgorithmBlock
          title="사료에 적힌 세는 절차"
          input={[
            "1만 명이라는 출발 단위",
            "거친 돌",
            "아직 세지 않은 군대",
          ]}
          steps={[
            {
              code: "1만 명을 한곳에 모아 할 수 있는 만큼 빽빽하게 세운다",
              note: "이 1만 명을 무엇으로 세었는지는 적혀 있지 않다. 절차의 출발점은 절차 바깥에서 온다.",
            },
            {
              code: "모인 사람들 바깥으로 원을 두른다",
              note: "원은 1만 명이 차지하는 크기를 땅 위에 남긴다. 여기서 사람 수가 면적으로 바뀐다.",
            },
            {
              code: "사람들을 내보내고 원의 둘레에 배꼽 높이의 담을 쌓는다",
              note: "흙에 그은 선은 지워지니 돌로 고정한다. 배꼽까지라는 높이는 사료에 적혀 있지만 그렇게 정한 까닭은 적혀 있지 않다.",
            },
            {
              code: "다른 사람들을 담 안에 들여보내 공간을 채운다",
              note: "여기부터는 사람을 하나씩 세지 않고 공간을 채워 1만 명씩 잰다. 한 번 채우는 품은 전체 사람 수가 많든 적든 일정하다.",
            },
            {
              code: "다 셀 때까지 되풀이하고, 그 뒤에 민족별로 나눠 세운다",
              note: "민족별로 줄을 세운 것은 세려는 일이 아니라 다 센 뒤의 편성이다. 그래서 이 절차에서는 민족별 수가 나오지 않는다.",
            },
          ]}
          output="1만 단위 170개 분량 — 170만으로 적힘(170은 이 글의 나눗셈)"
        />

        <CitationBlock
          source="헤로도토스, 『역사』 7권 60절 · G. C. Macaulay 영역"
          citeKey={1}
          href="https://www.gutenberg.org/ebooks/2456"
        >
          원문은 이렇다. “they gathered together in one place a body of ten
          thousand men, and packing them together as closely as they could, they
          drew a circle round outside: and thus having drawn a circle round and
          having let the ten thousand men go from it, they built a wall of rough
          stones round the circumference of the circle, rising to the height of a
          man’s navel.” 같은 절은 앞에서 민족별 수를 확실히 줄 수 없다고 적고,
          전체 육군이 “one hundred and seventy myriads”였다고 적는다. 영역자는
          그 수를 1,700,000으로 주석에 풀어 두었다. Project Gutenberg의
          Macaulay 영역본 전사본(eBook 2456)으로 읽었다. facsimile이 아니므로
          쪽수를 적지 않고 권·절 번호까지만 적는다. 한국어 서술은 이 글이 옮긴
          것이고 공인된 번역이 아니다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>절차는 다 나왔다. 그렇다면 이 절차가 실제로 센 것은
            무엇일까?</em>
          </p>
        </div>
      </section>

      <section id="what-was-counted" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          세어진 것은 사람일까, 1만이라는 단위일까
        </h2>
        <ShortExplainer spec={COUNTED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            절차를 끝까지 따라가도 사람을 하나씩 헤아리는 단계는 한 번도 나오지
            않는다. 처음 1만 명은 절차 밖에서 왔고, 그 뒤로는 담을 채우는 식으로 세었다고 적혀 있다.
            그러니 170만은 사람을 하나씩 센 수가 아니라{" "}
            <strong>1만이라는 단위 170개로 된 수</strong>다(170은 이 글의 나눗셈이다).
          </p>

          <p className="leading-7">
            두 수는 같은 크기를 가리켜도 성질이 다르다. 사람을 하나씩 센 수라면
            끝자리까지 뜻이 있지만, 눈금으로 센 수는 눈금보다 작은 차이를 담지
            못한다. 170만의 끝 네 자리는 사람이 정확히 그만큼이었다는 말이 아니라{" "}
            <strong>그 자리에 정보가 없다는 뜻</strong>이다.
          </p>

          <p className="leading-7">
            대신 얻는 것이 있다. 하나씩 세면 품이 사람 수에 비례해 늘고, 중간에
            틀려도 어디서 틀렸는지 찾을 길이 없다. 채움으로 세면 한 번 채우는
            품이 일정하고 횟수만 기억하면 되니, 군대가 클수록 이 방법이 유리하다.
            정확도를 내주고 실행 가능성을 얻은 셈이다.
          </p>
        </div>

        <ProgressiveDetail
          title="오늘 쓰는 측정과 비교하면"
          preview="눈금을 만들고 그 눈금으로 세는 구조는 지금도 같다. 다른 것은 눈금의 크기와 그것을 적어 두는지다."
        >
          <p className="leading-7">
            오늘도 큰 수는 하나씩 헤아리지 않는다. 쌀 한 가마의 무게를 정해 두고
            가마 수를 세거나, 한 묶음의 장수를 정해 두고 묶음 수를 센다. 구조가
            같으니 한계도 같아서, 묶음보다 작은 차이는 결과에 나타나지 않고
            묶음의 크기가 실제와 다르면 그 오차가 묶음 수만큼 곱해진다.
          </p>
          <p className="leading-7">
            달라진 것은 눈금을 적어 두는 관행이어서, 오늘의 통계는 단위와 측정
            방법을 함께 적고 뒷사람은 거기서 해상도를 계산한다. 이 사료가 드문
            까닭도 여기에 있다. 절차가 적혀 있으니 2,400년 뒤에도 이 수가 1만
            단위로 기록됐다고 읽어 낼 수 있는 것이다. 다만 실제 사람 수와의
            총오차가 1만 이내인지는 이 절차만으로 알 수 없다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>무엇을 세었는지는 이렇게 정해졌다. 남은 물음은 그 절차가
            어디서 어긋나는가다.</em>
          </p>
        </div>
      </section>

      <section id="where-it-slips" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          표기 단위 1만보다 클 수 있는 총오차
        </h2>
        <WhereItCanSlipViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            절차가 적혀 있으면 어디서 틀릴 수 있는지도 따질 수 있다. 위의 세
            자리는 사료가 지적한 것이 아니라, 적힌 절차를 보고 이 글이 짚은
            것이다.
          </p>
        </div>

        <AccumulatedErrorViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            마지막 채움에서 빠진 몫은 눈금 한 칸 안에 있을 수 있다. 하지만
            빽빽함과 부대 구성의 차이는 여러 채움에서 되풀이되니, 한 번에 100명씩
            어긋난다면 170개 몫에서 1만 7천 명이 된다. 1만은 표기 단위로 남을 뿐
            총오차의 상한이 아니고, 이 기록만으로는 실제 인원이 어느 범위였는지
            정할 수 없다.
          </p>

          <p className="leading-7">
            한 가지를 더 가려야 한다. 절차가 적혀 있으면 수의 해상도는 알 수
            있지만, 그 수가 실제 군대 규모에 가깝다는 보증까지 생기지는 않는다.
            담의 밀도를 실제보다 크게 잡았다면 170개 몫의 채움이 실제보다 많은
            사람으로 환산되고, 그 오차는 170배로 곱해진다. 절차를 아는 일과
            결과를 믿는 일은 다르다.
          </p>

          <p className="leading-7">
            그래도 절차가 적힌 수와 적히지 않은 수를 같은 자리에 둘 수는 없다.
            절차가 적힌 수라면 어디까지 믿을지를 독자가 계산할 수 있지만, 적히지
            않은 수는 그 계산부터 막힌다. 숫자를 인용하기 전에 절차가 적혀
            있는지부터 보는 까닭이다.
          </p>

          <p className="leading-7">
            <em>이 글의 답은 여기서 닫힌다. 적힌 숫자는 센 절차의 결과여서,
            절차를 모르면 그 수의 뜻도 모른다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          세려고 적지 않은 숫자
        </h2>
        <ShortExplainer spec={HANDOFF_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            이 글의 숫자는 무엇이 얼마나 있는지를 재려고 적혔다. 사료의 숫자가
            모두 그렇지는 않아서, 어떤 숫자는 무엇을 해야 하는지를 정하려고
            적힌다. 소를 훔치면 몇 곱절로 갚으라는 식이다.
          </p>

          <p className="leading-7">
            그런 숫자는 세어서 얻지 않았으니 맞았는지 틀렸는지를 물을 수 없다.
            그렇다면 거기서 읽어 낼 수 있는 것은 무엇이고, 측정한 숫자와 섞으면
            무엇이 잘못될까? 다음 글의 질문이다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 같은 절에서 민족별 수는 적지 못하고 전체 수는 적을 수 있었던 까닭은
            무엇일까? <strong>(답: 적지 못한 수와 적을 수 있던 수)</strong>
          </p>

          <p className="leading-7">
            2. 170만의 끝 네 자리는 어떻게 읽어야 할까?{" "}
            <strong>(답: 세어진 것은 사람일까, 1만이라는 단위일까)</strong>
          </p>

          <p className="leading-7">
            3. 담의 밀도를 실제보다 크게 잡았다면 결과는 어느 쪽으로 얼마만큼
            치우칠까? <strong>(답: 표기 단위 1만보다 클 수 있는 총오차)</strong>
          </p>
        </div>

        <ContentBoundary article="how-the-army-was-counted" />
      </section>
    </div>
  );
}
