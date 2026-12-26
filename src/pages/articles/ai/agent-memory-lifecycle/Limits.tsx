import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEMORY_RULES_SHORT } from "./viz/instruction.shorts";
import { MEMORY_COMPACTION_SHORT } from "./viz/compaction.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Anthropic Engineering, The components of agent memory (2026-11-06)",
    href: "https://www.anthropic.com/engineering/components-of-agent-memory",
    note: "네 층, 오프라인 정리, 맨 위 층은 작게, 한 문서에 한 주체(57개 중 41개 대 57개), 틀린 메모, 파일 기반과 검색 기반, 압축은 범위 밖. 요약 도구로 읽었고 수치는 글의 평가 조건",
  },
  {
    label: "Claude Platform Docs, Memory tool",
    href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool",
    note: "클라이언트가 저장소를 구현, 여섯 명령, /memories 접두사, 경로 이탈 방지, 만료·크기 상한 권고, 압축과의 병용",
  },
  {
    label: "Claude Code Docs, How Claude remembers your project",
    href: "https://code.claude.com/docs/en/memory",
    note: "지시 파일은 사람이 쓰고 자동 메모는 모델이 씀, 색인 처음 200줄 또는 25KB를 세션 시작에 읽음, 주제 파일은 필요할 때 읽음, 지시 파일 200줄 안팎 권고. 요약 도구로 읽음",
  },
  {
    label: "Anthropic Engineering, Effective context engineering for AI agents (2025-09-29)",
    href: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
    note: "창 밖에 메모를 저장하는 구조화된 메모, 식별자만 들고 있다가 필요할 때 읽는 방식, 압축의 정의",
  },
  {
    label: "AGENTS.md",
    href: "https://agents.md/",
    note: "필수 필드 없는 마크다운, 가장 가까운 파일이 우선, 채팅 지시가 최우선, Agentic AI Foundation 관리",
  },
  {
    label: "OpenAI, Harness engineering: leveraging Codex in an agent-first world (2026-02-11)",
    href: "https://openai.com/index/harness-engineering/",
    note: "지시 파일은 백과사전이 아니라 목차, 약 100줄, 저장소가 기록의 원천, 낡은 문서를 고치는 정리 에이전트. 요약 도구로 읽음",
  },
  {
    label: "Agent Development Kit, Memory",
    href: "https://adk.dev/sessions/memory/",
    note: "세션과 상태는 한 대화의 단기 기억, MemoryService는 여러 대화에 걸친 검색 가능한 지식 저장소",
  },
];

/** 본문 대응: 8(instruction-files) → 9(compaction) → 10(sources) → review(prediction-questions). 숫자는 ../agent-memory-lifecycle.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="instruction-files" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 지시 파일은 사람이 쓰는 주입 층이므로 짧은 지도로 둔다</h2>
        <ShortExplainer spec={MEMORY_RULES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지시 파일은 메모와 같은 자리에 들어오지만 쓰는 주체가 다르다. AGENTS.md는 사람이 에이전트에게 알려 주는 저장소 안내서로, 필수 필드 없이 마크다운이면 되고 하위 폴더에 두면 편집 중인 파일에서 가장 가까운 것이 먼저 적용된다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            Claude Code는 같은 역할로 CLAUDE.md를 읽고, 저장소에 AGENTS.md가 있으면 그것도 읽을 수 있다. 사람이 쓰는 지시 파일과 모델이 쓰는 자동 메모는 이름도 위치도 다르게 두어, 쓰는 주체가 섞이지 않게 한다.
          </p>
          <p className="leading-7">
            OpenAI의 하네스 글(2026-02-11)에는 이 파일을 어떻게 써야 하는지에 대한 경험이 담겨 있다. 큰 지시 파일은 작업과 코드와 관련 문서를 밀어내고 낡은 규칙의 무덤이 되므로, 약 100줄의 파일을 목차로 두고 상세는 저장소의 문서 디렉터리에 둔다는 것이다.
          </p>
          <p className="leading-7">
            Claude Code 문서도 지시 파일을 파일당 200줄 안팎으로 권하며, 길면 더 많은 창을 쓰고 지켜지는 정도가 떨어진다고 적는다. 일부 폴더에만 해당하는 규칙은 해당 파일을 다룰 때만 읽히게 나누라는 권고도 있다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구분</th>
                <th className="py-2 pr-3">지시 파일</th>
                <th className="py-2">자동 메모</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">쓰는 주체</td>
                <td className="py-2 pr-3">사람</td>
                <td className="py-2">모델</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">내용</td>
                <td className="py-2 pr-3">명령, 규칙, 어디에 무엇이 있는지</td>
                <td className="py-2">겪으며 알아낸 것</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">싣는 방식</td>
                <td className="py-2 pr-3">세션 시작에 읽음</td>
                <td className="py-2">색인만 시작에, 본문은 필요할 때</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">틀렸을 때</td>
                <td className="py-2 pr-3">사람이 고침(리뷰 가능)</td>
                <td className="py-2">정리 작업이나 사람이 고침</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            사례에서 DB를 먼저 띄운다는 사실이 팀 전체의 규칙이라면 지시 파일에 한 줄로 올리는 편이 맞다. 에이전트가 우연히 알아낸 사정이라면 메모에 두었다가, 여러 번 맞았을 때 사람이 지시 파일로 올린다.
          </p>
          <p className="leading-7">
            지시 파일이 어떻게 쓰이고 운영되는지는 사례 글이 다룬다. 개별 제품에서의 모습은 <Link to="/cs/ai/claude-code-instructions-memory">Claude Code의 지시와 메모리</Link>를, 사람이 관리하는 기록의 운영은 <Link to="/cs/ai/agent-devlog-patterns">에이전트 개발 일지 패턴</Link>과 <Link to="/cs/ai/engineering-lessons-ledger">교훈 장부</Link>를 참고하자.
          </p>
        </div>
      </section>

      <section id="compaction" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 압축은 메모리가 아니고, 검색은 기록 층의 수단이다</h2>
        <ShortExplainer spec={MEMORY_COMPACTION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            압축은 창이 가득 찰 때 오래된 대화를 요약으로 바꿔 같은 세션을 이어 가는 일이다. Anthropic의 메모리 글은 정의에서 압축을 메모리 밖에 둔다. 요약은 그 세션이 끝나면 함께 사라지고 다음 세션으로 전해지지 않기 때문이다.
          </p>
          <p className="leading-7">
            메모리 도구 문서는 둘을 함께 쓰라고 권한다. 압축은 활성 창을 작게 유지하고, 메모리는 요약을 거쳐도 살아남아야 하는 정보를 맡는 분담이다. 압축 자체는 <Link to="/cs/ai/context-engineering">5장</Link>이 다룬다.
          </p>
          <p className="leading-7">
            검색 기반 메모리는 어떨까. 기록이나 메모를 색인해 두고 질문에 맞는 조각을 찾아오는 방식으로, Agent Development Kit는 이를 여러 대화에 걸친 검색 가능한 지식 저장소로 설명한다. 이 장의 층으로 보면 맨 아래 기록 층에서 꺼내는 수단이다.
          </p>
          <p className="leading-7">
            파일 기반과 검색 기반은 서로 배타적이지 않다. Anthropic의 글은 위키 같은 정리된 표현과 검색을 함께 쓴 쪽이 검색만 쓴 쪽보다 높았다고 보고하지만(61퍼센트 대 53퍼센트), 이는 그 글의 평가 자료에서 나온 값이다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            제품 동작을 말한 문장은 아래 자료를 2026-12-24에 직접 열어 확인한 것이다. 메모 300개, 본문 400 token, 색인 한 줄 25 token, 정리 뒤 90개, 세션 40번 중 25번은 설명을 위해 구성한 가정이지 측정한 값이 아니다.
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
            확인하지 못한 것도 있다. OpenAI 쪽에서는 이 장에서 쓸 만큼 메모리를 직접 설명한 문서를 찾지 못해 다루지 않았고, Google의 관리형 메모리 서비스는 Agent Development Kit 문서의 한 쪽만 읽어서 구현 세부를 쓰지 않았다.
          </p>
          <p className="leading-7">
            Anthropic 메모리 글의 수치(57개 중 41개, 61퍼센트 대 53퍼센트)는 요약 도구로 읽었고 그 글의 평가 조건에서 나온 값이라 일반화하지 않았다. 정리 작업의 적절한 주기와, 정리 작업이 만든 메모를 어떻게 검증하는지는 글도 열린 질문이라고 적는다.
          </p>
          <p className="leading-7">
            모델 이름과 가격은 쓰지 않았다. 색인 상한 200줄과 25KB는 Claude Code 문서의 현재 값이라 제품 버전에 따라 바뀔 수 있으니, 쓰는 시점의 문서를 다시 봐야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 장이 다루지 않은 메모리의 주변"
          preview="벡터 검색을 메모리의 기본으로 두는 틀, 관리형 메모리 서비스의 내부, 메모리 평가는 이 글의 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              벡터 검색이 중심이던 초기의 메모리 틀은 현재 자료의 기본형이 파일과 기록 검색, 위키 쪽으로 옮겨 가서 갈래 하나로만 언급했다. 서버가 대신 메모리를 추출하고 합치는 관리형 서비스의 세부와, 기억이 실제 후속 작업을 돕는지의 평가는 다루지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸고 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            메모가 300개인데 색인이 처음 200줄만 읽힌다면 보이지 않는 메모는 몇 개이고 색인 token은 얼마일까? (답: 100개, 200 × 25 = 5,000, 4절)
          </p>
          <p className="leading-7">
            정리로 메모를 90개로 줄이고 세션이 메모 3개를 읽는다면 세션당 합계는 얼마일까? (답: 2,250 + 3 × 400 = 3,450, 4절)
          </p>
          <p className="leading-7">
            틀린 포트 메모를 세 번 만에 고친다면 낭비는 얼마일까? (답: 3 × 4,500 = 13,500, 7절)
          </p>
          <p className="leading-7">
            같은 파일에 두 에이전트가 쓰는 대신 쪽을 나누면 무엇이 달라질까? (답: 저장이 서로의 줄을 지우지 않아 57개 중 41개가 아니라 57개가 남았다, 6절)
          </p>
          <p className="leading-7">
            압축된 요약은 다음 세션에 넘어갈까? (답: 전해지지 않으므로 메모리가 아니다, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
