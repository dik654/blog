import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import BuiltTotalViz from "./what-the-total-cannot-tell/viz/BuiltTotalViz";
import LastDigitsViz from "./what-the-total-cannot-tell/viz/LastDigitsViz";
import { TOTAL_CHECK, TOTAL_HANDOFF, TOTAL_OVERVIEW, TOTAL_TAGS } from "./what-the-total-cannot-tell/viz/section-flows.shorts";

/**
 * 총계는 센 수가 아니라 계산한 수다
 *
 * 역사 5편. 앞 글이 하나의 수가 어떤 절차로 나왔는지를 보았다면, 이 글은
 * 여러 수를 합쳐 만든 총계를 본다. 1차 자료는 헤로도토스 『역사』 7권
 * 184~187절이고 Macaulay 영역본(Project Gutenberg eBook 2456) 전사본으로
 * 읽었다. 환산 수치는 영역자 주석을 따랐고, 48로 나눈 검산은 이 글이 했다.
 */
export default function WhatTheTotalCannotTellArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          528만 3220, 수와 계산이 함께 남았다
        </h2>
        <ShortExplainer spec={TOTAL_OVERVIEW} />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            같은 책을 조금 더 읽으면 더 큰 수가 나온다. 크세르크세스가
            테르모필라이까지 이끌고 간 사람이 모두 528만 3220이었다고 적혀
            있는데, 끝자리가 0이 아니어서 앞 글에서 본 170만보다 정밀해
            보인다.
          </p>

          <p className="leading-7">
            그런데 저자는 이 수를 그냥 적지 않고 <strong>그 앞 몇 절에 걸쳐
            계산을 전부 적어 둔다.</strong> 배가 몇 척이었고 한 척에 몇 명씩으로
            쳤으며 무엇을 얼마로 어림했는지가 차례로 나오니, 읽는 쪽은 결과만
            받는 데서 그치지 않고 어느 자리가 어디서 왔는지를 따라갈 수 있다.
          </p>

          <p className="leading-7">
            <strong>
              계산이 적힌 총계에서 쓸 수 있는 것은 무엇이고, 끝자리의 정밀함은
              무엇을 뜻할까?
            </strong>{" "}
            <Link to="/history/record-numbers/how-the-army-was-counted">
              앞 글
            </Link>
            이 한 수의 해상도를 물었다면, 이번에는 여러 수를 합칠 때 해상도가
            어떻게 되는지를 묻는다.
          </p>

          <p className="leading-7">
            살펴볼 곳은 총계의 재료, 재료마다 붙은 꼬리표, 끝자리의 출처, 그리고
            저자가 셀 수 없다고 적은 자리와 직접 해 둔 검산이다.
          </p>

          <p className="leading-7">
            <em>여기까지만 읽어도 하나는 분명하다. 자릿수가 많다고 정밀한 수가
            되지는 않는다.</em>
          </p>
        </div>
      </section>

      <section id="ingredients" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 1. 비율과 어림 여섯 개를 쌓은 총계
        </h2>
        <BuiltTotalViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            아시아에서 온 배는 1,207척이었고, 저자는 한 척에 200명씩으로 치면
            24만 1400명이 된다고 셈해 둔다. 배마다 자기 민족의 전사 말고도
            페르시아·메디아·사카이 사람 30명이 더 탔다고 해서 3만 6210을 더하고,
            오십노선 3,000척에는 여든 남짓씩 탔다고 보아 24만을 더하면 아시아
            해군이 51만 7610이다.
          </p>

          <p className="leading-7">
            육군 쪽에는 앞 글의 보병 170만과 기병 8만이 들어간다. 여기에 아라비아
            낙타몰이와 리비아 전차몰이를 2만으로 잡아 더하면 아시아에서 온 전체가
            231만 7610이 되고, 유럽 쪽에서는 배 120척에서 나온 2만 4000에
            트라키아를 비롯한 여러 민족의 육군 30만을 더해 전투원 합계가 264만
            1610이 된다.
          </p>

          <p className="leading-7">
            가장 큰 걸음은 마지막에 있다. 저자는 종자와 곡식을 실은 배의 사람들이
            전투원보다 적지 않고 오히려 많을 것이라고 적더니, 더도 덜도 아니고
            같다고 가정하겠다며 두 배로 만든다. 528만 3220은 그렇게 나온 수여서,
            <strong> 총계의 절반은 가정 하나가 만든 것</strong>이다.
          </p>
        </div>

        <CitationBlock
          source="헤로도토스, 『역사』 7권 184~186절 · G. C. Macaulay 영역"
          citeKey={1}
          href="https://www.gutenberg.org/ebooks/2456"
        >
          원문에서 두 대목만 옮긴다 — “if one reckons at the rate of two
          hundred men to each ship”, 그리고 “I assume them to be equal in number
          with these, and neither at all more nor less; and so, being supposed
          equal in number with the fighting body, they make up the same number of
          myriads as they.” 유럽 쪽을 시작하면서는 “of this we must give a
          probable estimate”라고 적는다. 본문의 아라비아 숫자는 영역자가 주석에
          풀어 둔 값(241,400 · 36,210 · 240,000 · 517,610 · 300,000 ·
          2,641,610 · 5,283,220)을 따랐다. Project Gutenberg의 Macaulay 영역본
          전사본(eBook 2456)으로 읽었고, facsimile이 아니므로 쪽수 대신 권·절
          번호까지만 적는다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>재료는 다 나왔다. 남은 일은 재료마다 성격이 다르다는 표시가 어디에
            붙어 있는지 찾는 것이다.</em>
          </p>
        </div>
      </section>

      <section id="tags" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 2. 재료마다 붙은 수의 종류
        </h2>
        <ShortExplainer spec={TOTAL_TAGS} />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            이 계산이 쓸 만한 까닭은 결과가 정확해서가 아니라 각 재료에 꼬리표가
            붙어 있어서다. 배의 수 1,207척은 그냥 적히지만 한 척에 200명은 그렇게
            치면 그렇게 된다는 꼴로 적히고, 오십노선의 인원은 여든 남짓이라고
            하며, 유럽 쪽은 어림을 내놓아야 한다고 먼저 밝힌다.
          </p>

          <p className="leading-7">
            앞 분류에서 본 꼬리표가 여기서는 숫자에 붙는다. 서술에서 누구의
            말인지를 밝히던 장치가 숫자에서는 <strong>이 수가 어떤 종류의
            수인지를 밝히는 장치</strong>가 되는데, 결과를 받는 쪽이 그 결과의
            근거를 다르게 잡게 해 준다는 점에서 둘이 하는 일은 같다.
          </p>
        </div>

        <TermBreakdown
          title="총계에 들어간 세 종류의 수"
          description="같은 자리에 더해지지만 믿을 근거는 서로 다르다."
          items={[
            {
              term: "그대로 적힌 수",
              description:
                "배 1,207척처럼 세어졌다고 전제되는 수다. 7권 89절은 민족별 척수를 늘어놓고 그 합이 1,207이라고 적지만 어떻게 세었는지는 적혀 있지 않다.",
              example:
                "앞 글의 보병 170만도 여기 들어오지만, 그 수만은 절차가 적혀 있어 해상도를 계산할 수 있다.",
              boundary:
                "배 1,207척이나 기병 8만처럼 어떻게 셌는지 적혀 있지 않은 수도 있으니, 그 사실을 결론에 함께 적어야 한다.",
            },
            {
              term: "비율을 곱해 만든 수",
              description:
                "배 한 척당 200명, 배마다 전사 30명처럼 단위를 정해 곱한 수다.",
              example:
                "1,207 × 200 = 241,400, 1,207 × 30 = 36,210이며, 비율이 틀리면 오차가 척수만큼 곱해진다.",
              boundary:
                "앞 글의 단위 오차가 여기서도 그대로 작동한다. 다만 여기서는 비율을 저자가 정했다는 것이 본문에 적혀 있다.",
            },
            {
              term: "어림하거나 가정한 수",
              description:
                "오십노선의 여든 남짓, 몰이꾼 2만, 유럽 육군 30만, 그리고 종자를 전투원과 같다고 둔 가정이 여기 든다.",
              example:
                "마지막 가정 하나가 총계의 절반을 만드는데, 저자는 그것이 가정이라고 같은 문장에서 밝힌다.",
              boundary:
                "가정된 수는 관찰이 아니므로 다른 기록과 맞춰 보는 근거가 되지 못한다.",
            },
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>종류는 갈렸다. 이제 이들을 합친 뒤 끝자리에 무엇이 남는지를
            볼 차례다.</em>
          </p>
        </div>
      </section>

      <section id="last-digits" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 3. 끝자리 3220은 어디서 왔을까
        </h2>
        <LastDigitsViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            재료를 늘어놓고 천 단위 아래를 보면 값이 남는 것은 둘뿐이다. 1,207척에
            200명씩 잡은 24만 1400의 끝 400과 같은 배에 30명씩 더한 3만 6210의 끝
            210인데, 둘을 더한 610이 전투원 합계 264만 1610의 끝에 남는다. 다른
            재료들은 모두 천의 배수다.
          </p>

          <p className="leading-7">
            끝 네 자리를 따지면 유럽 배의 2만 4000도 들어간다. 24만 1400의 끝
            1400, 3만 6210의 끝 6210, 2만 4000의 끝 4000을 더하면 1만 1610이고,
            여기에 나머지 재료의 끝 네 자리 0을 더해 두 배로 만든 뒤 끝 네 자리만
            남기면 3220이다. <strong>이 자리는 각 재료의 합과 자리올림에서 나온
            표기이지 사람을 한 명씩 센 정밀도가 아니다.</strong>
          </p>

          <p className="leading-7">
            합산에는 늘 이런 성질이 있다. 여러 수를 더하면 결과의 해상도는 가장
            거친 재료에 맞춰져야 하지만 표기는 그렇게 되지 않아서, 가장 거친
            재료가 30만 단위로 어림한 값이어도 합계는 끝자리까지 숫자를 갖는다.
            읽는 쪽이 그 끝자리를 정밀함으로 착각하면 저자가 이미 밝혀 둔 가정들이
            결과에서 지워진다.
          </p>

          <ProgressiveDetail
            title="그러면 끝자리를 버리고 반올림해 인용하면 될까?"
            preview="그 편이 낫지만 그것만으로는 부족하다. 버려야 할 것은 자릿수가 아니라 잘못된 종류의 쓰임이다."
          >
            <p className="leading-7">
              530만으로 반올림해 적으면 끝자리의 착각은 사라진다. 그래도
              반올림한 수는 여전히 가정 하나가 절반을 만든 수여서, 그 가정을 떼면
              264만으로 줄어든다. 자릿수를 줄인다고 이 사실이 전해지지는 않는다.
            </p>
            <p className="leading-7">
              쓸 수 있는 방식은 둘이다. 전투원 합계와 총계를 따로 적고 둘의 차이가
              종자를 전투원과 같다고 둔 가정에서 온다고 밝히거나, 총계를 인용하지
              않고 자릿수만 말하면 된다. 어느 쪽이든 저자가 적어 둔 것을 그대로
              옮기는 일이며 새로 판정하는 일은 아니다.
            </p>
          </ProgressiveDetail>

          <p className="leading-7">
            <em>끝자리의 출처는 밝혀졌다. 저자는 이 총계를 가지고 무엇을 더
            했을까?</em>
          </p>
        </div>
      </section>

      <section id="the-check" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 4. 셀 수 없다고 적은 자리, 맞지 않는 검산
        </h2>
        <ShortExplainer spec={TOTAL_CHECK} />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            총계를 적은 바로 다음 절에서 저자는 경계를 긋는다. 군대에 빵을 구워 준
            여자들, 첩, 환관은 아무도 그 수를 정확히 말할 수 없다고 짚고, 짐 나르는
            짐승과 인도 개들도 너무 많아 누구도 수를 댈 수 없다고 덧붙인다.
            <strong> 총계에 들어가지 않은 것이 무엇인지까지 적힌 셈</strong>이어서,
            앞 글에서 민족별 수를 적지 못한다고 밝힌 대목과 같은 꼴이다.
          </p>

          <p className="leading-7">
            이어서 저자는 그 총계로 계산을 하나 해 본다. 사람마다 하루에 밀 한
            코이닉스씩만 받고 그 밖에 아무것도 받지 않아도 하루에 11만 340
            메딤노이가 든다고 적으면서, 여자와 환관과 짐승과 개는 여기 넣지
            않았다는 말도 붙인다. 수를 그냥 두지 않고 그것으로 다른 양까지 끌어낸
            것이다.
          </p>

          <p className="leading-7">
            이 검산은 다시 검산할 수 있다. 영역자의 주석에 따르면 1 메딤노스는 48
            코이닉스이므로 5,283,220을 48로 나누면 11만 67 메딤노이와 4 코이닉스가
            나온다. 책에 적힌 11만 340과는 맞지 않으며, 영역자도 같은 주석에서 이
            계산이 틀렸다고 써 두었다.
          </p>

          <p className="leading-7">
            틀린 계산이 남아 있다는 사실이 이 대목의 값이다. 저자가 결과만
            적었다면 11만 340은 확인할 길 없는 또 하나의 숫자로 남았을 텐데, 사람
            수와 하루 배급량이라는 규칙을 함께 적어 둔 덕분에 2,400년 뒤의 독자가
            나눗셈 한 번으로 어긋남을 찾아낸다. <strong>계산을 적어 두는 일은 틀릴
            위험을 늘리는 대신 틀림을 찾을 수 있게 만든다.</strong>
          </p>

          <p className="leading-7">
            <em>이 글의 답은 여기까지다. 총계에서 남는 것은 자릿수와 그 자릿수가
            올라앉은 가정들이고, 끝자리와 저자의 검산 결과는 남지 않는다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          다음은 세려고 적은 것이 아닌 숫자
        </h2>
        <ShortExplainer spec={TOTAL_HANDOFF} />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            지금까지 두 글에서 본 숫자는 무엇이 얼마나 있는지를 재려고 적힌
            것이었다. 그런데 사료에 적힌 숫자가 모두 재기 위한 것은 아니어서,
            어떤 숫자는 무엇을 해야 하는지를 정하려고 적힌다. 사람을 쳐서 다치게
            하면 은 얼마를 물라는 식이다.
          </p>

          <p className="leading-7">
            그런 숫자는 센 결과가 아니니 해상도를 물을 수도, 검산할 수도 없다.
            그렇다면 거기서 읽을 수 있는 것은 무엇이며, 측정된 숫자와 섞어 쓰면
            무엇이 잘못될까? 다음 글의 질문이다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 총계 528만 3220의 절반은 어디서 왔을까?{" "}
            <strong>(답: 부품 1절)</strong>
          </p>

          <p className="leading-7">
            2. 끝 네 자리 3220을 만든 재료는 무엇이고, 어떻게 그 자리까지
            왔을까? <strong>(답: 부품 3절)</strong>
          </p>

          <p className="leading-7">
            3. 저자의 하루치 식량 계산이 틀렸다는 것은 어떻게 알 수 있을까?{" "}
            <strong>(답: 부품 4절)</strong>
          </p>
        </div>

        <ContentBoundary article="what-the-total-cannot-tell" />
      </section>
    </div>
  );
}
