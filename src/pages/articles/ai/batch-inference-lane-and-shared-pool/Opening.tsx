import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BATCH_CONTRACT_SHORT } from "./viz/contract.shorts";
import { BATCH_LANE_SHORT } from "./viz/lane.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(밤에 노는 GPU) → contract(공개 배치 API의 약속). 숫자는 ../batch-inference-lane-and-shared-pool.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 지금 당장 답이 필요 없는 요청은 왜 더 쌀 수 있을까</h2>
        <ShortExplainer spec={BATCH_LANE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 16장을 가진 팀이 있다고 해 보자(설명용 가정이다). 대화형 서비스는 낮 10시간 동안 12장을 쓰고 나머지 14시간은 4장이면 된다. 하루를 합치면 16장 × 24시간 = 384 GPU-시간 중 176 GPU-시간만 쓰이니 사용률은 45.8%다.
          </p>
          <p className="leading-7">
            한편 문서 수만 건을 요약하거나 모델을 평가하는 일감은 오늘 밤 안에만 끝나면 충분하다. 화면 앞에서 기다리는 사용자가 없으니 첫 token이 0.5초 안에 나올 필요가 없고, 언제 시작하든 마감만 지키면 된다.
          </p>
          <p className="leading-7">
            이런 요청을 대화형과 다른 길로 받는 통로가 차선(lane)이다. 공개된 배치 API가 어떤 약속을 하는지 먼저 살펴보고, 그 약속을 내 GPU 풀 안에서 지키려면 무엇이 필요한지 계산으로 따라간다. <Link to="/cs/ai/inference-cost-and-capacity-planning#capacity">비용과 용량 계산</Link>의 첨두와 여유 용량을 알고 오면 수월하다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이렇게 맡긴 요청은 응답 대신 파일 하나와 마감 시각을 받고, 대화형이 돌아오면 먼저 물러나며, 마감을 넘기면 만료된다. 값이 쌀 수 있는 대신 요청하는 쪽이 감수하는 조건이 이 셋이다.
          </p>
          <p className="leading-7">
            한 엔진 안에서 요청을 묶는 연속 배칭(continuous batching)은 이 글의 주제가 아니다. 그것은 GPU 한 장 안에서 매 반복마다 일어나는 일이고, 여기서 배치는 요청 묶음을 나중에 처리하는 운영 방식을 가리킨다.
          </p>
        </div>
        <ContentBoundary article="batch-inference-lane-and-shared-pool" />
      </section>

      <section id="contract" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 공개 배치 API는 즉시 응답을 포기하는 대신 반값을 받는다</h2>
        <ShortExplainer spec={BATCH_CONTRACT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic의 Message Batches API와 OpenAI의 Batch API는 모양이 같다(둘 다 2026-12-24에 문서를 열어 확인했다). 요청을 한꺼번에 제출하고, 나중에 상태를 확인하고, 끝나면 결과를 받아 가는 흐름이며, 가격은 두 곳 모두 표준 호출의 50%다.
          </p>
          <p className="leading-7">
            값을 깎아 주는 대신 시간을 내놓아야 한다. 두 곳 모두 24시간 안에 끝낸다는 창을 두며, OpenAI는 이 창을 24h 하나로만 받는다. Anthropic 문서에는 대부분의 묶음이 1시간 안에 끝난다는 설명이 있지만, 약속은 24시간이고 수요에 따라 더 느려질 수 있다는 단서도 붙어 있다.
          </p>
          <p className="leading-7">
            결과는 제출한 순서대로 오지 않을 수 있다. OpenAI 문서에 따르면 출력 줄 순서가 입력과 다를 수 있어서, 요청마다 붙인 custom_id로 짝을 맞춰야 한다. 한 건이 실패해도 묶음 전체가 실패하지는 않고 건별로 성공과 오류가 갈린다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">항목</th>
                <th className="py-2 pr-3">Anthropic 문서</th>
                <th className="py-2">OpenAI 문서</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">가격</td>
                <td className="py-2 pr-3">표준의 50%</td>
                <td className="py-2">표준보다 50% 저렴</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">완료 창</td>
                <td className="py-2 pr-3">24시간(대부분 1시간 안)</td>
                <td className="py-2">24h만 선택 가능</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">한 묶음 크기</td>
                <td className="py-2 pr-3">100,000건 또는 256MB</td>
                <td className="py-2">50,000건, 입력 파일 200MB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">창을 넘기면</td>
                <td className="py-2 pr-3">남은 요청은 expired, 청구 없음</td>
                <td className="py-2">끝난 응답은 유지되고 그만큼 청구, 나머지는 오류 파일</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">한도</td>
                <td className="py-2 pr-3">묶음 제출과 대기 요청 수에 별도 한도</td>
                <td className="py-2">표준 한도와 별도 풀</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            두 문서 어디에도 왜 반값인지는 적혀 있지 않다. 이 글의 설명은 다음 절의 계산에서 나온 해석일 뿐이고, 공급자가 실제로 어떻게 처리하는지는 문서에 없어서 확인하지 못했다.
          </p>
          <p className="leading-7">
            그래도 사용자 쪽에서 얻을 교훈은 분명하다. 마감이 느슨한 일감을 공급자에게 맡기면 값이 반으로 줄고, 내 풀에서도 같은 약속을 만들면 빈 시간에 GPU를 채울 수 있다. 그 빈 시간이 얼마나 되는지 세는 일이 다음 절이다.
          </p>
        </div>
      </section>
    </>
  );
}
