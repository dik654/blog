import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOOLS_AT_SCALE_SHORT } from "./viz/tools.shorts";
import { TOOL_DISCOVERY_SHORT } from "./viz/discovery.shorts";
import { SEARCH_CACHE_SHORT } from "./viz/cache.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(tool-discovery) → 0(search-and-cache). 숫자는 ../agent-code-mode.tsx 머리 주석의 공유 숫자표. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 저장소 도구 서버 다섯 개를 붙였더니 첫 요청의 입력이 954에서 9,954 token이 됐다</h2>
        <ShortExplainer spec={TOOLS_AT_SCALE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞 장들의 사례는 도구 네 개로 실패한 테스트 하나를 고치는 일이었다. 이번에는 이슈, 코드 검색, CI 기록, 배포, 모니터링 도구 서버 다섯 개를 붙여 도구가 60개 늘었다고 해 보자(설명용 가정 사례이다).
          </p>
          <p className="leading-7">
            창이 차는 길은 둘로 갈린다. 하나는 도구 정의로, 일을 시작하기도 전에 요청마다 따라붙는다. 다른 하나는 도구 결과로, 도구 하나가 1만 행을 돌려주면 그 결과가 모델을 거쳐 다음 도구로 넘어간다.
          </p>
          <p className="leading-7">
            원인이 다른 만큼 해법도 따로 쓴다. 정의는 필요한 것만 찾아 싣고, 결과는 모델이 프로그램을 써서 실행 환경 안에서 걸러 낸다. 위 그림에 두 길이 한 번에 그려져 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            숫자는 <Link to="/cs/ai/tool-calling-lifecycle-and-costs#context-cost">2장</Link>에서 정한 값을 그대로 잇는다. 도구 정의 하나를 150 token으로 보면 앞 장의 954는 150 × 4에 안내 354를 더한 값이고, 도구 64개면 150 × 64 + 354 = 9,954이다.
          </p>
          <p className="leading-7">
            150 token은 작은 정의를 가정한 값이다. Anthropic은 서버 다섯 개의 도구 58개가 대화 전에 약 55K token을 차지한 사례를 든다(2026-12-24 확인). 도구당 평균 약 950 token이니 실제 서버의 정의는 이 글의 가정보다 대개 크다.
          </p>
          <p className="leading-7">
            그래서 여기서 구하는 절감량은 보수적으로 잡은 값이고, 정의가 큰 서버에서는 같은 방법이 훨씬 더 크게 줄인다. 먼저 정의 쪽을 보자.
          </p>
        </div>
        <ContentBoundary article="agent-code-mode" />
      </section>

      <section id="tool-discovery" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 기존 도구 넷에 검색 도구를 더하고 필요한 정의만 찾아 싣는다</h2>
        <ShortExplainer spec={TOOL_DISCOVERY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic의 tool search를 쓰면 모델은 검색 도구로 필요한 정의를 찾아 창에 올릴 수 있다. 도구의 defer_loading을 true로 설정하면 처음에는 그 정의를 창에 싣지 않는다. 모델이 검색해서 찾으면 그때 창에 싣는다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            여기서 헷갈리기 쉬운 것은 defer_loading이 창에 무엇이 들어가는지만 정할 뿐 요청에 무엇을 보내는지는 바꾸지 않는다는 점이다. 문서에 따르면 검색과 펼치기를 서버가 하므로 모든 도구의 전체 정의를 요청마다 보내야 한다.
          </p>
          <p className="leading-7">
            검색은 regex 변형과 bm25 변형이 있는데, regex 변형은 모델이 정규식을 쓰고 bm25 변형은 자연어로 묻는다. 둘 다 도구 이름, 설명, 인자 이름, 인자 설명을 훑고, 결과는 기본 최대 5개의 tool_reference로 돌아와 서버가 정의로 펼친다.
          </p>
          <p className="leading-7">
            사례에 대입하면 처음부터 창에 두는 것은 기존 도구 4개와 검색 도구이고, 서버 다섯 개의 60개는 모두 deferred로 표시한다. 모델이 CI 기록 조회, 실행 로그 조회, 배포 목록 도구 3개를 찾으면 그 정의만 창에 들어온다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구분</th>
                <th className="py-2 pr-3">개수</th>
                <th className="py-2 pr-3">창에 드는 양</th>
                <th className="py-2">언제 싣나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">항상 두는 도구와 검색 도구</td>
                <td className="py-2 pr-3">4 + 1</td>
                <td className="py-2 pr-3">150 × 5 + 354 = 1,104</td>
                <td className="py-2">첫 요청부터</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">deferred 도구</td>
                <td className="py-2 pr-3">60</td>
                <td className="py-2 pr-3">0 (요청에는 실려 감)</td>
                <td className="py-2">찾을 때만</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">찾아서 싣는 도구</td>
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">150 × 3 = 450</td>
                <td className="py-2">검색한 응답 이후 기록에 남음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            검색 도구 정의의 크기는 문서에서 확인하지 못해 150 token으로 가정했다. 문서의 응답 예시에서는 검색 호출과 찾은 도구의 호출이 한 응답 안에 이어 나오므로, 검색이 모델 왕복을 한 번 더 쓰지는 않는 것으로 해석했다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 40번 요청의 도구 정의와 안내"
          question="도구가 64개일 때 40번의 요청에서 두 방식은 정의와 안내에 각각 몇 토큰을 쓸까?"
          scope="캐시를 쓰지 않고 정의와 안내가 차지하는 입력 token만 센다. 쌓이는 기록 1,500은 두 쪽이 같아서 뺀다. 모두 설명용 가정이다."
          steps={[
            {
              label: "앞 장의 고정 앞부분",
              expression: "150 × 4 + 354",
              result: "954",
              reason: "2장에서 정한 값으로, 도구 정의 150씩 네 개에 도구 사용 안내 354를 더했다.",
            },
            {
              label: "서버 다섯 개를 전부 싣는 경우",
              expression: "150 × 64 + 354 = 9,954, × 40",
              result: "398,160",
              reason: "정의가 요청마다 창 앞에 실리니 40번 내내 같은 9,954를 낸다.",
            },
            {
              label: "찾아서 싣는 경우의 앞부분",
              expression: "150 × 5 + 354 = 1,104, × 40",
              result: "44,160",
              reason: "첫 요청부터 창에 있는 도구는 기존 4개와 검색 도구 1개, 모두 5개뿐이다.",
            },
            {
              label: "찾은 3개의 몫",
              expression: "150 × 3 = 450, 2~40번째 요청 39번",
              result: "17,550",
              reason: "찾은 정의는 대화 기록에 붙어 이후 요청마다 따라온다. 찾는 요청 자체는 이 장부에 더하지 않았다.",
            },
            {
              label: "차이",
              expression: "398,160 − (44,160 + 17,550)",
              result: "336,450 (약 84.5% 감소)",
              reason: "이 예의 정의 크기를 가정하면 정의와 안내의 합이 61,710토큰으로 줄어든다.",
            },
          ]}
          conclusion="도구를 64개로 늘려도 찾아서 싣게 하면 40번 요청에서 정의와 안내가 차지하는 양은 398,160토큰에서 61,710토큰으로 줄어든다."
          caveats={[
            "검색이 엉뚱한 도구를 찾으면 한 번 더 찾아야 하는데, 이 비용은 장부에 없다.",
            "도구가 10개 미만이거나 정의가 작으면 검색 도구의 150과 찾는 비용이 이득을 넘을 수 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            덜어 내는 양보다 먼저 따질 것은 찾기의 실패다. 모델은 이름과 설명으로만 도구를 만나기 때문에, 설명이 사용자가 일을 말하는 방식과 어긋나면 있는 도구도 못 찾는다. 문서는 서비스 접두사(github_, slack_ 같은)로 이름을 맞추고 설명에 일의 말투를 넣으라고 권한다.
          </p>
          <p className="leading-7">
            검색은 직접 만들 수도 있다. 내 도구가 tool_reference 블록을 결과로 돌려주면 임베딩 같은 방식으로 찾은 도구도 같은 방법으로 펼칠 수 있다. 어떤 방식이든 찾은 도구에 대응하는 정의는 요청의 tools에 이미 들어 있어야 한다.
          </p>
          <p className="leading-7">
            OpenAI의 tool_search도 같은 구조로, 함수 정의에 defer_loading을 둔다. 문서는 개별 함수보다 네임스페이스나 MCP 서버 단위로 묶고 한 묶음을 10개 미만으로 유지하라고 권한다. 지원 모델이 제한돼 있으니 쓰기 전에 모델 표를 봐야 한다(2026-12-24 확인).
          </p>
        </div>
      </section>

      <section id="search-and-cache" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 검색은 앞부분을 건드리지 않으니 캐시와 함께 쓸 수 있다</h2>
        <ShortExplainer spec={SEARCH_CACHE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            <Link to="/cs/ai/agent-prompt-cache-and-cost">6장</Link>에서 본 규칙은 도구 정의가 바뀌면 지시와 메시지까지 캐시를 전부 잃는다는 것이었다. 필요할 때마다 도구를 요청에 더하는 방식은 그래서 캐시를 매번 깬다.
          </p>
          <p className="leading-7">
            tool search는 이 충돌을 피하도록 만들어졌다. Anthropic 문서에 따르면 deferred 도구는 시스템 지시 앞부분에 들어가지 않고, 모델이 찾으면 정의가 대화 기록 중간에 tool_reference 블록으로 붙는다. 앞부분이 그대로라 캐시도 유지된다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            OpenAI도 문서에서 찾은 도구를 컨텍스트 끝에 주입해 캐시를 보존한다고 하고, 사용자가 불러온 목록을 바꾸면 그 지점부터 캐시가 무효가 된다고 덧붙인다. 두 제공사가 같은 조언, 곧 목록을 안정적으로 두라는 말을 하는 셈이다.
          </p>
          <p className="leading-7">
            캐시와 검색은 서로를 대신하지 못한다. 캐시는 되풀이되는 앞부분의 값을 읽기 배수로 낮추고, 검색은 앞부분 자체를 작게 만들어 창 자리를 비운다. 아래 장부는 5분 수명 캐시를 쓸 때 정의와 안내에 드는 비용을 비교한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 캐시를 켠 40번 요청의 정의와 안내 비용"
          question="5분 수명 캐시를 쓰면 두 방식에서 정의와 안내에 드는 비용은 각각 얼마일까?"
          scope="6장과 같은 쓰기 1.25배, 읽기 0.1배, 모든 턴 간격 5분 이내를 가정한다. 정의와 안내 몫만 기본 입력값으로 환산한다."
          steps={[
            {
              label: "전부 싣기: 첫 요청의 쓰기",
              expression: "9,954 × 1.25",
              result: "12,442.5",
              reason: "처음 저장하는 앞부분은 쓰기 배수를 낸다.",
            },
            {
              label: "전부 싣기: 읽기 39번",
              expression: "39 × 9,954 × 0.1",
              result: "38,820.6",
              reason: "이후 요청은 같은 앞부분을 읽기 배수로 읽으니 합은 12,442.5 + 38,820.6 = 51,263.1이다.",
            },
            {
              label: "찾아서 싣기: 앞부분",
              expression: "1,104 × 1.25 + 39 × 1,104 × 0.1 = 1,380 + 4,305.6",
              result: "5,685.6",
              reason: "앞부분이 작아서 쓰기도 읽기도 함께 작아진다.",
            },
            {
              label: "찾아서 싣기: 찾은 3개",
              expression: "450 × 1.25 + 38 × 450 × 0.1 = 562.5 + 1,710",
              result: "2,272.5",
              reason: "두 번째 요청에서 새로 붙은 450을 쓰고 이후 38번 읽는다. 앞부분 5,685.6과 더하면 7,958.1이다.",
            },
            {
              label: "비교",
              expression: "51,263.1 ÷ 7,958.1",
              result: "약 6.4배",
              reason: "전부 싣는 쪽의 비용이 찾아 싣는 쪽의 약 6.4배다. 캐시가 없을 때의 비율인 6.5배와 비슷하다.",
            },
          ]}
          conclusion="캐시를 쓸 때 정의와 안내의 비용을 기본 입력 단가로 환산하면 51,263.1토큰에서 7,958.1토큰으로 줄어든다. 창에서도 도구 3개를 불러온 뒤 8,400토큰(9,954 − 1,554)만큼 자리가 더 남는다."
          caveats={[
            "비율이 비슷해 보이는 것은 읽기와 쓰기 배수가 양쪽에 똑같이 곱해졌기 때문이고, 창 자리와 선택 정확도는 이 장부에 없다.",
            "문서에 따르면 deferred 도구에는 cache_control을 달 수 없다(400 오류). 표시는 항상 두는 도구에 둔다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            비율보다 중요한 차이는 따로 있다. 캐시가 값을 읽기 배수로 낮춰도 모델이 읽는 token은 줄지 않는다. 문서는 도구가 30~50개를 넘으면 모델이 올바른 도구를 고르는 정확도가 떨어진다고 주장하는데, 이 글은 그 수치를 재지 않았다.
          </p>
          <p className="leading-7">
            정의 쪽은 여기까지다. 하지만 찾아 실은 도구가 1만 행을 돌려주면 창은 다시 찬다. 다음 절부터는 그 결과가 지나는 길을 따라가 보자.
          </p>
        </div>
      </section>
    </>
  );
}
