import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CACHE_SHORT } from "./viz/cache.shorts";
import { CACHE_MATCH_SHORT, CACHE_LEDGER_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ../agent-prompt-cache-and-cost.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 40턴짜리 작업의 청구서를 뜯어 보니 입력이 출력의 약 106배였다</h2>
        <ShortExplainer spec={CACHE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            실패한 테스트를 고치는 앞 장의 사례에서 첫 턴이 끝난 뒤의 요청 40번을 센다. 앞 장의 두 번째 요청이 여기서는 첫 번째다(가정). 청구서를 열면 모델이 쓴 글보다 모델에게 다시 읽힌 글이 압도적으로 많다.
          </p>
          <p className="leading-7">
            이유는 <Link to="/cs/ai/agent-loop-foundations#request-trace">1장</Link>에서 본 구조에 있다. 모델은 호출 사이에 기억이 없어서 내 코드가 지시와 도구 정의와 지금까지의 기록을 매 턴 통째로 다시 보내야 한다.
          </p>
          <p className="leading-7">
            같은 앞부분이 40번 입력으로 계산되는 셈이다. 제공사가 이 되풀이를 줄이려고 내놓은 것이 프롬프트 캐시인데, 값이 어디서 줄고 무엇에 깨지는지 40턴의 숫자로 따라가 보자.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            먼저 이름을 가려 두자. 여기서 말하는 것은 API를 쓰는 쪽이 요청에 표시하고 청구서에서 확인하는 프롬프트 캐시다. 서버 안에서 KV를 재사용하는 방법은 <Link to="/cs/ai/prefix-caching-radix-attention">프리픽스 캐싱</Link>이 다룬다.
          </p>
          <p className="leading-7">
            서버 쪽 재사용 덕분에 값싼 읽기가 가능하고, 여기서는 그 위에서 내 요청을 어떻게 놓아야 재사용에 맞는지를 본다. 창에 무엇을 넣을지는 <Link to="/cs/ai/context-engineering">5장</Link>이 먼저 정한다.
          </p>
        </div>
        <ContentBoundary article="agent-prompt-cache-and-cost" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 캐시는 앞부분이 한 글자도 다르지 않을 때만 재사용된다</h2>
        <ShortExplainer spec={CACHE_MATCH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic 문서에 따르면 캐시는 요청의 앞부분 전체를 덮는다. 순서는 도구 정의, 시스템 지시, 메시지이고 표시한 블록까지가 한 덩어리다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            재사용 조건은 엄격하다. 문서는 표시한 블록까지의 글과 이미지가 100퍼센트 같아야 적중한다고 쓰고 있어서, 한 글자만 달라져도 그 지점부터 뒤는 새로 계산된다.
          </p>
          <p className="leading-7">
            앞쪽이 바뀌면 뒤가 모두 무효가 되는 이유는 순서에 있다. 도구가 맨 앞이라 도구가 바뀌면 지시와 메시지까지, 지시가 바뀌면 메시지까지 잃고, 메시지 중간이 바뀌면 그 뒤만 잃는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">확인한 규칙</th>
                <th className="py-2 pr-3">값</th>
                <th className="py-2">쓰임</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">쓰기 배수</td>
                <td className="py-2 pr-3">5분 수명 1.25배, 1시간 수명 2배</td>
                <td className="py-2">처음 저장할 때 더 낸다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">읽기 배수</td>
                <td className="py-2 pr-3">0.1배(일부 모델은 0.05배, 0.025배)</td>
                <td className="py-2">적중하면 이 값만 낸다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">수명</td>
                <td className="py-2 pr-3">기본 5분, 쓰거나 읽을 때마다 갱신</td>
                <td className="py-2">턴 사이 간격이 변수</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">표시(브레이크포인트)</td>
                <td className="py-2 pr-3">요청당 최대 4개</td>
                <td className="py-2">어디까지 저장할지 지정</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">최소 길이</td>
                <td className="py-2 pr-3">모델별 512~4,096 token</td>
                <td className="py-2">미만이면 오류 없이 캐시하지 않음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            적중했는지는 응답의 사용량 필드에서 알 수 있다. cache_creation_input_tokens는 이번에 쓴 양, cache_read_input_tokens는 읽은 양, input_tokens는 마지막 표시 뒤에 남은 양이고, 셋을 더하면 전체 입력이다.
          </p>
          <p className="leading-7">
            이 규칙을 40턴 사례에 대입해 합계가 얼마나 달라지는지 다음 절에서 계산해 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 입력 1,268,160토큰에 캐시를 쓰면 기본 단가로 약 196,913토큰을 보낸 만큼 든다</h2>
        <ShortExplainer spec={CACHE_LEDGER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            사례의 숫자는 모두 설명용 가정이다. 고정 앞부분(지시와 도구 정의 넷)은 954 token이고, 턴마다 기록에 1,500 token이 쌓이는데 이는 모델 출력 300에 도구 결과 1,200을 더한 값이다.
          </p>
          <p className="leading-7">
            단순하게 n번째 요청의 입력을 954 + 1,500 × n으로 두면, 첫 요청은 2,454이고 마지막 40번째는 954 + 40 × 1,500 = 60,954 token이다.
          </p>
          <p className="leading-7">
            <Link to="/cs/ai/context-engineering">5장</Link>은 첫 요청의 입력을 954로 세어 954 + (k − 1) × 1,500으로 쓰므로, 그 글의 41번째 요청이 이 글의 40번째와 같은 60,954 token이다. 번호를 세는 출발점만 다를 뿐 같은 사례다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 캐시 없이 40턴"
          question="매 턴 전부 다시 보내면 40번의 입력 합계와 출력 합계는 얼마인가?"
          scope="입력 token 수만 센다. 가격 단가는 쓰지 않고 기본 입력값 1배를 token 한 개로 환산한다. 출력은 모델 출력 300만 센다."
          steps={[
            {
              label: "n번째 요청의 입력",
              expression: "954 + 1,500 × n",
              result: "n=40이면 60,954",
              reason: "고정 앞부분 954는 매번 같고, 쌓인 기록은 턴마다 1,500씩 늘어난다.",
            },
            {
              label: "고정 앞부분의 40번 합",
              expression: "40 × 954",
              result: "38,160",
              reason: "같은 앞부분이 요청마다 입력으로 다시 계산되는 양이다.",
            },
            {
              label: "쌓인 기록의 40번 합",
              expression: "1,500 × (1 + 2 + … + 40) = 1,500 × 820",
              result: "1,230,000",
              reason: "1부터 40까지의 합은 40 × 41 ÷ 2 = 820이고, 기록은 이후 요청마다 다시 실린다.",
            },
            {
              label: "입력 합계",
              expression: "38,160 + 1,230,000",
              result: "1,268,160",
              reason: "두 합을 더한 값이 캐시 없이 40번 보낸 입력 전체다.",
            },
            {
              label: "출력 합계와 비율",
              expression: "40 × 300 = 12,000, 1,268,160 ÷ 12,000",
              result: "약 106배",
              reason: "모델이 쓴 글보다 다시 읽힌 글이 두 자릿수 배를 넘는 이유다.",
            },
          ]}
          conclusion="캐시 없이 40턴을 돌리면 입력만 1,268,160 token이고, 이는 출력 12,000의 약 106배다."
          caveats={["도구 결과 1,200과 모델 출력 300은 같은 값을 40번 쓴 가정이다.", "첫 요청의 사용자 지시는 첫 1,500 덩어리에 포함했다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이제 5분 수명 캐시를 켜 보자. 각 요청의 앞부분(이전 요청까지의 기록)은 읽기 0.1배, 이번에 새로 붙은 1,500은 쓰기 1.25배로 계산하고, 첫 요청은 전부 쓰기다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 캐시를 켠 40턴"
          question="같은 40턴을 5분 수명 캐시로 돌리면 기본 입력값 환산으로 얼마인가?"
          scope="읽기 0.1배와 쓰기 1.25배는 문서에서 확인한 5분 수명 값이다. 모든 턴 간격이 5분 안이고 첫 요청부터 캐시된다고 가정한다."
          steps={[
            {
              label: "첫 요청은 전부 쓰기",
              expression: "2,454 × 1.25",
              result: "3,067.5",
              reason: "저장된 것이 없어 앞부분과 첫 기록을 모두 쓰기 값으로 낸다.",
            },
            {
              label: "2~40번째의 읽는 양",
              expression: "39 × 954 + 1,500 × (1 + … + 39) = 37,206 + 1,170,000",
              result: "1,207,206 token",
              reason: "각 요청이 직전 요청까지의 입력을 그대로 다시 읽는다. 1부터 39까지의 합은 780이다.",
            },
            {
              label: "읽기 값",
              expression: "1,207,206 × 0.1",
              result: "120,720.6",
              reason: "적중한 부분은 읽기 배수만 낸다.",
            },
            {
              label: "새로 쓰는 양",
              expression: "39 × 1,500 × 1.25",
              result: "73,125",
              reason: "턴마다 새로 붙은 1,500 token은 다음 턴을 위해 쓰기 값으로 저장한다.",
            },
            {
              label: "합계와 비교",
              expression: "3,067.5 + 120,720.6 + 73,125 = 196,913.1, 196,913.1 ÷ 1,268,160",
              result: "약 15.5%",
              reason: "쓴 양 60,954와 읽은 양 1,207,206을 더하면 캐시 없는 합 1,268,160과 같으니 빠진 token은 없다.",
            },
          ]}
          conclusion="적중이 이어지면 입력 환산 합계는 1,268,160에서 196,913.1로, 약 84.5% 줄어든다."
          caveats={[
            "모델별 최소 길이(512~4,096)보다 처음 요청이 짧으면 앞쪽 몇 턴은 캐시되지 않는다.",
            "일부 모델의 읽기 0.05배·0.025배는 쓰지 않았고, 이 값이면 더 줄어든다.",
            "지연 시간은 이 장부에 없다. 문서에서 수치를 확인하지 못했다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 15.5%는 모든 요청이 적중할 때의 값이다. 몇 번 읽혀야 쓰기 값을 되찾는지는 다음 절에서, 적중이 끊기는 조건은 그 뒤 두 절에서 본다.
          </p>
        </div>
      </section>
    </>
  );
}
