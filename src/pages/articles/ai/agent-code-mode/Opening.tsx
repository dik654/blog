import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOOLS_AT_SCALE_SHORT } from "./viz/tools.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(tool-discovery) → 0(search-and-cache). 숫자는 ../agent-code-mode.tsx 머리 주석의 공유 숫자표. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 저장소 도구 서버 다섯 개를 붙였더니 첫 요청의 입력이 954에서 9,954 token이 됐습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞 장들의 사례는 도구 네 개로 실패한 테스트 하나를 고치는 일이었습니다. 이번에는 이슈, 코드 검색, CI 기록, 배포, 모니터링 도구 서버 다섯 개를 붙여 도구가 60개 늘었다고 해 봅시다(설명용 가정 사례입니다).
          </p>
          <p className="leading-7">
            창이 차는 길이 둘로 갈립니다. 하나는 도구 정의로, 일을 시작하기도 전에 요청마다 따라붙습니다. 다른 하나는 도구 결과로, 도구 하나가 1만 행을 돌려주면 그 결과가 모델을 거쳐 다음 도구로 넘어갑니다.
          </p>
          <p className="leading-7">
            두 문제는 원인이 달라서 해법도 따로입니다. 정의는 필요한 것만 찾아 싣고, 결과는 모델이 프로그램을 써서 실행 환경 안에서 걸러 냅니다. 아래 그림이 두 길을 한 번에 보여 줍니다.
          </p>
        </div>
        <ShortExplainer spec={TOOLS_AT_SCALE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글의 숫자는 <Link to="/cs/ai/tool-calling-lifecycle-and-costs#context-cost">2장</Link>에서 정한 값을 잇습니다. 도구 정의 하나를 150 token으로 보면 앞 장의 954는 150 × 4에 안내 354를 더한 값이고, 도구 64개면 150 × 64 + 354 = 9,954입니다.
          </p>
          <p className="leading-7">
            150 token은 작은 정의를 가정한 값입니다. Anthropic은 서버 다섯 개의 도구 58개가 대화 전에 약 55K token을 차지한 사례를 듭니다(2026-12-24 확인). 도구당 평균 약 950 token이라 실제 서버의 정의는 이 글의 가정보다 대개 큽니다.
          </p>
          <p className="leading-7">
            그래서 이 글의 절감량은 보수적으로 잡은 값입니다. 정의가 큰 서버에서는 같은 방법이 훨씬 더 크게 줄입니다. 먼저 정의 쪽, 다음 절부터 시작합니다.
          </p>
        </div>
        <ContentBoundary article="agent-code-mode" />
      </section>

      <section id="tool-discovery" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 정의가 많으면 창에는 검색 도구만 두고 필요한 정의를 찾아 싣습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic의 tool search는 정의 전부를 창에 올리는 대신 검색 도구 하나를 두는 방식입니다. 도구에 defer_loading을 true로 표시하면 그 정의는 창에 들어가지 않고, 모델이 검색해서 찾을 때만 들어옵니다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            오해하기 쉬운 점이 있습니다. defer_loading은 창에 무엇이 들어가는지를 정할 뿐 요청에 무엇을 보내는지는 바꾸지 않습니다. 문서는 모든 도구의 전체 정의를 요청마다 보내야 하고, 검색과 펼치기를 서버가 하기 때문이라고 설명합니다.
          </p>
          <p className="leading-7">
            검색 방식은 둘입니다. regex 변형은 모델이 정규식을 쓰고, bm25 변형은 자연어로 묻습니다. 둘 다 도구 이름, 설명, 인자 이름, 인자 설명을 찾아보며, 결과는 기본 최대 5개의 tool_reference로 돌아와 서버가 정의로 펼칩니다.
          </p>
          <p className="leading-7">
            우리 사례에 대입하면 처음부터 두는 것은 기존 도구 4개와 검색 도구입니다. 서버 다섯 개의 60개는 모두 deferred로 표시합니다. 모델이 CI 기록 조회, 실행 로그 조회, 배포 목록 도구 3개를 찾으면 그 정의만 창에 들어옵니다.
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
            검색 도구 정의의 크기는 문서에서 확인하지 못해 150 token으로 가정했습니다. 문서가 보인 응답 예시에서 검색 호출과 찾은 도구의 호출은 한 응답 안에 이어 나오므로, 검색이 모델 왕복을 한 번 더 쓰지는 않는 것으로 읽었습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 40번 요청의 도구 정의 몫"
          question="도구가 64개일 때 정의가 40번 요청에서 차지하는 token은 전부 싣는 쪽과 찾아서 싣는 쪽에서 각각 얼마인가요?"
          scope="캐시를 쓰지 않고 정의와 안내가 차지하는 입력 token만 셉니다. 쌓이는 기록 1,500은 두 쪽이 같아서 뺍니다. 모두 설명용 가정입니다."
          steps={[
            {
              label: "앞 장의 고정 앞부분",
              expression: "150 × 4 + 354",
              result: "954",
              reason: "2장에서 정한 값입니다. 도구 정의 150씩 네 개에 도구 사용 안내 354를 더했습니다.",
            },
            {
              label: "서버 다섯 개를 전부 싣는 경우",
              expression: "150 × 64 + 354 = 9,954, × 40",
              result: "398,160",
              reason: "정의가 요청마다 창 앞에 실리므로 40번 같은 9,954를 냅니다.",
            },
            {
              label: "찾아서 싣는 경우의 앞부분",
              expression: "150 × 5 + 354 = 1,104, × 40",
              result: "44,160",
              reason: "기존 도구 4개와 검색 도구 5개만 첫 요청부터 창에 있습니다.",
            },
            {
              label: "찾은 3개의 몫",
              expression: "150 × 3 = 450, 2~40번째 요청 39번",
              result: "17,550",
              reason: "찾은 정의는 대화 기록에 붙어 이후 요청마다 따라옵니다. 찾는 요청 자체는 이 장부에 더하지 않았습니다.",
            },
            {
              label: "차이",
              expression: "398,160 − (44,160 + 17,550)",
              result: "336,450 (약 84.5% 감소)",
              reason: "정의 몫이 61,710으로 줄어듭니다. 이 글의 가정 크기에서의 값입니다.",
            },
          ]}
          conclusion="도구를 64개로 늘려도 찾아서 싣게 하면 40번 요청의 정의 몫은 398,160에서 61,710으로 줄어듭니다."
          caveats={[
            "검색이 엉뚱한 도구를 찾으면 한 번 더 찾아야 하고, 이 비용은 장부에 없습니다.",
            "도구가 10개 미만이거나 정의가 작으면 검색 도구의 150과 찾는 비용이 이득을 넘을 수 있습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            덜어 내는 양보다 먼저 볼 것이 찾기의 실패입니다. 모델은 이름과 설명으로만 도구를 만나므로, 설명이 사용자가 일을 말하는 방식과 어긋나면 있는 도구를 못 찾습니다. 문서는 서비스 접두사(github_, slack_ 같은)로 이름을 맞추고 설명에 일의 말투를 넣으라고 권합니다.
          </p>
          <p className="leading-7">
            검색을 직접 만들 수도 있습니다. 내 도구가 tool_reference 블록을 결과로 돌려주면 임베딩 같은 방식으로 찾은 도구를 같은 방법으로 펼칠 수 있습니다. 어떤 방식이든 찾은 도구에 대응하는 정의는 요청의 tools에 이미 들어 있어야 합니다.
          </p>
          <p className="leading-7">
            OpenAI의 tool_search도 같은 구조입니다. 함수 정의에 defer_loading을 두고, 문서는 개별 함수보다 네임스페이스나 MCP 서버 단위로 묶고 한 묶음을 10개 미만으로 유지하라고 권합니다. 지원 모델이 제한돼 있어 쓰기 전에 모델 표를 봐야 합니다(2026-12-24 확인).
          </p>
        </div>
      </section>

      <section id="search-and-cache" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 검색은 앞부분을 건드리지 않아서 캐시와 함께 쓸 수 있습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            <Link to="/cs/ai/agent-prompt-cache-and-cost">6장</Link>에서 본 규칙은 도구 정의가 바뀌면 지시와 메시지까지 캐시를 전부 잃는다는 것이었습니다. 필요할 때마다 도구를 요청에 더하는 방식은 그래서 캐시를 매번 깹니다.
          </p>
          <p className="leading-7">
            tool search는 이 충돌을 피하게 만들어졌습니다. Anthropic 문서에 따르면 deferred 도구는 시스템 지시 앞부분에 들어가지 않고, 모델이 찾으면 정의가 대화 기록 중간에 tool_reference 블록으로 붙습니다. 앞부분은 그대로라 캐시가 유지됩니다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            OpenAI도 찾은 도구를 컨텍스트 끝에 주입해 캐시를 보존한다고 쓰고, 사용자가 불러온 목록을 바꾸면 그 지점부터 캐시가 무효가 된다고 덧붙입니다. 두 제공사 모두 목록을 안정적으로 두라는 같은 조언입니다.
          </p>
          <p className="leading-7">
            캐시와 검색은 서로를 대신하지 않습니다. 캐시는 되풀이되는 앞부분의 값을 읽기 배수로 낮추고, 검색은 앞부분 자체를 작게 만들어 창 자리를 비웁니다. 아래 장부가 5분 수명 캐시와 겹쳤을 때의 정의 몫입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 캐시를 켠 40번 요청의 정의 몫"
          question="5분 수명 캐시를 켜면 정의 몫은 전부 싣는 쪽과 찾아서 싣는 쪽에서 각각 얼마가 되나요?"
          scope="6장과 같은 쓰기 1.25배, 읽기 0.1배, 모든 턴 간격 5분 이내를 가정합니다. 정의와 안내 몫만 기본 입력값으로 환산합니다."
          steps={[
            {
              label: "전부 싣기: 첫 요청의 쓰기",
              expression: "9,954 × 1.25",
              result: "12,442.5",
              reason: "처음 저장하는 앞부분은 쓰기 배수를 냅니다.",
            },
            {
              label: "전부 싣기: 읽기 39번",
              expression: "39 × 9,954 × 0.1",
              result: "38,820.6",
              reason: "이후 요청은 같은 앞부분을 읽기 배수로 읽습니다. 합은 12,442.5 + 38,820.6 = 51,263.1입니다.",
            },
            {
              label: "찾아서 싣기: 앞부분",
              expression: "1,104 × 1.25 + 39 × 1,104 × 0.1 = 1,380 + 4,305.6",
              result: "5,685.6",
              reason: "앞부분이 작아 쓰기와 읽기 모두 작아집니다.",
            },
            {
              label: "찾아서 싣기: 찾은 3개",
              expression: "450 × 1.25 + 38 × 450 × 0.1 = 562.5 + 1,710",
              result: "2,272.5",
              reason: "두 번째 요청에서 새로 붙은 450을 쓰고 이후 38번 읽습니다. 앞부분 5,685.6과 더하면 7,958.1입니다.",
            },
            {
              label: "비교",
              expression: "51,263.1 ÷ 7,958.1",
              result: "약 6.4배",
              reason: "캐시를 켜도 정의를 덜어 낸 쪽이 약 6.4배 쌉니다. 캐시 없는 비율 6.5배와 비슷합니다.",
            },
          ]}
          conclusion="캐시를 켜도 정의 몫은 51,263.1에서 7,958.1로 줄고, 값과 별개로 창의 9,000 token 자리가 비어 일에 쓰입니다."
          caveats={[
            "값이 비슷해 보이는 것은 읽기와 쓰기 배수가 양쪽에 똑같이 곱해졌기 때문이고, 창 자리와 선택 정확도는 이 장부에 없습니다.",
            "deferred 도구에는 cache_control을 달 수 없다고 문서가 밝힙니다(400 오류). 표시는 항상 두는 도구에 둡니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            값이 비슷해 보이는 이유가 더 중요합니다. 캐시가 값을 읽기 배수로 낮춰도 모델이 읽는 token은 줄지 않습니다. 문서는 도구가 30~50개를 넘으면 모델이 올바른 도구를 고르는 정확도가 떨어진다고 주장하는데, 이 글은 그 수치를 재지 않았습니다.
          </p>
          <p className="leading-7">
            정의 쪽은 여기까지입니다. 정의를 찾아서 실었더라도 그 도구가 1만 행을 돌려주면 창은 다시 찹니다. 다음 절부터는 이 결과의 길을 따라갑니다.
          </p>
        </div>
      </section>
    </>
  );
}
