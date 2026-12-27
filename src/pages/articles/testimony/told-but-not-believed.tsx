import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ThreeAccountsViz from "./told-but-not-believed/viz/ThreeAccountsViz";
import ReportVsBelieveViz from "./told-but-not-believed/viz/ReportVsBelieveViz";
import SameDemandViz from "./told-but-not-believed/viz/SameDemandViz";
import {
  ARGOS_NEXT_SHORT,
  ARGOS_SCOPE_SHORT,
  ARGOS_TAGS_SHORT,
  ARGOS_THREE_SHORT,
} from "./told-but-not-believed/viz/section-flows.shorts";

/**
 * 믿지 않는 이야기도 적는다고 그는 규칙으로 적었다
 *
 * 역사 2편. 1편이 한 책 안에 만들어진 방법이 다른 두 칸이 있다는 것을
 * 세웠고, 이 글은 그 다음 자리를 본다. 1차 자료는 헤로도토스 『역사』 7권
 * 148~152절이고 Macaulay 영역본(Project Gutenberg eBook 2456) 전사본으로
 * 읽었다. facsimile이 아니므로 쪽수를 적지 않고 권·절 번호까지만 적는다.
 */
export default function ToldButNotBelievedArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          아르고스가 빠진 까닭을 적은 답은 셋
        </h2>

        <ThreeAccountsViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            페르시아가 그리스를 치러 올 때 아르고스는 연합에 들어오지 않았다. 헤로도토스는
            그 까닭을 적으면서 하나를 고르지 않고 <strong>셋을 나란히 적어 둔다.</strong>{" "}
            아르고스인 스스로의 설명과 헬라스에 돌던 다른 이야기가 있고, 아르고스인이야말로
            페르시아를 불러들인 당사자였다는 더 심한 이야기까지 있다.
          </p>

          <p className="leading-7">
            셋이 아르고스에 지우는 책임은 전혀 다르다. 첫째대로라면 신탁을 따랐는데
            스파르타가 양보하지 않아 빠진 것이고, 셋째대로라면 침략을 부른 쪽이다.
            그런데도 저자는 크세르크세스가 정말 사자를 보냈는지, 아르고스 사절이 수사에서 정말
            그렇게 물었는지는 확실히 말할 수 없다고 적은 뒤, 아르고스인이
            보고하는 것 말고는 이 문제에 아무 의견도 밝히지 않는다고 덧붙인다.
          </p>

          <p className="leading-7">
            <strong>
              믿지 않으면서 적은 문장이 책에 남아 있다면, 읽는 쪽은 그것을 무엇으로
              다뤄야 할까?
            </strong>{" "}
            <Link to="/history/testimony/speeches-were-reconstructed">1편</Link>에서 한 책
            안에 만드는 방법이 다른 두 칸이 있다는 것을 세웠으니, 이번에는 저자가 그 칸
            안에서 믿는 것과 믿지 않는 것을 어떻게 갈라 두었는지 볼 차례다.
          </p>

          <p className="leading-7">
            볼 자리는 네 곳이다. 세 이야기가 각각 무엇인지, 이야기마다 붙은 꼬리표가
            무슨 일을 하는지, 저자가 전할 의무와 믿을 의무를 어떻게 갈랐는지, 그 규칙은
            어디까지 걸리는지.
          </p>

          <p className="leading-7">
            <em>
              여기서 멈추더라도 하나는 남는다. 사료에 적힌 문장이라고 해서 저자가 믿는
              문장이라는 보장은 없다.
            </em>
          </p>
        </div>
      </section>

      <section id="three-accounts" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 1. 같은 일을 두고 책에 함께 실린 세 설명
        </h2>

        <ShortExplainer spec={ARGOS_THREE_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            첫째는 아르고스인 자신의 말이다. 바르바로이가 움직인다는 소식을 누구보다 먼저
            알고 델포이에 사람을 보내 어떻게 해야 가장 좋겠느냐고 물었더니, 창을 거두어
            잘 지키라는 답이 왔다고 한다.
          </p>

          <p className="leading-7">
            뒤에 그리스 사절이 오자 아르고스는 스파르타와 30년 화평을 맺고 연합 지휘권의
            절반을 받으면 응하겠다고 했다. 스파르타가 두 왕 가운데 누구도 지휘권에서 뺄 수 없으니 아르고스 왕에게 두 왕과 똑같은
            표 하나를 주겠다고 하자
            사절에게 해 지기 전에 떠나라고 통고했다는 데까지가 첫째 설명이다.
          </p>

          <p className="leading-7">
            둘째는 헬라스에 돌던 다른 이야기다. 크세르크세스가 원정에 나서기 전에
            아르고스로 사자를 보내 페르세우스의 후손이라는 혈연을 들며 가만히 있으라고
            했고, 아르고스인은 그 말을 크게 여겨 처음에는 돕겠다고도 몫을 달라고도 하지
            않았다.
          </p>

          <p className="leading-7">
            나중에 그리스 쪽이 끌어들이려 하자, 스파르타가 지휘권을 나눠 주지 않으리라는
            것을 알면서 <strong>가만히 있을 구실을 얻으려고</strong> 지휘권을 요구했다는
            것이다.
          </p>

          <p className="leading-7">
            셋째는 저자가 맨 끝에 한 줄로 덧붙인다. 아르고스인이 바로 페르시아를 불러들여
            헬라스를 치게 한 자들이었다는 말도 전해진다는 것인데, 스파르타와의 전쟁이
            나쁘게 끝난 터라 당장의 괴로움을 견디느니 무엇이든 겪는 편을 택했다는
            이유까지 함께 옮긴다.
          </p>
        </div>

        <SameDemandViz />

        <TermBreakdown
          title="세 설명이 가리키는 책임"
          description="같은 사실을 설명하면서도 아르고스를 놓는 자리가 서로 다르다."
          items={[
            {
              term: "아르고스인의 설명",
              description:
                "신탁을 따랐고 조건이 맞지 않아 빠졌다는 설명이다. 책임은 양보하지 않은 스파르타 쪽으로 간다.",
              example:
                "30년 화평과 지휘권 절반을 요구했는데, 스파르타는 지휘권을 반으로 나누는 대신 아르고스 왕에게 두 왕 각각과 같은 표를 주겠다고 했다.",
              boundary:
                "저자는 '아르고스인이 보고한다'는 꼬리표를 붙여 이 설명을 옮긴다.",
            },
            {
              term: "헬라스에 돌던 이야기",
              description:
                "페르시아 쪽의 제안을 받고 이미 빠지기로 한 뒤에 구실을 만들었다는 이야기다. 책임이 아르고스로 옮겨 온다.",
              example:
                "지휘권 요구를 조건이 아닌, 가만히 있을 구실로 본다.",
              boundary:
                "같은 행동(지휘권 요구)을 두 설명이 정반대로 해석한다. 행동만으로는 둘을 가릴 수 없다.",
            },
            {
              term: "불러들였다는 이야기",
              description:
                "아르고스인이 침략을 부른 당사자였다는 말로, 책임이 가장 무겁다.",
              example:
                "스파르타와의 전쟁이 나쁘게 끝나 당장의 괴로움을 벗으려 했다는 이유까지 함께 전해진다.",
              boundary:
                "저자는 이것도 '전해진다'로만 적을 뿐 자기 판단을 붙이지 않는다.",
            },
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>셋이 무엇인지는 잡혔다. 이제 셋이 왜 섞이지 않는지가 남는다.</em>
          </p>
        </div>
      </section>

      <section id="tags" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 2. 셋을 가르는 꼬리표
        </h2>

        <ShortExplainer spec={ARGOS_TAGS_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            세 설명은 내용으로 서로를 부정하는데도 한 책에 함께 있다. 섞이지 않는 것은
            설명이 들어오는 자리마다 <strong>누구의 말인지가 적혀 있기 때문</strong>이다.
            첫째는 아르고스인이 자기 일을 이렇게 보고한다고 적혀 들어오고, 둘째는 헬라스에
            다른 이야기가 전해진다고, 셋째는 이런 말도 전해진다고 적혀 들어온다.
          </p>

          <p className="leading-7">
            꼬리표는 설명 안에서도 계속 붙는다. 아르고스인의 설명을 옮기는 동안
            &quot;그들은 말한다&quot;가 거듭 되풀이되어, 신탁을 받았다는 대목도 조건을
            걸었다는 대목도 아르고스인의 보고로 남을 뿐 저자의 서술로 넘어가지 않는다. 한
            문단 안에서도 어디까지가 누구의 주장인지 놓치지 않게 되는 셈이다.
          </p>

          <p className="leading-7">
            이 장치가 없다면 세 설명은 서로 어긋나는 서술이 되어 책의 신뢰를 깎았을 것이다.
            꼬리표가 붙으면 <strong>서로 다른 보고 세 개</strong>가 되고, 모순은 저자가
            아니라 당대 사람들 사이의 것이 된다. 보고가 갈렸다는 사실 자체가 기록의
            내용이 되는 것이다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>꼬리표가 하는 일은 여기까지다. 저자는 이 꼬리표를 발판으로 무엇을 할 수 있게 됐을까?</em>
          </p>
        </div>
      </section>

      <section id="two-duties" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 3. 전할 의무와 믿을 의무는 따로
        </h2>

        <ReportVsBelieveViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            세 설명을 적어 둔 뒤 저자는 자기가 무엇을 하는지 한 문장으로 밝힌다. 전해지는
            것을 전할 의무는 있지만 그것을 다 믿을 의무는 없다는 말이다. 적는 일과 믿는
            일을 하나로 묶으면 믿지 못하는 이야기는 책에 들어오지 못하고, 그런 이야기가
            있었다는 사실까지 함께 사라진다.
          </p>
        </div>

        <CitationBlock
          source="헤로도토스, 『역사』 7권 152절 · G. C. Macaulay 영역"
          citeKey={1}
          href="https://www.gutenberg.org/ebooks/2456"
        >
          원문은 이렇다 — “I however am bound to report that which is
          reported, though I am not bound altogether to believe it; and let this
          saying be considered to hold good as regards every narrative in the
          history.” 같은 절의 앞부분에는 확실히 말할 수 없다고, 아르고스인
          자신이 보고하는 것 외에는 의견을 밝히지 않겠다고 적혀 있다. Project Gutenberg의
          Macaulay 영역본 전사본(eBook 2456)으로 7권을 읽었다. facsimile이 아니어서 쪽수
          대신 권·절 번호까지만 적으며, 한국어 서술은 이 글이 옮긴 것이고 공인된 번역이
          아니다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            둘을 가르면 책에 담기는 것이 늘어난다. 믿는 이야기와 믿지 않는 이야기가 함께
            들어올 뿐 아니라 믿지 않는다는 사실까지 따라 들어오는데, 읽는 쪽이 여기서
            얻는 것은 확정된 답이 아니라 두 가지다. 무엇이 전해졌는지, 그리고 저자가
            그것을 어디까지 받아들였는지.
          </p>

          <p className="leading-7">
            판정을 미뤘다고 저자가 입을 다문 것은 아니다. 같은 절에서 그는 모든 사람이
            자기가 겪은 나쁜 일을 한곳에 모아 이웃의 몫과 바꾸려 들더라도, 이웃이 겪은
            일을 자세히 들여다본 뒤에는 자기가 가져온 몫을 기꺼이 되가져갈 것이라고
            적는다. 그러니 가장 비열하게 행동한 것은 아르고스인이 아니라는 말도 덧붙인다.
          </p>

          <p className="leading-7">
            누가 가장 나쁜가를 따지는 일과 무엇이 전해졌는가를 적는 일은 서로 다르다.
            저자는 두 작업을 한 절 안에서 따로 해 보여 그 차이를 드러낸다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>두 의무는 갈렸다. 그렇다면 이 규칙은 이 한 대목에만 걸릴까?</em>
          </p>
        </div>
      </section>

      <section id="scope" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 4. 책 전체에 걸린다고 못 박은 규칙
        </h2>

        <ShortExplainer spec={ARGOS_SCOPE_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            같은 문장의 뒷부분이 이 글에서 가장 중요한 대목이다. 저자는 이 말이{" "}
            <strong>이 역사의 모든 서술에 대해 유효한 것으로 여겨지게 하라</strong>고 써
            둔다. 아르고스 이야기 한 자리에서 꺼낸 변명이 아니라 책 전체에 걸리는 규칙으로
            선언한 셈이다.
          </p>

          <p className="leading-7">
            범위가 적혀 있으면 독자가 할 일도 달라진다. 이 책의 어느 대목을 읽든 그 문장이
            저자가 믿는 문장이라고 가정할 수 없고, 전해지는 말을 옮긴 문장으로 읽는 쪽이
            기본값이 된다. 그러니 이 책에서 무언가를 인용할 때는 그 자리에 꼬리표가 붙어
            있는지, 저자가 자기 판단을 따로 적어 두었는지부터 본다.
          </p>

          <p className="leading-7">
            책을 약하게 만드는 규칙처럼 보여도 실제는 반대다. 규칙이 없으면 독자는 모든
            문장을 저자의 주장으로 읽다가 어긋난 대목을 만나 책 전체를 의심하게 된다.
            규칙이 있으면 어긋난 대목은 당대의 보고가 갈렸다는 증거로 읽힌다.{" "}
            <strong>책에서 꺼낼 수 있는 것과 꺼낼 수 없는 것의 경계는 저자의 선언에 따라 정해진다.</strong>
          </p>
        </div>

        <ProgressiveDetail
          title="그렇다면 믿지 않는 이야기를 적는 것은 언제나 좋은 일일까?"
          preview="아니다. 꼬리표와 범위 선언이 함께 있을 때만 그렇다."
        >
          <p className="leading-7">
            전해지는 것을 다 적으면서 어느 것이 누구의 말인지 적지 않으면, 독자는 세
            설명을 한 저자의 모순된 서술로 읽게 된다. 범위를 적지 않으면 어느 대목이 믿어서
            적은 것이고 어느 대목이 전해서 적은 것인지 가릴 수 없다. 전해진 것을 다 남기고,
            각각에 출처를 붙이고, 그 방식이 책 전체에 걸린다고 적어 두는 세 가지가 함께
            있어야 쓸 수 있는 기록이 된다.
          </p>
          <p className="leading-7">
            1편의 저자는 두 칸의 만듦새를, 이 글의 저자는 믿음의 범위를 밝혔다. 두 진술에
            담긴 것은 사건이 아니라 기록 쪽의 정보이고, 그 정보가 있는 사료와 없는 사료를
            똑같이 믿을 수는 없다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>
              이 글의 답은 여기서 닫힌다. 믿지 않으면서 적은 문장은 저자의 주장이 아니라,
              당대에 그런 말이 돌았다는 기록이다.
            </em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          다음은 적은 사람이 그 자리에 있었던 경우
        </h2>

        <ShortExplainer spec={ARGOS_NEXT_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            지금까지는 전해 들은 말을 저자가 어떻게 적는지를 봤다. 그렇다면 적은 사람이 사건의
            한복판에 있었다면 어떨까? 게다가 한쪽 편에서 싸우다가 다른 쪽으로 넘어간
            당사자라면 말이다. 직접 보았으니 꼬리표가 필요 없는 걸까, 아니면 다른 종류의
            꼬리표가 필요한 걸까? 다음 글이 이 질문을 잇는다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 아르고스가 지휘권을 요구한 같은 행동을 두 설명은 어떻게 다르게 읽을까?{" "}
            <strong>(답: 부품 1절)</strong>
          </p>

          <p className="leading-7">
            2. 세 설명이 한 저자의 모순된 서술로 읽히지 않는 까닭은 무엇일까?{" "}
            <strong>(답: 부품 2절)</strong>
          </p>

          <p className="leading-7">
            3. 이 책의 한 문장을 인용하려면 먼저 무엇을 확인해야 할까?{" "}
            <strong>(답: 부품 4절)</strong>
          </p>
        </div>

        <ContentBoundary article="told-but-not-believed" />
      </section>
    </div>
  );
}
