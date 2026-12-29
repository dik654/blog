import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_CRITIQUE, HEAD_SOURCES } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 모두 2026-12-25에 직접 열어 확인한 주소. 본문은 이 목록의 내용만 사실로 쓴다. */
const SOURCES = [
  { label: "Palantir 채용 게시판 원문 데이터(공고 315건, 팀 분류 Dev·Delta·Echo)", href: "https://api.lever.co/v0/postings/palantir?mode=json", note: "팀별 공고 수 직접 집계, Forward Deployed AI Engineer 본문" },
  { label: "OpenAI 채용 게시판 원문 데이터(Forward Deployed Engineer 더블린)", href: "https://api.ashbyhq.com/posting-api/job-board/openai", note: "2026-11-23 게시, 책임과 성공 척도 문구" },
  { label: "Anthropic 채용 페이지(Forward Deployed Engineer)", href: "https://job-boards.greenhouse.io/anthropic/jobs/5302966008", note: "책임 목록" },
  { label: "나빌 쿠레시, Reflections on Palantir (2024-10)", href: "https://nabeelqu.co/reflections-on-palantir", note: "본 사이트는 접속 확인 화면이 떠서 보관 사본으로 읽음. 한 사람의 경험" },
  { label: "맥그루 대담(2025-09, 제3자가 올린 받아쓰기 대본)", href: "https://rosetta.to/u/ycombinator/the-fde-playbook-for-ai-startups-with-bob-mcgrew", note: "자동 받아쓰기라 고유명사 오인식이 있음. 자갈길 비유, 에코·델타, 온톨로지 설명" },
  { label: "비누 가네시 강연 요약(AI Engineer)", href: "https://ai.engineer/talks/1OMHGsUZiqA-forward-deployed-engineering-is-done-kepler", note: "강연 영상이 아니라 요약 페이지. 47쪽 요구서와 슬랙 알림 일화" },
  { label: "가네시, The Rise of the Forward Deployed Engineer (Latent Space, 2026-09-12)", href: "https://latent.space/p/forward-deployed-engineer-best-practices", note: "명사와 동사, 같은 대상의 네 이름. 1인칭 글" },
  { label: "테드 마브리, Sorry, that isn't an FDE (2024-09)", href: "https://tedmabrey.substack.com/p/sorry-that-isnt-an-fde", note: "Palantir 임원의 글. 회사 쪽 설명" },
  { label: "마티 케이건, Forward Deployed Engineers (SVPG, 2025-09)", href: "https://www.svpg.com/forward-deployed-engineers/", note: "컨설턴트와의 구분, 맞춤 해법이 쌓이는 위험" },
  { label: "게르게이 오로스, What are Forward Deployed Engineers (2025-08, 2026 갱신 포함)", href: "https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers", note: "솔루션 아키텍트와의 차이, 2026 갱신부의 후퇴한 평가" },
  { label: "오로스, Is the FDE role becoming less desirable? (2026-03)", href: "https://newsletter.pragmaticengineer.com/p/is-the-fde-role-becoming-less-desirable", note: "기대와 다른 일을 맡은 한 사람의 사례. WSJ·Indeed 수치는 재인용" },
  { label: "KDnuggets, Forward Deployed Engineer: AI's Hottest New Career, or Consulting With a Better Title? (2026-10)", href: "https://kdnuggets.com/forward-deployed-engineer-ais-hottest-new-career-or-consulting-with-a-better-title", note: "증가율, 비교표, 투자 보도. 모두 2차 정리" },
  { label: "a16z, Trading Margin for Moat (2025-06)", href: "https://a16z.com/services-led-growth/", note: "투자사의 주장. 이익률 수치 포함" },
  { label: "Vannevar Labs, Forward Deployed Engineering (2024-08)", href: "https://vannevarlabs.com/blog/2024/08/29/forward-deployed-engineering", note: "회사가 자기 프로그램을 설명한 글. 시제품 14개" },
  { label: "PostHog, What most FDE teams get wrong (2026-12-10)", href: "https://posthog.com/blog/what-fde-teams-get-wrong", note: "회사 블로그 1인칭. 질문에서 제품 수정까지" },
  { label: "FDE Hub, State of FDE 2026: The Survey Results (2026-10)", href: "https://fdehub.substack.com/p/state-of-fde-2026-the-survey-results", note: "응답 24명. 저자도 작은 표본이라 밝힘" },
  { label: "CIO, Stop sending me engineers (2026-10-13, 기고)", href: "https://cio.com/article/4233864/stop-sending-me-engineers-what-openai-anthropic-and-microsoft-misread-about-enterprise-ai.html", note: "고객 쪽 필자의 의견. 자기 회사에서 쓴 방법의 성공을 서술" },
];

/** 본문 대응: 6(critique) → 7(sources-check) → review(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="critique" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이름만 바꾼 컨설팅인가: 비판과 반례</h2>
        <ShortExplainer spec={HEAD_CRITIQUE} />
        <div className={PROSE}>
          <p className="leading-7">
            칭찬만 모아서는 직무가 보이지 않으니 반대쪽 목소리도 같이 읽자. 가장 날카로운 지적은 선이 끊긴 경우를 겨눈다. 케이건은 FDE만 있으면 유지하고 개선해야 할 크고 맞춤형인 해법이 수천 개 쌓인다고 경고하고, 그것을 막는 것이 현장이 만든 것을 일반화하는 플랫폼 제품팀이라고 말한다.
          </p>
          <p className="leading-7">
            오로스가 2026-03에 소개한 한 엔지니어는 "전형적인 IT 서비스의 마음가짐"이라 소프트웨어 개발은 하지 않고 프로젝트 리드 역할을 맡게 되어 4주 만에 그만뒀다고 전한다(한 사람의 전언이다).
          </p>
          <p className="leading-7">
            고객 쪽에서 쓴 글도 있다. CIO 매체에 실린 기업 쪽 필자의 기고(2026-10)는 공급사가 보낸 엔지니어가 모델은 잘 알아도 자기 회사의 재고와 현금 사이의 맞교환은 모른다고 쓰고, 그래서 일이 끝난 뒤 고객이 다음 문제를 스스로 더 잘 찾게 되었는지를 판정 질문으로 삼는다.
          </p>
          <p className="leading-7">
            엔지니어가 떠나면 일하는 흐름만 남고 그것을 다시 고칠 힘은 남지 않는다면 "제공"이지 "확산"이 아니라는 것이다. 그의 처방은 "현장 엔지니어를 더 보내는 대신 업무를 아는 사람을 AI 쪽에 배치하라"다. 필자가 자기 회사에서 쓴 방법이 성공했다는 서술이므로 하나의 의견으로 읽는다.
          </p>
          <p className="leading-7">
            일하는 사람 쪽의 숫자도 있다. 앞의 24명 설문에서 자기가 만든 시스템이 인계 뒤에도 자기 일로 남는다고 답한 사람이 7명, 한 주의 10% 넘게를 납품한 시스템을 돌리는 데 쓴다는 사람이 12명, 2년 뒤에도 같은 일을 하고 있을 것 같다는 사람은 4명이었다. 직무가 소진되기 쉽다는 쪽의 증거로 읽히지만 표본이 24명뿐이라는 한계를 같이 적어 둔다.
          </p>
          <p className="leading-7">
            이 직무가 제대로 돌아가는지는 일하는 사람이 스스로 물어볼 수 있다. 이번 주에 고객에게 맞춘 것 가운데 다음 고객에게도 쓰일 것을 한 문단으로 제품 쪽에 올렸는가, 내가 빠져도 고객이 변경을 혼자 배포할 수 있는가, 고객의 결정이 실제로 바뀌었는가. 앞의 구분선 세 개를 일하는 쪽에서 되짚은 질문들인데, 세 번째까지 "아니오"가 나오면 그 일은 이름이 무엇이든 시간을 파는 일에 가깝다(이 글을 쓴 사람의 정리다).
          </p>
          <p className="leading-7">
            이 직무가 실제로 문제를 어떻게 풀었는지는 <Link to="/cs/ai/forward-deployed-field-cases">현장 사례집</Link>에서, 일정으로 보는 모습은 <Link to="/cs/ai/field-project-twelve-weeks">12주 글</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={HEAD_SOURCES} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 주소는 2026-12-25에 직접 열어 확인했다. 다온부품유통의 회사·인물·날짜·수량·단가는 모두 지어낸 것이며, 실제 사례에 근거한 부분과는 본문에서 구분해 적었다.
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
            확인하지 못한 것도 적어 둔다. Palantir 공식 블로그의 직무 설명 글 두 편은 403으로 열리지 않았고, 증가율의 원 보도(구인 사이트와 경제지 분석), 2026년 대형 조직 발표들의 원 발표문, 강연 영상 원문은 열지 못해 2차 정리를 거친 값이다.
          </p>
          <p className="leading-7">
            이 직무 이름을 단 구축 보조 에이전트가 문서화되었다는 이야기는 이 글에서 확인하지 않아 쓰지 않았다. 인용한 숫자는 회사나 당사자의 주장이 많고, 어느 하나도 이 직무의 평균적인 모습을 뜻하지 않는다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            다온부품유통에서 발주 7731의 입고 예정이 1월 28일이고 출하에 2일이 걸린다면 SO-1042의 두 번째 줄은 며칠 늦을까? (답: 1월 30일 도착이라 15일, 1절)
          </p>
          <p className="leading-7">
            마루씰 대신 단가 21,000원에 리드타임 5일인 해오름부품이 승인되어 있다면 도착일과 40개의 추가 비용은 어떻게 될까? (답: 1월 5일 + 5일 + 2일 = 1월 12일 도착이고 40 × (21,000 − 15,000) = 240,000원이다. 해오름부품이 승인되었다는 것은 이 문제에서만 둔 가정이고, 계산 순서는 1절과 같다)
          </p>
          <p className="leading-7">
            현장 엔지니어가 만든 임시 해결이 제품팀에 넘어가지 않으면 무엇이 쌓일까? (답: 고객마다 따로 만든 맞춤 해법과 그 유지 부담, 6절)
          </p>
          <p className="leading-7">
            '5,230% 높다'는 말을 배수로 바꾸면 몇 배일까? (답: 1 + 52.3 = 53.3배, 8절)
          </p>
          <p className="leading-7">
            운영 코드를 쓰는 17명 가운데 9명이 고객 전용에 남는다고 답했다면 비율은 얼마이고 그 해석의 한계는 무엇일까? (답: 9 ÷ 17 = 52.9%, 응답 한 명이 약 6%p이고 표본이 작아 순위만 보는 데 쓴다, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
