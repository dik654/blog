import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CACHE_KNOBS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Claude Platform Docs, Prompt caching",
    href: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
    note: "쓰기·읽기 배수, 5분·1시간 수명, 표시 4개, 무효화 표, 최소 길이, 20블록 확인 범위, 사용량 필드",
  },
  {
    label: "OpenAI, Prompt caching",
    href: "https://developers.openai.com/api/docs/guides/prompt-caching",
    note: "기본 켜짐, 세대별 수명, 일치 조건, 도구 끄기는 tool_choice none, cached_tokens",
  },
  {
    label: "MCP 2026-07-28 changelog",
    href: "https://modelcontextprotocol.io/specification/2026-07-28/changelog",
    note: "tools/list의 결정적 순서 권고(SHOULD), 목록 결과의 ttlMs·cacheScope",
  },
  {
    label: "Anthropic Engineering, How we built our multi-agent research system",
    href: "https://www.anthropic.com/engineering/multi-agent-research-system",
    note: "상위 모델 지휘와 작은 모델 하위 작업, 토큰 사용량 배수, 내부 평가 결과",
  },
  {
    label: "Claude Platform Docs, Advisor tool",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool",
    note: "실행 모델과 자문 모델, 베타 헤더, 사용량 분리 표기, 자문 쪽 캐시 옵션",
  },
  {
    label: "Claude Platform Docs, Effort",
    href: "https://platform.claude.com/docs/en/build-with-claude/effort",
    note: "effort 수준, 도구 호출에 미치는 영향, 대화 중 변경과 캐시",
  },
];

/** 본문 대응: 9(model-tiers) → 10(sources) → review(prediction-questions). 질문의 숫자는 공유 숫자표(954, 1,500, 40턴, 196,913.1 등)와 같다. */
export default function Limits() {
  return (
    <>
      <section id="model-tiers" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 캐시 말고도 값을 정하는 손잡이: 모델 계층 섞기와 effort</h2>
        <ShortExplainer spec={CACHE_KNOBS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            캐시는 같은 입력을 싸게 읽는 방법일 뿐, 입력 자체나 출력을 줄이는 방법은 따로 있다. 어느 모델이 어느 일을 맡는지, 모델이 얼마나 오래 생각하는지가 그 손잡이다.
          </p>
          <p className="leading-7">
            Anthropic의 리서치 시스템 글은 상위 모델이 계획하고 지휘하며 작은 모델이 하위 작업을 맡는 구성을 설명한다(글의 표기로 Opus 4 지휘, Sonnet 4 하위). 같은 글에 따르면 에이전트는 채팅의 약 4배, 다중 에이전트는 약 15배 토큰을 쓴다.
          </p>
          <p className="leading-7">
            이 구성이 단일 에이전트보다 90.2퍼센트 앞섰다는 수치는 Anthropic 내부 평가의 결과이고 공개 벤치마크가 아니다. 계층을 섞는 이유는 값이 아니라 일을 나눌 수 있다는 데 있으며, 토큰이 많이 드는 만큼 일의 가치가 그 값을 넘어야 한다.
          </p>
          <p className="leading-7">
            반대 방향도 있다. advisor 도구(베타)는 빠르고 싼 실행 모델이 일하다 막히면 더 강한 모델에게 자문을 구하는 방식이다. 문서에 따르면 한 요청 안에서 서버가 처리하고, 자문 호출은 자문 모델의 단가로 따로 청구된다.
          </p>
          <p className="leading-7">
            청구서를 읽을 때는 응답 최상위의 사용량이 실행 모델의 토큰만 더한다는 점을 조심해야 한다. 자문 쪽은 usage.iterations 안에 advisor_message 항목으로 따로 나오므로, 합계만 보면 자문 비용이 빠져 보인다.
          </p>
          <p className="leading-7">
            자문 쪽에도 캐시 옵션이 있고, 문서는 대화당 자문 호출이 약 3번이면 본전이라고 적는다. 이 옵션은 한 번 정하면 바꾸지 말라고 하는데, 켰다 껐다 하면 도구 정의가 바뀌어 적중을 잃기 때문이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            effort는 모델이 한 응답에 쓰는 토큰을 조절하는 설정이다. 문서에 따르면 텍스트뿐 아니라 도구 호출의 인자와 생각까지 모든 출력 토큰에 영향을 주며, 낮을수록 도구 호출이 적고 한 번에 묶는다.
          </p>
          <p className="leading-7">
            40턴 사례에 대입하면 파일을 읽고 결과를 보는 단순한 턴은 낮은 effort로도 충분할 수 있고, 원인을 판단하는 턴은 높은 effort가 필요할 수 있다. 문서는 이를 자기 평가로 확인하라고 하며, 낮은 수준의 쓰임으로는 하위 에이전트 같은 단순 작업을 든다.
          </p>
          <p className="leading-7">
            캐시와의 충돌이 여기서 생긴다. 요청 최상위의 effort를 바꾸면 이전 턴의 캐시가 전부 또는 일부 무효가 될 수 있다. 문서의 권고는 캐시된 대화에서는 처음에 정해 고정하거나, 지원하는 모델에서 메시지별 effort로 바꾸라는 것이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">손잡이</th>
                <th className="py-2 pr-3">줄이는 것</th>
                <th className="py-2">캐시와의 관계</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">프롬프트 캐시</td>
                <td className="py-2 pr-3">되풀이되는 입력의 값</td>
                <td className="py-2">앞부분이 안 바뀌어야 한다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">하위 작업을 작은 모델에</td>
                <td className="py-2 pr-3">단가가 높은 모델이 읽는 양</td>
                <td className="py-2">모델마다 자기 캐시, 중간에 모델을 바꾸면 새로 쓴다(OpenAI 문서는 모델 변경이 재사용에 영향)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">advisor 자문</td>
                <td className="py-2 pr-3">상위 모델을 쓰는 횟수</td>
                <td className="py-2">자문 쪽 캐시는 별도 옵션</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">effort 낮춤</td>
                <td className="py-2 pr-3">생각·도구 호출 출력</td>
                <td className="py-2">대화 중 바꾸면 캐시가 무효가 될 수 있다</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            제품 동작을 말한 문장은 아래 문서를 2026-12-24에 직접 열어 확인한 것이다. 954 token, 턴마다 1,500 token, 40턴, 요약 5,000 token, 턴 간격은 설명을 위해 구성한 가정이고 측정한 값이 아니다.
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
            확인하지 못한 것도 있다. 캐시가 응답 지연을 얼마나 줄이는지는 문서에서 수치를 찾지 못해 비용만 따졌다. OpenAI의 쓰기 가산이 있는지와 배수는 확인하지 못했고, OpenAI 문서는 원문 전체가 아니라 요약본으로 확인했다.
          </p>
          <p className="leading-7">
            Anthropic의 컨텍스트 편집·압축 문서가 캐시를 어떻게 다루는지는 열지 않았다. 압축 계산은 앞부분 일치 규칙에서 따라 나온 산수일 뿐이다. 캐시 문서와 advisor 문서는 끝부분 일부를 읽지 못했다.
          </p>
          <p className="leading-7">
            모델마다 다른 값은 계산에 넣지 않았다. 읽기 배수의 예외(0.05배·0.025배)와 최소 길이(512~4,096 token), effort의 기본값은 모델마다 다르고 문서가 자주 바뀌므로 쓰는 시점의 표를 다시 봐야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 비용의 주변"
          preview="출력 단가, 배치 할인, 캐시 적중을 높이는 요청 라우팅, 지연 시간의 실측은 이 글의 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              가격 단가는 제공사와 모델마다 다르고 자주 바뀌어서 배수만 썼다. 비동기 배치 할인, 여러 사용자 요청을 같은 서버로 보내 적중을 높이는 방법, 첫 토큰까지의 시간 측정은 다루지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            도구 하나를 21번째 요청 직전에 뺐다면 이 요청의 입력 환산 값은 얼마이고 적중했을 때와 몇 배 차이일까? (답: 5절 계산 장부와 같은 40,567.5 대 4,970.4)
          </p>
          <p className="leading-7">
            모든 턴 간격이 3분이라면 5분 수명과 1시간 수명 중 어느 쪽의 40턴 합계가 작을까? (답: 5분 수명 196,913.1 대 1시간 수명 242,628.6, 3절과 5절)
          </p>
          <p className="leading-7">
            같은 앞부분을 두 번만 보내고 끝나는 작업에서 1시간 수명은 이득일까? (답: 한 번 읽기는 2.1 대 2로 손해, 4절)
          </p>
          <p className="leading-7">
            지시에 현재 시각을 넣어 모든 요청에서 지시 글이 달라진다면 40턴 합계는 얼마이고 캐시 없는 값과 어떻게 다를까? 954 token 가운데 앞의 도구 정의는 600, 지시와 안내는 354이고, 도구 정의 끝에 표시를 하나 두었다고 하자. (답: 2~40번째 요청은 600을 읽고 나머지를 쓰므로 첫 요청의 쓰기 3,067.5, 39번 읽은 23,400 token의 환산 2,340, 나머지 1,242,306 token을 쓴 1,552,882.5를 더해 1,558,290으로 약 23% 비싸다. 모델의 최소 길이가 600보다 길면 도구 정의도 적중하지 않아 1,585,200으로 25% 비싸다, 5절·6절·7절)
          </p>
        </div>
      </section>
    </>
  );
}
