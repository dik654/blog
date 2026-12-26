import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CACHE_LAYOUT_SHORT } from "./viz/layout.shorts";
import { CACHE_BREAK_SHORT, CACHE_PROVIDER_SHORT } from "./viz/sections.shorts";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(what-breaks) → 7(layout) → 8(provider-differences). 압축 계산의 요약 5,000 token은 가정이다. */
export default function Breaking() {
  return (
    <>
      <section id="what-breaks" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 캐시를 깨는 변경은 바꾼 자리에 따라 잃는 범위가 다르다</h2>
        <ShortExplainer spec={CACHE_BREAK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞부분 일치 규칙에서 곧바로 나오는 결론은 바뀐 자리 뒤쪽이 모두 새로 계산된다는 것이다. Anthropic 문서의 무효화 표를 40턴 사례에 옮기면 아래와 같다(2026-12-24 확인).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">바꾼 것</th>
                <th className="py-2 pr-3">잃는 범위</th>
                <th className="py-2">사례에서 생기는 일</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">도구 정의(이름·설명·매개변수)</td>
                <td className="py-2 pr-3">도구·지시·메시지 전부</td>
                <td className="py-2">도구 하나를 빼면 그 요청 하나가 8.2배</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시스템 지시(웹 검색·인용 켜고 끄기 포함)</td>
                <td className="py-2 pr-3">지시·메시지</td>
                <td className="py-2">지시에 현재 시각을 넣으면 매 턴 깨짐</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">tool_choice</td>
                <td className="py-2 pr-3">메시지</td>
                <td className="py-2">쌓인 기록 전부를 다시 씀</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">이미지 추가·제거</td>
                <td className="py-2 pr-3">메시지</td>
                <td className="py-2">기록 안의 스크린샷 하나가 전체에 영향</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">thinking·effort 설정</td>
                <td className="py-2 pr-3">메시지(모델에 따라 그 앞까지)</td>
                <td className="py-2">턴마다 effort를 바꾸면 매 턴 다시 씀</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">메시지 앞쪽 수정</td>
                <td className="py-2 pr-3">바뀐 자리 이후</td>
                <td className="py-2">오래된 결과를 지우면 그 뒤 전부</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            도구를 줄이고 싶을 때 안전한 길은 정의를 그대로 두는 것이다. OpenAI 문서는 도구를 끄려면 정의를 지우지 말고 tool_choice를 none으로 두라고 권한다. Anthropic에서는 tool_choice를 바꾸면 메시지 캐시가 깨지므로, 정의는 두고 호출이 오면 쓸 수 없다는 오류 결과를 돌려주는 쪽이 값이 덜 든다.
          </p>
          <p className="leading-7">
            같은 이름의 설정도 제공사마다 캐시에 미치는 범위가 다르다는 얘기다. 설정 하나를 바꾸기 전에 쓰는 제공사의 표를 열어 봐야 한다.
          </p>
          <p className="leading-7">
            도구 목록이 바깥 서버에서 온다면 순서도 캐시를 좌우하는 변수가 된다. MCP 2026-07-28 변경 목록은 서버가 tools/list를 결정적인 순서로 돌려주기를 권하고, 이유로 클라이언트 캐시와 프롬프트 캐시 적중률을 든다. 같은 도구를 매번 다른 순서로 내면 정의 글이 달라지므로 캐시가 깨진다.
          </p>
        </div>
        <h3 className="mt-8 mb-3 text-xl font-bold">압축과 편집은 한 번 깨뜨리고 이후 읽기를 줄인다</h3>
        <div className={PROSE}>
          <p className="leading-7">
            기록이 길어져 앞부분을 요약으로 바꾸면 요약 이후가 모두 새 글이 되어 캐시가 깨지지만, 대신 이후 요청이 읽는 양은 줄어든다. 이 거래가 남는지 계산해 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 31번째 요청에서 압축하면"
          question="30개 기록 덩어리(45,000 token)를 요약 5,000 token으로 바꾸면 값은 언제 본전이 되는가?"
          scope="31번째 요청과 그 이후만 본다. 요약 5,000 token은 가정이고, 고정 앞부분 954는 요약 앞에 그대로 있어 계속 읽힌다. 요약을 만드는 모델 호출 값은 뺀다."
          steps={[
            {
              label: "압축하지 않을 때의 31번째",
              expression: "(954 + 45,000) × 0.1 + 1,500 × 1.25 = 4,595.4 + 1,875",
              result: "6,470.4",
              reason: "앞부분 전체를 읽고 새 1,500만 쓴다.",
            },
            {
              label: "압축했을 때의 31번째",
              expression: "954 × 0.1 + (5,000 + 1,500) × 1.25 = 95.4 + 8,125",
              result: "8,220.4",
              reason: "고정 앞부분만 읽고 요약과 새 기록은 쓰기 값으로 낸다.",
            },
            {
              label: "그 요청의 추가분",
              expression: "8,220.4 − 6,470.4",
              result: "1,750",
              reason: "압축한 요청은 그만큼 한 번 더 낸다.",
            },
            {
              label: "이후 요청마다 아끼는 값",
              expression: "(45,000 − 5,000) × 0.1",
              result: "4,000",
              reason: "읽는 앞부분이 40,000 token 짧아져 읽기 값이 그만큼 준다.",
            },
          ]}
          conclusion="추가분 1,750은 다음 요청 하나(4,000 절감)로 갚으므로, 이 가정에서는 압축 뒤 한 턴이면 본전이다."
          caveats={["요약이 5,000보다 길면 절감이 줄고, 요약 때문에 일을 다시 해야 하면 이 계산 밖의 비용이 생긴다.", "Anthropic의 컨텍스트 편집·압축 문서의 캐시 조항은 열어 보지 못했다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            압축은 비용을 줄이려는 수단이 아니라 창을 지키려는 수단이다. 이 계산이 보여 주는 것은 그 선택이 캐시 때문에 손해가 되지는 않는다는 점뿐이고, 무엇을 남길지는 <Link to="/cs/ai/context-engineering">5장</Link>이 판단한다.
          </p>
        </div>
      </section>

      <section id="layout" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 그래서 창은 바뀌지 않는 것에서 바뀌는 것 순서로 놓는다</h2>
        <ShortExplainer spec={CACHE_LAYOUT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞쪽이 바뀌면 뒤가 모두 깨지므로 설계 원칙은 하나로 모인다. 거의 안 바뀌는 것은 앞에 두고 자주 바뀌는 것은 뒤에 둔다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">자리</th>
                <th className="py-2 pr-3">넣을 것</th>
                <th className="py-2">지킬 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">1. 도구 정의</td>
                <td className="py-2 pr-3">이 작업에서 쓸 도구 전체</td>
                <td className="py-2">순서를 고정하고 작업 중에 더하거나 빼지 않음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2. 시스템 지시</td>
                <td className="py-2 pr-3">규칙, 역할, 출력 형식</td>
                <td className="py-2">시각·사용자 이름·무작위 값을 넣지 않음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">3. 오래 가는 기록</td>
                <td className="py-2 pr-3">초기 사용자 요청, 이미 확정된 결과</td>
                <td className="py-2">이미 보낸 글을 고쳐 쓰지 않고 뒤에 덧붙임</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">표시 위치</td>
                <td className="py-2 pr-3">마지막 안정 블록의 끝</td>
                <td className="py-2">최대 4개, 20블록 안에 둠</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">4. 이번 턴 입력</td>
                <td className="py-2 pr-3">새 도구 결과, 현재 상태, 시각</td>
                <td className="py-2">가변 값은 항상 맨 뒤</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            시각이나 현재 작업 상태처럼 매 턴 달라지는 값을 지시에 넣으면 지시 이후가 매번 깨진다. 같은 정보를 맨 뒤 사용자 쪽 메시지에 두면 앞부분이 그대로 남아 적중한다.
          </p>
          <p className="leading-7">
            표시를 20블록 안에 두라는 것은 문서의 앞부분 확인 범위 때문이다. 표시마다 최대 20위치까지만 거슬러 올라가 이전 항목을 찾고 연속된 도구 호출 블록은 한 위치로 센다. 한 턴에 블록이 많이 쌓이는 작업은 중간에 표시를 하나 더 두면 된다.
          </p>
          <p className="leading-7">
            도구가 많아 정의가 창을 채우는 문제는 캐시가 아니라 도구를 줄이거나 필요할 때 불러오는 방법으로 푼다. 정의의 입력 비용은 <Link to="/cs/ai/tool-calling-lifecycle-and-costs#context-cost">2장</Link>에서 봤고, 그 방법은 뒤 장이 이어서 다룬다.
          </p>
        </div>
      </section>

      <section id="provider-differences" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. OpenAI는 기본으로 켜져 있고 수명과 배수의 값이 다르다</h2>
        <ShortExplainer spec={CACHE_PROVIDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            OpenAI 문서에 따르면 프롬프트 캐시는 지원 모델에서 기본으로 켜진다. 렌더링된 앞부분 전체가 일치해야 재사용되고 도구 이름·설명·스키마·순서가 바뀌면 영향을 받기 때문에, 정의와 순서를 고정하라고 권한다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            값은 모델 세대에 따라 갈린다. 최신 세대(문서의 GPT-5.6 이후)는 최소 길이가 1,024 token이고 수명을 ttl 옵션으로 정하는데, 기본은 최소 30분이며 Responses API에서는 12시간까지 고를 수 있다. 이전 세대는 메모리 보관이 보통 5~10분(최대 1시간), 확장 보관이 약 30분에서 최대 24시간이다.
          </p>
          <p className="leading-7">
            읽기는 나열된 모델 대부분에서 0.1배이고 일부 모델은 0.05배이며, 문서는 할인이 최대 95퍼센트라고 적고 있다. 적중 수는 usage의 cached_tokens에서 읽는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">항목</th>
                <th className="py-2 pr-3">Anthropic</th>
                <th className="py-2">OpenAI</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">켜는 방법</td>
                <td className="py-2 pr-3">요청에 표시(최대 4개) 또는 자동 표시</td>
                <td className="py-2 pr-3">기본 켜짐, 명시 모드는 선택</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">쓰기 가산</td>
                <td className="py-2 pr-3">1.25배·2배</td>
                <td className="py-2 pr-3">확인하지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">수명</td>
                <td className="py-2 pr-3">5분 또는 1시간, 사용할 때 갱신</td>
                <td className="py-2 pr-3">세대별로 5~10분에서 24시간</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">tool_choice 변경</td>
                <td className="py-2 pr-3">메시지 캐시를 깨뜨림</td>
                <td className="py-2 pr-3">영향 목록에 없음, 도구 끄기에 권장</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">적중 확인</td>
                <td className="py-2 pr-3">cache_read_input_tokens</td>
                <td className="py-2 pr-3">cached_tokens</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            제공사 내부 구현은 두 문서에 적혀 있지 않아 확인하지 못했다. 일치한 앞부분의 계산을 다시 하지 않는다는 같은 발상을 서버 안에서 구현하는 방법은 <Link to="/cs/ai/prefix-caching-radix-attention">프리픽스 캐싱</Link>이 설명한다.
          </p>
        </div>
      </section>
    </>
  );
}
