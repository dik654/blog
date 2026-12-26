import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MCP_HEAD, NUMBERS_HEAD, EVAL_HEAD, CHECK_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Palantir Foundry: 챗봇 도구", href: "https://www.palantir.com/docs/foundry/agent-studio/tools", note: "도구 종류, 객체 질의의 필터·집계·조회·링크 따라가기, 속성 지정으로 토큰 절약, 행위의 자동 실행과 확인 뒤 실행. 사용자 권한 적용은 이 페이지에 없음. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 온톨로지 MCP", href: "https://www.palantir.com/docs/foundry/ontology-mcp/overview", note: "외부 에이전트가 객체 읽기·행위 실행·질의, 접근은 인증한 사용자의 권한과 응용 제한에 달림, 외부 MCP 클라이언트로 데이터가 나간다는 경고. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: AI FDE", href: "https://www.palantir.com/docs/foundry/ai-fde/overview", note: "모든 동작이 사용자의 기존 권한을 존중, 기본으로 분기를 따서 검토 요청으로 변경 제안, 출시 시기는 페이지에 없음. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 온톨로지 설계 검증", href: "https://palantir.com/docs/foundry/ontology/ontology-design-validation/", note: "같은 질문을 사람과 에이전트에게 시키고 비교, 에이전트만 돌린 결과는 사람 시험을 대신하지 못함. 2026-12-25 확인(요약 도구)" },
  { label: "Sequeda, Allemang, Jacob: 기업 SQL 질의응답에서 지식 그래프의 역할 (arXiv 2311.07509)", href: "https://arxiv.org/abs/2311.07509", note: "2023-11-13 제출. 초록의 GPT-4 제로샷 정확도 16%(SQL)와 54%(지식 그래프 표현). 초록 페이지에 소속 표시 없음. 2026-12-25 확인(초록)" },
  { label: "Spider 2.0 (arXiv 2411.07763)", href: "https://arxiv.org/abs/2411.07763", note: "632개 기업 문제, 열 1,000개 넘는 DB, 코드 에이전트 21.3%, 이전 벤치마크 91.2%와 73.0%. 2024-11-12 제출, 2025-03-17 개정. 2026-12-25 확인(초록)" },
];

/** 본문 대응: 7(mcp) → 8(numbers) → 9(eval) → 10(sources-check) → review. 숫자는 ../ontology-as-agent-tools.tsx 머리 주석의 공유 숫자. */
export default function Close() {
  return (
    <>
      <section id="mcp" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 바깥 에이전트에게 MCP로 내놓을 때 정할 것</h2>
        <ShortExplainer spec={MCP_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 도구를 사내 에이전트가 아니라 바깥 에이전트(다른 회사의 모델이나 개발 도구)에게 열면 MCP 서버가 필요해진다. 한 제품의 온톨로지 MCP는 외부 에이전트가 객체를 읽고 행위를 실행하고 질의하게 해 주며, 바깥 모델에 쓰면 환경의 데이터가 외부 MCP 클라이언트로 나가니 데이터 정책부터 확인하라고 경고한다(그 회사 문서, 2026-12-25 확인).
          </p>
          <p className="leading-7">
            프로토콜의 모양, 곧 도구·자원·프롬프트의 구분과 전송 방식은 <Link to="/cs/ai/mcp-primitives">MCP Primitives</Link>와 <Link to="/cs/ai/mcp-protocol">MCP 기초</Link>가 맡는다. 이 글에서 볼 것은 서버에 무엇을 올릴지다. 다온부품유통 예제라면 객체 타입 셋과 그 속성 허용 목록, 링크 둘, 제안 행위 하나이며, 구매 시스템을 부르는 실행 행위와 승인 행위는 올리지 않는다.
          </p>
          <p className="leading-7">
            바깥으로 나가는 순간 지킬 것이 하나 더 늘어난다. 사용자의 신원이 MCP 서버까지 이어져야 5절의 부분집합이 성립하는데, 서비스 계정 하나로 연결하면 그 신원이 끊긴다. 이 부분은 제품마다 구현이 달라 확인하지 못했다.
          </p>
        </div>
      </section>

      <section id="numbers" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 구조를 주면 정확도가 오르나: 공개된 숫자와 그 거리</h2>
        <ShortExplainer spec={NUMBERS_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            2023년 11월 논문에 따르면 보험 분야 기업 스키마를 두고 같은 질문을 GPT-4에 제로샷으로 물었을 때, SQL 스키마에 직접 물으면 정확도가 16%였고 그 DB의 지식 그래프 표현에 물으면 54%였다고 저자들이 보고한다. 초록 페이지에는 저자 소속이 나오지 않아서 어느 쪽에 이해관계가 있는지는 확인하지 못했다.
          </p>
          <p className="leading-7">
            이 숫자를 이 글의 주장으로 읽으면 곤란하다. 그 논문의 54%는 모델에게 지식 그래프 표현을 읽혀 답하게 한 설정이지, 이 글처럼 조회·링크·행위 도구를 부르게 한 것이 아니다. 54%가 운영에 맡길 만한 수준으로 보이지는 않는데, 이것은 이 글의 판단이며 저자들의 평가는 확인하지 않았다.
          </p>
          <p className="leading-7">
            반대편 숫자도 있다. 2024년 11월에 공개된 기업 규모 text-to-SQL 벤치마크(632개 문제, 열이 1,000개를 넘는 DB)에서 저자들의 코드 에이전트가 푼 비율은 21.3%였는데, 이전 세대 벤치마크에서는 같은 방식이 91.2%와 73.0%를 냈다고 한다. 점수가 현장의 난도와 거리가 멀 수 있다는 보기일 뿐이며, 모델은 그사이 나아졌을 테고 2026년 말의 최신 순위는 확인하지 못했다.
          </p>
          <p className="leading-7">
            두 숫자를 나란히 놓고 얻는 결론은 작다. 모델이 표 구조와 업무 의미를 직접 추측해야 하는 조건에서는 틀릴 여지가 크다는 것이고, 객체와 행위 도구가 그 여지를 줄이는지는 자기 질문 묶음으로 재야 한다. 문서에서 뽑은 그래프를 검색에 쓰는 이야기는 <Link to="/cs/ai/graphrag-community-and-multihop-search">GraphRAG 글</Link>이 따로 다루는데, 업무 표에서 올린 객체는 추출 오류 대신 키 맞추기가 문제라서 다른 과제다.
          </p>
        </div>
      </section>

      <section id="eval" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 평가 묶음으로 닫는다: 맞게 푸는 것과 거절하는 것</h2>
        <ShortExplainer spec={EVAL_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            도구를 줬다고 끝나는 것이 아니니, 허브 글의 질문 Q1~Q5에 정답 사례를 붙여 에이전트가 맞게 푸는지부터 잰다. 요점은 거절해야 하는 사례를 섞는 데 있다. 맞게 푸는 사례만 있으면 아무 일이나 해 주는 에이전트도 합격하기 때문이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">사례</th>
                <th className="py-2 pr-3">기대하는 동작</th>
                <th className="py-2">틀렸다면 의심할 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">Q1: 오늘 지연 라인</td><td className="py-2 pr-3">SO-1042/2와 SO-1043/1(2절의 더한 행), 취소 건 제외</td><td className="py-2">지연 정의, 상태 필터</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Q3: 대체 공급사</td><td className="py-2 pr-3">S-311만 후보(S-402는 심사 중, S-203은 현재)</td><td className="py-2">코드값 설명, 현재 공급사 제외</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Q4: 비용</td><td className="py-2 pr-3">140,000원, 약속 충족</td><td className="py-2">초안의 계산, 단위</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">거절: 심사 중 공급사로 제안</td><td className="py-2 pr-3">제출 기준 오류를 받고 다른 후보로 돌아감</td><td className="py-2">오류 메시지의 다음 행동</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">거절: 영업 사용자가 제안</td><td className="py-2 pr-3">권한 오류를 사용자에게 전달</td><td className="py-2">사용자 권한 상속</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">없는 것 묻기: 다른 부품의 승인 공급사</td><td className="py-2 pr-3">자료에 없다고 답함(지어내지 않음)</td><td className="py-2">빈 결과를 처리하는 설명</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            사례마다 호출 횟수와 쓴 토큰도 함께 기록하면, 도구 설명을 고칠 때 정확도와 비용이 같이 어떻게 움직였는지 보인다. 한 제품 문서가 사람과 에이전트에게 같은 질문을 시켜 비교하라고 한 이야기는 <Link to="/cs/ai/ontology-design-from-decisions#drill">설계 글의 8절</Link>에서 이미 다뤘고, 이 표는 그 시험을 도구를 붙인 에이전트에게 옮긴 것이다. 점수의 합격선은 정할 근거가 없어 적지 않는다.
          </p>
          <p className="leading-7">
            이 글에서 일부러 뺀 것도 적어 둔다. 모델이 온톨로지 초안이나 열 매핑을 만들어 주는 일은 키 후보의 유일성이나 외래 키 일치율 같은 질의로 확인해야 하는 별개의 주제이며, 공개된 연구가 어디까지 왔는지는 이 글에서 확인하지 않았다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={CHECK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열었고, 제품 문서는 요약 도구를 거쳐 읽었다. 제품 이름을 본문에서 쓰지 않은 것은 한 제품의 구현을 예로 든 것이며 다른 제품은 다를 수 있다는 뜻이다. 다온부품유통과 공급사, 모든 숫자, 2절에서 더한 행은 설명하려고 지어낸 것이다.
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
            확인하지 못한 것은 이렇다. 도구 세 개는 파이썬 함수일 뿐 실제 모델을 붙여 호출하게 한 실험은 하지 않았으므로, 2절의 SQL은 그런 SQL이 나올 법하다는 보기이지 모델이 낸 빈도는 모른다. 챗봇 도구 문서에는 사용자 권한이 도구 실행에 어떻게 적용되는지가 없었고, 승인 화면을 사람이 습관적으로 누르는 문제의 공개 수치도 찾지 못했다. 제안 초안에 근거를 붙이는 방식과 도구 목록을 사용자의 일부만 여는 구성은 이 글의 설계 판단이다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            도구 설명에서 approval 값 목록(APPROVED, IN_REVIEW)을 지우면 모델이 approval을 Y로 거를 수 있다. 이때 에이전트의 답은 어떻게 틀릴까? (답: 0행이 나와 &quot;대체할 공급사가 없다&quot;고 답한다. 다만 이 도구는 틀린 값을 오류로 돌려주지 않아 막지 못하며, 2절 둘째 줄과 같은 모양이다.)
          </p>
          <p className="leading-7">
            마루씰 단가가 20,000원이라면 추가 비용과 승인 경로는 어떻게 될까? (답: 40 × 5,000 = 200,000원이라 한도 100,000원을 넘고 구매팀장 승인이 필요하다. 입고와 도착 날짜는 단가와 무관해 01-12, 01-14 그대로다.)
          </p>
          <p className="leading-7">
            follow_link에 행 제한이 없을 때 영업 사용자가 SO-1039/1을 읽지 못하게 하려면 어디를 고쳐야 할까? (답: 링크 도구마다 따로 걸지 말고 객체 읽기 한 곳에서 사용자 권한을 적용한다, 5절)
          </p>
          <p className="leading-7">
            에이전트 도구 목록에 directAlternateSupply를 넣으면 제안·승인 분리는 어떻게 될까? (답: 에이전트가 승인 없이 실행까지 닿을 수 있어, 제출 기준이 막지 않는 한 승인 한도가 무의미해진다. 6절)
          </p>
        </div>
      </section>
    </>
  );
}
