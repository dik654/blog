import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_SOURCES } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "Reflections on Palantir (전직 현장 엔지니어 1인칭, 2024-10)", href: "https://nabeelqu.substack.com/p/reflections-on-palantir", note: "2026-12-25 확인. 공장 상주 주 4일, 8~12주 시범을 접근에 쓴 일화, 보안 기능으로 접근 협상, 컨설팅이라는 평가" },
  { label: "The Great Data Integration Schlep (2016~2017 근무 필자 1인칭)", href: "https://sarahconstantin.substack.com/p/the-great-data-integration-schlep", note: "2026-12-25 확인. 판매 전 보안실, 위·아래에서 중간을 조이는 순서, 협상 수고가 양에 비례" },
  { label: "How Forward Deployed Engineering is done (AI Engineer 2026 강연 요약 페이지)", href: "https://ai.engineer/talks/1OMHGsUZiqA-forward-deployed-engineering-is-done-kepler", note: "2026-12-25 확인. 47쪽 요구서와 월요일 질문, 뷰어, 용어 넷, 1970년 사고. 강연 영상은 보지 못했고 수치는 강연자의 회상" },
  { label: "Your FDE Is a Discovery Channel (FDE Hub 기고, 2026-08-25)", href: "https://fdehub.substack.com/p/your-fde-is-a-discovery-channel-not", note: "2026-12-25 확인. 제품 관리자 시점의 1인칭, 은행 인수 시험 한 시간, 버릴 검증, 양방향 통로" },
  { label: "What FDEs Actually Do All Week (FDE Hub, 2025-12)", href: "https://fdehub.substack.com/p/what-fdes-actually-do-all-week", note: "2026-12-25 확인. 고객 열 곳 병렬, 80% 완료의 뜻, 회의 50%" },
  { label: "A Field Guide to Rapidly Improving AI Products (Hamel Husain)", href: "https://hamel.dev/blog/posts/field-guide/", note: "2026-12-25 확인. 대화 읽기, 날짜 처리 66%에서 33→95% 사례(고객사 사례에 대한 자문가의 서술)" },
  { label: "OpenAI FDE 사례의 2차 요약 (ZenML LLMOps database)", href: "https://www.zenml.io/llmops-database/forward-deployed-engineering-bringing-enterprise-llm-applications-to-production", note: "2026-12-25 확인. 회사 쪽 발언의 요약이며 원 대담의 자막은 열지 못함" },
  { label: "The Next Web 인터뷰 기사 (2026)", href: "https://thenextweb.com/news/openai-colin-jarvis-enterprise-ai-deployment-fde-humanx", note: "2026-12-25 확인. 첫 방문 이틀, 경영진에게 AI를 빼고 지렛대를 묻는다는 회사 쪽 설명" },
  { label: "The Register, 운영 DB 삭제 사건 (2026-04-27)", href: "https://www.theregister.com/5224442", note: "2026-12-25 확인. 창업자 게시글과 인프라 업체 입장 인용. 원 게시글은 열지 못함" },
  { label: "BuzzFeed News, NYPD와 Palantir의 반출 분쟁 (2017-06)", href: "https://www.buzzfeednews.com/article/williamalden/theres-a-fight-brewing-between-the-nypd-and-silicon-valley", note: "2026-12-25 확인. 익명 관계자 3명, 양쪽 입장 포함, 이후 결말은 기사에 없음" },
  { label: "Reliability Engineering for Air-gapped systems (Alex Ewerlöf, 2026-04)", href: "https://blog.alexewerlof.com/p/reliability-engineering-for-air-gapped", note: "2026-12-25 확인. 설계 논의, 구현 결과는 글에 없음" },
  { label: "InformationWeek, vendor engineers 경계 (2026-11)", href: "https://www.informationweek.com/it-strategy/the-boundaries-cios-need-before-vendor-engineers-move-in", note: "2026-12-25 확인. Gartner 분석가 인용(인계 기준, 연장 비판, 2028 예측)" },
  { label: "So You Want to Hire a Forward Deployed Engineer (First Round Review, 2026-02)", href: "https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/", note: "2026-12-25 확인. 한 회사 임원의 범위 확대에 대한 회상(회사 쪽 주장)" },
  { label: "딴생각하는 현장 장교 (개인 블로그 1인칭)", href: "https://bazylhorsey.github.io/writing/distracted-forward-deployed-officer/", note: "2026-12-25 확인. 모든 요청에 예, 가동 책임, 소진. 수치 90%는 필자의 말" },
];

/** 본문 대응: sources-check(확인한 것과 못한 것) → prediction-questions. */
export default function Check() {
  return (
    <>
      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={HEAD_SOURCES} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 글은 2026-12-25에 직접 열어 본문을 읽었다. 다온부품유통, 구매팀장, 서 대리와 도 대리, 건수와 일치율과 승인율, 모든 날짜와 기간은 지어낸 것이라 실측이 아니다. 열 장면도 서로 다른 회사의 사건을 한 예제에 모은 구성이라, 한 프로젝트에서 모두 일어난 일로 읽으면 안 된다.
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
            열지 못한 것도 있다. 강연의 원 영상과 대담의 자막, 창업자의 원 게시글은 보지 못했고, 한 회사 블로그의 요청 범위 일화는 요약으로만 읽어 쓰지 않았다. 한국어 1인칭 현장 회고와 한국 망 분리 환경의 경험담은 찾지 못해 이 글은 전부 해외 사례에 기댄 셈이다. 위 글들은 대부분 한 사람의 경험이거나 회사 쪽 주장이라 일반 법칙으로 읽지 않았고, 같은 직무라도 회사마다 일이 다르다는 점은 <Link to="/cs/ai/forward-deployed-engineering-role">직무 글</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            코드 두 조각(품번 정규화와 규칙 검사)은 표준 라이브러리만 쓴 파이썬으로 실제 실행해 출력을 확인했다. 운영 시스템과 이어 본 것은 아니며, 제품 이름은 쓰지 않았다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            발주 1,200건 중 1,092건이 맞았다면 남은 비율과 건수는? (답: 108건, 9.0%, 4절)
          </p>
          <p className="leading-7">
            입고 예정일이 9999-12-31인 발주 72건을 그대로 약속 납기와 비교하면 몇 건이 지연으로 나올까? (답: 72건 전부, 4절)
          </p>
          <p className="leading-7">
            정답 사례 60건 중 22건이 틀렸고 유형 하나(5건)를 코드로 풀었다면 정답률은 63.3%에서 얼마가 될까? (답: 71.7%, 5절)
          </p>
          <p className="leading-7">
            제안 29건 중 9건이 승인됐다면 승인율은? 33건 중 24건이 승인된 다음 주와의 차이는? (답: 31.0%와 72.7%, 6절)
          </p>
          <p className="leading-7">
            SO-1042/2의 대체 발주가 마루씰 40개이면 추가 비용은? (답: 40 × (18,500 − 15,000) = 140,000원, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
