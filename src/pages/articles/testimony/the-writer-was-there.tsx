import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import PresenceIsNotEnoughViz from "./the-writer-was-there/viz/PresenceIsNotEnoughViz";
import SplitTheTextViz from "./the-writer-was-there/viz/SplitTheTextViz";
import WitnessDirectionViz from "./the-writer-was-there/viz/WitnessDirectionViz";
import {
  WRITER_AUDIENCE_SHORT,
  WRITER_HANDOFF_SHORT,
  WRITER_OVERVIEW_SHORT,
  WRITER_POSITION_SHORT,
} from "./the-writer-was-there/viz/sections.shorts";

/**
 * 한쪽에서 싸운 사람이 적은 기록을 읽는 법
 *
 * 역사 3편. 1편은 저자가 두 칸을 나눠 만든 경우, 2편은 저자가 믿음의 범위를
 * 선언한 경우였다. 이 글은 저자가 사건의 당사자이고 한쪽 편에서 싸웠던 경우를
 * 본다. 1차 자료는 요세푸스 『유대 전쟁사』 서문이고 Whiston 영역본(Project
 * Gutenberg eBook 2850) 전사본으로 읽었다. facsimile이 아니므로 쪽수를 적지
 * 않고 서문의 절 번호까지만 적는다.
 */
export default function TheWriterWasThereArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한쪽에서 싸운 사람이 쓴 전쟁사
        </h2>
        <div className="not-prose mb-8">
          <ShortExplainer spec={WRITER_OVERVIEW_SHORT} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            유대와 로마의 전쟁을 일곱 권으로 적은 사람은 그 전쟁의 당사자였다. 처음에는
            로마와 맞서 싸웠고 그 뒤에 벌어진 일에는 <strong>있도록 강제되었다</strong>고
            적었으니, 한쪽에서 싸우다 반대쪽 진영에 있게 된 사람이 쓴 전쟁사인
            셈이다.
          </p>

          <p className="leading-7">
            직접 보았다는 사실은 보통 기록의 강점으로 꼽힌다. 그런데 이 저자는 서문
            첫 문단에서 그 자리에 있던 자들도 거짓된 서술을 했다고 적고, 까닭으로
            로마에 아첨하는 기분이나 유대인을 미워하는 마음을 든다. 자기 글의 가장 큰
            자산이 될 대목을 스스로 깎아 놓은 것이다.
          </p>

          <p className="leading-7">
            <strong>
              그렇다면 자리에 있었던 당사자는 자기 기록이 읽힐 수 있게 무엇을 더
              적어야 할까?
            </strong>{" "}
            <Link to="/history/testimony/speeches-were-reconstructed">1편</Link>에서는
            저자가 두 칸을 나눠 만들었고{" "}
            <Link to="/history/testimony/told-but-not-believed">2편</Link>에서는
            믿음의 범위를 선언했는데, 여기서 만나는 저자는 자기 치우침을 먼저 적어
            둔다.
          </p>

          <p className="leading-7">
            따져 볼 것은 다섯 가지다. 먼저 자리에 있었다는 사실이 왜 모자라는지를 묻고, 저자가 자기 자리를 어떻게 적었는지와 사실과 애도를 나눠 읽어 달라는 요청이 무엇을 바꾸는지를 차례로 살핀다. 남은 둘은 적장을 증인으로 세운 대목을 어떻게 볼지와
            겪은 사람을 독자로 둔 장치가 무엇을 하는지인데, 순서대로 따라가면 된다.
          </p>

          <p className="leading-7">
            <em>여기서 덮더라도 하나는 남는다. 목격은 따져야 할 조건일 뿐, 곧바로
            신뢰의 근거가 되지는 않는다.</em>
          </p>
        </div>
      </section>

      <section id="not-enough" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 없던 사람과 있던 사람, 다르게 틀린다
        </h2>
        <PresenceIsNotEnoughViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            서문의 첫 문단은 당대에 나온 다른 기록들을 두 묶음으로 가른다. 한 묶음은
            그 일에 관여하지 않은 사람들이 쓴 것인데, 저자에 따르면 그들은 들은 말을
            모아 헛되고 서로 어긋나는 이야기를 만든 뒤 말재주로 적어 냈다. 다른 묶음은
            그 자리에 있던 사람들이 썼고, 이쪽도 거짓된 서술을 했다고 덧붙인다.
          </p>

          <p className="leading-7">
            두 실패는 원인이 다르다. 관여하지 않은 쪽은 보지 못해서 틀렸고, 자리에
            있던 쪽은 보고 나서 자기 처지에 맞게 적느라 틀렸다. 저자가 꼽는 동기는
            로마에 아첨하는 기분과 유대인을 미워하는 마음 둘이다. 그래서 그들의 글에는
            고발이 들어 있기도 하고 찬사가 들어 있기도 하지만{" "}
            <strong>사실의 정확한 진실은 어디에도 없다</strong>는 것이다.
          </p>

          <p className="leading-7">
            여기가 이 글의 출발점이다. 목격이 곧 신뢰를 준다면 두 번째 묶음은 실패할
            수 없었을 텐데 실제로는 실패했으니, 목격만으로는 근거가 서지 않는다. 목격자가
            어디에 서 있었는지를 따로 물어야 하는 이유다.
          </p>
        </div>

        <TermBreakdown
          title="두 묶음의 실패"
          description="원인이 다르니 고치는 방법도 다르다."
          items={[
            {
              term: "관여하지 않은 사람의 실패",
              description:
                "들은 말을 모아 적다 보니 서로 어긋나는 이야기들이 그대로 한 책에 들어갔다.",
              example:
                "저자는 그들이 그것을 말재주로 적어 냈다고 쓴다. 글이 매끄럽다고 사실이 맞는 것은 아니다.",
              boundary:
                "이 실패는 자리에 가면 줄어든다. 목격이 쓸모없다는 뜻이 아닌 것이다.",
            },
            {
              term: "자리에 있던 사람의 실패",
              description:
                "보고 나서 자기 처지에 맞게 적었고, 저자는 그 동기로 아첨과 증오를 든다.",
              example:
                "그들의 글에는 고발과 찬사가 번갈아 들어 있고 사실의 정확한 진실은 어디에도 없다고 한다.",
              boundary:
                "이 실패는 자리에 가도 줄지 않는다. 줄이려면 다른 장치가 필요한데, 뒤에서 볼 장치들이 바로 그것이다.",
            },
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>그렇다면 저자는 두 번째 실패를 줄이려고 무엇부터 했을까?</em>
          </p>
        </div>
      </section>

      <section id="own-position" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 어느 편에 있었는지 글머리에 적는다
        </h2>
        <div className="not-prose mb-8">
          <ShortExplainer spec={WRITER_POSITION_SHORT} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            두 실패를 적은 바로 다음 줄에서 저자는 자기를 소개한다. 마티아스의 아들
            요셉이며 태생이 히브리인인 제사장으로, 처음에는 자기도 로마와 맞서 싸웠고
            그 뒤에 벌어진 일에는 있도록 강제되었다는 것이다. 이름과 혈통, 신분, 전쟁에서
            선 자리가 한 문장에 함께 들어 있다.
          </p>

          <p className="leading-7">
            자격을 내세우려는 소개로 읽기는 어렵다. 바로 앞에서 아첨과 증오를 실패의
            원인으로 적었으니, 양쪽을 다 거쳤다는 말은{" "}
            <strong>자기에게도 그 두 동기가 걸릴 수 있다고 독자에게 먼저 알려 주는 셈</strong>이
            된다. 제사장이라는 신분과 맞서 싸운 이력은 유대 쪽으로, 처음에만 맞서 싸웠다고 적은 그 뒤의 일은 로마 쪽으로 치우칠 자리다.
          </p>

          <p className="leading-7">
            2편의 저자가 서술마다 누구의 말인지를 붙였다면 여기서는{" "}
            <strong>저자 자신에게 꼬리표가 붙는다.</strong> 꼬리표를 받는 쪽이 보고가 아니라
            저자인 것이다. 덕분에 독자는 모든 문장을 똑같이 의심하는 대신 주장의 방향에
            따라 다르게 따질 수 있고, 로마에 유리한 주장과 유대에 유리한 주장에도 같은
            무게를 두지 않게 된다.
          </p>
        </div>

        <CitationBlock
          source="요세푸스, 『유대 전쟁사』 서문 1절 · William Whiston 영역"
          citeKey={1}
          href="https://www.gutenberg.org/ebooks/2850"
        >
          원문은 이렇다 — “while those that were there present have given
          false accounts of things, and this either out of a humor of flattery to
          the Romans, or of hatred towards the Jews… Joseph, the son of
          Matthias, by birth a Hebrew, a priest also, and one who at first
          fought against the Romans myself, and was forced to be present at what
          was done afterwards, [am the author of this work].” 대괄호 안은
          영역자가 보충한 부분이다. Project Gutenberg의 Whiston 영역본
          전사본(eBook 2850)으로 서문 전체를 읽었다. facsimile이 아니어서
          쪽수는 적지 않고 서문의 절 번호까지만 적으며, 한국어 서술은 이 글이
          옮긴 것이지 공인된 번역이 아니다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>치우칠 자리는 알렸지만 그것만으로 글이 읽히지는 않아서 요청 하나가
            따라온다.</em>
          </p>
        </div>
      </section>

      <section id="split" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 사실과 애도, 누가 나눠 읽나
        </h2>
        <SplitTheTextViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            서문 4절에서 저자는 양쪽의 일을 다 정확히 다루겠다고 적는다. 그러면서도
            자기가 겪고 있는 감정에 말을 맞출 것이며 자기 나라가 겪은 비참을
            얼마간 탄식하는 것은 허락되어야 한다고 덧붙인다. 그러고는 자기를 끝까지
            비난하려는 사람이 있다면{" "}
            <strong>사실은 역사 부분으로 돌리고 탄식은 글쓴이 자신에게만 돌리라</strong>고
            요청한다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            1편의 저자는 두 칸을 손수 나눠 놓았지만 여기서는 나누는 일이 독자에게
            넘어온다. 어느 문장이 사실 서술이고 어느 문장이 탄식인지 저자가 표시해 주지
            않기 때문이다. 그래도 가릴 수 있으려면 둘이 섞여 있다는 말은 미리 해 두어야
            하니, 이 요청은 <strong>섞였다는 사실의 공개</strong>가 있어야 작동한다.
          </p>

          <p className="leading-7">
            약점도 있다. 나누는 기준을 저자가 주지 않아서 어느 문장이 어느 칸인지
            독자마다 다르게 판단하게 된다. 2편의 꼬리표가 이야기마다 붙어 있던 것과 달리
            여기서는 경계가 흐리다. 요청만으로는 모자라는 까닭에 저자는 글 바깥에 댈
            것을 따로 내놓는다.
          </p>

          <p className="leading-7">
            <em>저자가 바깥에 댄 것은 둘이다. 하나는 증인이고 하나는 독자다.</em>
          </p>
        </div>
      </section>

      <section id="hostile-witness" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 적장을 증인으로 세운 대목
        </h2>
        <WitnessDirectionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            같은 4절에 무거운 주장이 하나 있다. 자기 나라를 망친 것은 자기들 안의
            난동하는 기질이었고 로마의 힘을 끌어온 것은 유대인 가운데 폭군들이었으며,
            로마는 마음에 없이 공격해 왔다는 것이다. 성전이 불에 탄 것도 그 폭군들
            탓으로 돌린다.
          </p>

          <p className="leading-7">
            저자는 이 주장의 증인으로 그 성을 무너뜨린 티투스 카이사르를 댄다. 티투스는
            전쟁 내내 난동하는 자들에게 억눌린 백성을 불쌍히 여겼고, 일을 꾸민 자들에게
            회개할 틈을 주려고 성 치는 일을 스스로 자주 늦추었다고 저자는 쓴다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">

          <p className="leading-7">
            적국의 사령관을 증인으로 세운 것은 눈여겨볼 만한 선택이다. 자기 편의
            증언은 같은 편의 말이라서 깎이지만, 적의 사령관이 같은 말을 한다면 자기 편에
            유리하자고 한 말로 보이지 않는다. 2편에서 본 쏠림의 문제를 피하는 방식이다.
          </p>

          <ProgressiveDetail
            title="그러면 이 증언은 깎이지 않을까?"
            preview="증인이 누구에게 유리한지를 함께 보면 다시 걸린다. 이 판단은 이 글이 더한 것이다."
          >
            <p className="leading-7">
              이 주장은 전쟁의 책임을 로마에서 유대 내부의 폭군들로 옮기는데, 그 방향은
              로마 쪽에 유리하다. 게다가 저자는 로마와 맞서 싸운 것은 처음뿐이었다고 스스로 적는다. 그렇다면
              티투스를 증인으로 댄 일이 적대 증인을 세운 것이 아니라{" "}
              <strong>이해가 같은 쪽을 세운 것</strong>일 수도 있는 셈이다. 적장이라는 사실만으로
              그 증언을 적대 증언으로 셀 수는 없다.
            </p>
            <p className="leading-7">
              이 판단은 저자가 적어 둔 것이 아니라 이 글이 더한 읽기다. 저자가 적어 둔
              것은 자기가 양쪽을 거쳤다는 말, 책임이 내부에 있다는 주장, 그 주장의 증인이
              티투스라는 지목까지다. 셋을 나란히 놓고 방향을 보는 일은 독자의 몫인데,
              저자가 1절에서 자기 자리를 먼저 밝혀 둔 덕분에 할 수 있다.
            </p>
            <p className="leading-7">
              그래서 이 대목의 결론은 두 겹이 된다. 그런 주장이 그 자리에서 제기되었고
              근거로 티투스가 거론되었다는 것이 하나다. 동시에 그 주장의 방향은 저자의 당시 처지와 같은 쪽이었다는 것이 또 하나인데, 두 겹은 서로를 부정하지 않아서 함께 적을 수 있다.
            </p>
          </ProgressiveDetail>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>증인 말고도 저자가 바깥에 댄 것이 하나 더 있다. 누구를 독자로
            삼았느냐다.</em>
          </p>
        </div>
      </section>

      <section id="audience" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          5. 전쟁을 겪은 사람이 읽는다면
        </h2>
        <div className="not-prose mb-8">
          <ShortExplainer spec={WRITER_AUDIENCE_SHORT} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            서문 8절에서 저자는 일이 벌어지는 것을 보았거나 그 안에서 겪은 대로
            정확하게 적겠다고 하고, 몸으로 겪은 재난도 하나 감추지 않겠다고 적는다.{" "}
            <strong>그것들의 진실을 아는 사람들에게 이야기할 것이기 때문</strong>이라는
            까닭도 함께 둔다.
          </p>

          <p className="leading-7">
            서문을 닫는 12절에도 같은 장치가 다시 나온다. 일곱 권에 모든 것을 담았고 이
            전쟁을 겪어 아는 사람들에게 불평하거나 고발할 거리를 남기지 않았다고 밝힌다.
            거짓을 적으면 걸릴 상대를 독자로 두었으니, 그런 상대가 있다는 사실 자체가
            글에 제약이 된다.
          </p>
        </div>

        <AlgorithmBlock
          title="당사자가 쓴 기록에 저자가 걸어 둔 네 장치"
          input={[
            "저자가 사건의 당사자이고 한쪽 편에서 싸웠다",
            "목격은 신뢰를 주지 않는다",
          ]}
          steps={[
            {
              code: "자기 이름·혈통·신분·전쟁에서의 자리를 글머리에 적는다",
              note: "아첨과 증오를 실패 원인으로 적은 바로 뒤에 두어, 자기에게도 그 동기가 걸릴 수 있음을 독자가 알게 한다.",
            },
            {
              code: "사실과 애도가 섞여 있다고 공개하고 나눠 읽기를 요청한다",
              note: "나누는 일이 독자에게 넘어가 경계는 흐려지지만, 섞였다는 사실이 공개되어 사실 서술이 애도와 함께 깎이지 않는다.",
            },
            {
              code: "자기 편에 불리하지 않은 방향의 주장에 외부 증인을 댄다",
              note: "같은 편의 증언은 쏠림을 의심받기에 적장의 증언을 댄다. 그 증인의 이해가 저자와 같은 쪽인지는 독자가 따로 본다.",
            },
            {
              code: "그 일을 겪어 아는 사람들을 독자로 둔다",
              note: "거짓을 적으면 걸릴 상대가 있다는 제약을 글 바깥에 둔다. 저자가 자기 재난을 감추지 않겠다고 한 근거이기도 하다.",
            },
          ]}
          output="치우침이 공개된 당사자 기록 — 믿을 범위가 주장의 방향에 따라 달라짐"
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            네 장치를 모아 놓고 보면 서문이 하는 일이 드러난다. 당사자의 기록을 덮어놓고
            믿게 만드는 것이 아니라, 어느 부분을 어느 정도 믿을지 독자가 정할 수 있게
            재료를 내놓는 것이다. 목격도 그 재료 가운데 하나일 뿐 혼자서는 아무것도
            보증하지 않는다.
          </p>

          <p className="leading-7">
            <em>처음의 물음에는 이렇게 답할 수 있다. 당사자의 기록은 치우침이 없어서가
            아니라 치우침이 적혀 있어서 쓸 수 있다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">다음은 사료에 적힌 숫자</h2>
        <div className="not-prose mb-8">
          <ShortExplainer spec={WRITER_HANDOFF_SHORT} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            세 저자는 저마다 자기 방법을 적어 두었고, 우리는 그 진술을 읽어 글의 신뢰
            범위를 잡는 법을 세웠다. 그런데 사료에는 서술만 있는 것이 아니라 군대가 몇
            명이었고 은 몇 세켈을 물렸다는 식의 숫자도 적혀 있다.
          </p>

          <p className="leading-7">
            숫자는 서술과 달리 꼬리표 없이 전해지는 일이 많아서 읽는 쪽이 센 결과로
            받아들이기 쉽다. 다음 분류에서는 그 숫자가 어떻게 만들어졌는지를 묻는다. 첫
            글에서 볼 170만이라는 수는 어떤 절차로 나왔는지까지 사료에 적혀 있는 드문
            경우다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 자리에 있던 사람들의 실패는 자리에 없던 사람들의 실패와 어떻게 다를까?{" "}
            <strong>(답: 1번 절)</strong>
          </p>

          <p className="leading-7">
            2. 저자가 자기 이름과 전쟁에서 선 자리를 글머리에 적으면 독자의 읽기는 어떻게
            바뀔까? <strong>(답: 2번 절)</strong>
          </p>

          <p className="leading-7">
            3. 티투스를 증인으로 세운 대목에서 쓸 수 있는 결론을 두 겹으로 적어 보자.{" "}
            <strong>(답: 4번 절)</strong>
          </p>
        </div>

        <ContentBoundary article="the-writer-was-there" />
      </section>
    </div>
  );
}
