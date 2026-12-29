import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REQUIRE_SHORT } from "./viz/require.shorts";
import { DECISION_SHORT } from "./viz/decision.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Claude Platform Docs, Tool search tool",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool",
    note: "defer_loading, regex·bm25 변형, 기본 5개, 한계(10,000개), 사용 권장 조건, cache_control 제한",
  },
  {
    label: "Claude Platform Docs, Programmatic tool calling",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling",
    note: "allowed_callers, caller 필드, 흐름, 제약, 토큰 계산, 맞는 일과 약한 일, 제공사 평가 값",
  },
  {
    label: "Claude Platform Docs, Tool use with prompt caching",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-use-with-prompt-caching",
    note: "deferred 도구가 앞부분 밖에 있어 캐시가 유지되는 이유, 무효화 표",
  },
  {
    label: "Anthropic Engineering, Introducing advanced tool use",
    href: "https://www.anthropic.com/engineering/advanced-tool-use",
    note: "서버 다섯 개 58개 도구 약 55K token, 프로그램 호출 평균 43,588에서 27,297 token, 맞는 일과 약한 일",
  },
  {
    label: "Anthropic Engineering, Code execution with MCP",
    href: "https://www.anthropic.com/engineering/code-execution-with-mcp",
    note: "두 문제 이름, 150,000에서 2,000 token 예, 1만 행에서 5행 예, 샌드박스·운영 부담",
  },
  {
    label: "Anthropic Engineering, Writing tools for agents",
    href: "https://www.anthropic.com/engineering/writing-tools-for-agents",
    note: "쪽 나누기·필터·잘라내기, 25,000 token 기본 상한, 상세 206 대 간결 72 token",
  },
  {
    label: "OpenAI, Tool search",
    href: "https://developers.openai.com/api/docs/guides/tools-tool-search",
    note: "defer_loading, 네임스페이스·MCP 서버 단위 권장, 서버·클라이언트 실행, 캐시 보존",
  },
  {
    label: "OpenAI, Programmatic Tool Calling",
    href: "https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling",
    note: "격리 런타임, allowed_callers, program_output, 쓰기는 직접 호출 권고, 도구 검색과의 순서",
  },
];

/** 본문 대응: 7(requirements) → 8(decision) → 9(sources) → review(prediction-questions). 질문의 숫자는 공유 숫자표와 같다. */
export default function Limits() {
  return (
    <>
      <section id="requirements" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 코드를 돌리려면 샌드박스와 호출자 구분이 필요하고, 쓰기는 직접 호출로 남긴다</h2>
        <ShortExplainer spec={REQUIRE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모델이 쓴 코드는 믿을 수 없는 코드다. 제공사 쪽에서 돌리는 경우 문서는 이를 샌드박스 컨테이너라고 부르고, OpenAI는 매번 새로운 격리 런타임에 네트워크, 일반 파일 시스템, 하위 프로세스가 없으며 열어 준 도구로만 바깥에 닿는다고 설명한다.
          </p>
          <p className="leading-7">
            환경을 직접 만들면 이 몫이 고스란히 내게 온다. Anthropic의 MCP 글은 에이전트 코드를 돌리려면 샌드박스, 자원 한도, 감시가 필요하다고 못 박는다. 그 위에서 결과를 어디까지 모델에 돌려줄지 같은 계약은 <Link to="/cs/ai/code-mode-runtime-contracts">실행 계약 글</Link>이, 프로세스 격리는 <Link to="/cs/ai/agent-sandbox-security">샌드박스 보안 글</Link>이 다룬다.
          </p>
          <p className="leading-7">
            프로그램이 제공사에서 돌아도 도구는 내 쪽에서 실행된다. Anthropic에 따르면 프로그램이 도구를 부를 때 API가 tool_use를 돌려주고 내 앱이 결과를 보내며, OpenAI도 함수 도구는 내 애플리케이션 서버를 부른다고 쓴다. 그래서 인자와 권한을 검사하는 곳은 프로그램 안이 아니라 내 앱이다.
          </p>
          <p className="leading-7">
            호출자를 구분해야 하는 이유가 여기서 나온다. 모든 tool_use 블록에는 caller 필드가 있어 모델이 직접 부른 호출과 코드 실행이 부른 호출을 가려 준다. 다만 문서는 allowed_callers가 호출을 막는 장치가 아니라 모델에게 보이는 방식을 정하는 안내일 뿐이라고 밝히므로, 어떤 도구에도 직접 tool_use가 올 수 있게 앱을 준비해 두어야 한다.
          </p>
          <p className="leading-7">
            결과가 문자열로 프로그램에 들어간다는 점도 조심할 대목이다. 프로그램이 그 문자열을 파싱하니 결과의 형식을 설명에 적어 줘야 하고, 외부에서 온 값이 코드로 해석될 위험이 있어 검증도 해야 한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">제약(Anthropic 문서)</th>
                <th className="py-2">영향</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">strict 도구 불가, tool_choice로 특정 도구의 프로그램 호출 강제 불가</td>
                <td className="py-2">입력 모양 보장과 강제 호출은 직접 호출에서만</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">MCP 커넥터 도구는 프로그램에서 부를 수 없음</td>
                <td className="py-2">내 앱이 실행하는 도구만 대상</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">프로그램이 결과를 기다리는 시간은 약 4분</td>
                <td className="py-2">사람 승인처럼 오래 걸리는 단계는 프로그램 밖</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">컨테이너 기반이라 데이터 보관 최대 30일, 무보관(ZDR) 대상 아님</td>
                <td className="py-2">민감한 데이터는 어디서 도는지 먼저 확인</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            쓰기와 승인이 필요한 호출은 프로그램에 넣지 않고 직접 호출로 남긴다. OpenAI 문서도 쓰기와 승인에 민감한 행동에는 직접 호출을 기본으로 권하고, 영향이 큰 행동은 애플리케이션에서 승인하라고 한다.
          </p>
          <p className="leading-7">
            이유는 루프에 있다. 프로그램 안의 for문이 파일 수정을 25번 부르면 사람은 그 중간을 볼 수 없는데, 읽기와 달리 쓰기는 한 번의 실수가 되돌릴 수 없는 결과를 남긴다. 승인과 샌드박스의 자세한 구성은 <Link to="/cs/ai/agent-approval-and-sandbox">12장</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="decision" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 어느 길로 부를까: 정의의 수, 결과의 크기, 쓰기 여부로 정한다</h2>
        <ShortExplainer spec={DECISION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구가 많은가, 결과가 큰가, 매 결과를 보고 모델이 판단해야 하는가, 쓰기인가. 이 네 질문을 차례로 던지면 길이 정해지는데, 앞의 둘은 비용의 문제이고 뒤의 둘은 안전과 모양의 문제다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">작업 모양</th>
                <th className="py-2 pr-3">고르는 길</th>
                <th className="py-2">이유</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">도구 10개 미만, 정의가 작음</td>
                <td className="py-2 pr-3">전부 싣고 직접 호출</td>
                <td className="py-2">검색 도구와 찾기 비용이 이득을 넘음(문서의 기준)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">도구가 많고 일마다 쓰는 것이 적음</td>
                <td className="py-2 pr-3">defer_loading과 검색</td>
                <td className="py-2">정의 몫이 줄고 앞부분이 안 바뀌어 캐시 유지</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">내 도구가 큰 결과를 돌려줌</td>
                <td className="py-2 pr-3">도구에 필터·쪽 나누기·상한</td>
                <td className="py-2">가장 싸고 실행 환경이 필요 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">남의 도구의 큰 결과, 조회와 거르기를 되풀이</td>
                <td className="py-2 pr-3">프로그램으로 호출</td>
                <td className="py-2">걸러 낸 결과만 창에 오고 모델 통과가 줄어듦</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">매 결과를 보고 다음을 판단</td>
                <td className="py-2 pr-3">직접 호출 루프</td>
                <td className="py-2">프로그램이 모델 왕복을 건너뛰지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">쓰기, 승인, 되돌리기 어려운 행동</td>
                <td className="py-2 pr-3">직접 호출과 승인</td>
                <td className="py-2">루프 속 쓰기가 사람 확인을 지나침</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표는 판정표가 아니라 시작점이다. 두 제공사 문서의 결론도 같아서, 대표 요청 몇 개에서 청구 입력 token, 지연, 작업 성공률을 직접 재어 정해야 한다고 한다. 모델이 바뀌면 찾기의 정확도와 프로그램의 품질도 함께 달라지기 때문이다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            제품 동작을 말한 문장은 아래 문서를 2026-12-24에 직접 열어 확인한 것이다(OpenAI 두 문서와 일부 글은 원문 전체가 아니라 요약본으로 확인했다). 도구 64개, 정의 150 token, 조회 결과 10,000행 100,000 token, 프로그램 250 token, 요약 150 token은 설명을 위해 구성한 가정이지 측정한 값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 있다. 검색 도구 정의의 크기와 찾는 호출의 token 비용은 문서에서 수치를 찾지 못해 150으로 가정했고, 코드 실행의 요금표와 컨테이너 시작 지연은 열어 보지 않아 계산에서 뺐다.
          </p>
          <p className="leading-7">
            Gemini의 함수 호출 문서와 Cloudflare의 코드 모드 구현은 확인하지 않아 비교에서 뺐다. 도구가 30~50개를 넘으면 선택 정확도가 떨어진다는 문서의 주장과 제공사가 보인 정확도 향상 수치는 제공사 내부 평가라서 이 글에서 재현하지 않았다.
          </p>
          <p className="leading-7">
            지원 모델 목록, 지원 플랫폼, 도구 버전 이름(날짜가 붙은 이름)은 자주 바뀌어 본문에 쓰지 않았으니, 쓰는 시점에 문서 표를 다시 봐야 한다. 두 방법을 한 요청에 함께 쓸 때 Anthropic의 상호작용은 따로 확인하지 못했고 OpenAI의 순서 제약만 확인했다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 주변"
          preview="프로그램의 부분 실패와 재시도, 결과 공개 범위, 코드 모드 실행 환경의 직접 구현은 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              프로그램이 여러 쓰기를 하다 중간에 멈췄을 때의 처리, 결과에서 민감한 값을 숨기는 방법, 허용한 함수만 열어 주는 실행 환경의 구성은 <Link to="/cs/ai/code-mode-runtime-contracts">실행 계약 글</Link>이 다룬다. 이 글에서는 두 길의 모양과 비용만 보였다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸고 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            도구를 128개로 늘리면 전부 싣는 쪽과 찾아서 싣는 쪽의 40번 정의 몫은 각각 얼마일까? (답: 150 × 128 + 354 = 19,554, × 40 = 782,160 대 61,710으로 그대로, 2절과 같은 계산)
          </p>
          <p className="leading-7">
            검색이 3개 대신 5개를 찾으면 찾아서 싣는 쪽의 정의 몫은 얼마일까? (답: 44,160 + 39 × 750 = 73,410, 2절)
          </p>
          <p className="leading-7">
            조회 결과가 25행(250 token)이고 로그를 더 볼 일이 없다면 직접 호출과 프로그램 중 어느 쪽이 token을 덜 쓸까? (답: 직접은 두 번째 요청의 입력 250 하나, 프로그램은 250 + 150 = 400이라 직접이 낫다, 6절)
          </p>
          <p className="leading-7">
            프로그램이 파일 수정 도구를 25번 부르게 허용하면 어떤 확인이 사라질까? (답: 호출마다 사람이 보던 승인이 한 번도 일어나지 않을 수 있어 쓰기는 직접 호출로 남긴다, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
