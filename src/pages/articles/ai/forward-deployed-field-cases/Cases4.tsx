import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_WEEK, HEAD_PATTERNS, HEAD_SOURCES } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 2026-12-25에 직접 열어 읽은 주소. 본문의 사실은 이 목록에서만 가져왔다. */
const SOURCES = [
  { label: "FDE Hub 게스트 글, Your FDE Is a Discovery Channel, Not a Support Function (2026-08-25)", href: "https://fdehub.substack.com/p/your-fde-is-a-discovery-channel-not", note: "제품 쪽 PM의 회고. 현장 엔지니어 본인의 글 아님" },
  { label: "나빌 쿠레시, Reflections on Palantir (2024-10)", href: "https://nabeelqu.co/reflections-on-palantir", note: "본 사이트는 접속 확인 화면이 떠 보관 사본으로 읽음" },
  { label: "DEV Community, Lessons From Building an Internal AI Tool Nobody Used (2026-01-30)", href: "https://dev.to/leena_malhotra/lessons-from-building-an-internal-ai-tool-nobody-used-31dh", note: "신원 미확인 개인 글. 글 안에서 기간 서술이 엇갈림" },
  { label: "사라 콘스탄틴, The Great Data Integration Schlep (2024-09-13)", href: "https://sarahconstantin.substack.com/p/the-great-data-integration-schlep", note: "당사자 1인칭. 일부는 전언이라고 본인이 밝힘" },
  { label: "비누 가네시, The Rise of the Forward Deployed Engineer (Latent Space, 2026-09-12)", href: "https://latent.space/p/forward-deployed-engineer-best-practices", note: "당사자 1인칭. 숫자는 본인 기억" },
  { label: "AI Engineer 강연 요약 페이지(가네시)", href: "https://ai.engineer/talks/1OMHGsUZiqA-forward-deployed-engineering-is-done-kepler", note: "강연 영상이 아니라 요약 페이지. 숫자 합이 맞지 않는다는 요약자의 지적 포함" },
  { label: "Bazyl Horsey, The Distracted Forward Deployed Officer", href: "https://bazylhorsey.github.io/writing/distracted-forward-deployed-officer/", note: "당사자 1인칭. 색 모래와 가동 책임" },
  { label: "FDE Hub, What FDEs Actually Do All Week (2025-12-09)", href: "https://fdehub.substack.com/p/what-fdes-actually-do-all-week", note: "당사자 1인칭. 고객 열 곳 병렬 주" },
  { label: "LinkedIn Engineering, Musings on building a Generative AI product (2024-04-25)", href: "https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product", note: "제품팀 회고" },
  { label: "하멜 후세인, A Field Guide to Rapidly Improving AI Products (2025-03-24)", href: "https://hamel.dev/blog/posts/field-guide/", note: "자문가가 고객 사례를 서술" },
  { label: "The Register, Cursor-Opus agent snuffs out startup's production database (2026-04-27)", href: "https://www.theregister.com/5224442", note: "2차 보도. 당사자 글과 업체 해명 재인용" },
  { label: "CBC News, Air Canada found liable for chatbot's bad advice (2024-02-15)", href: "https://www.cbc.ca/news/canada/british-columbia/air-canada-chatbot-lawsuit-1.7116416", note: "2차 보도. 판정문 원문은 열지 못함" },
  { label: "BuzzFeed News, Inside Palantir, Silicon Valley's Most Secretive Company (2016-05)", href: "https://www.buzzfeednews.com/article/williamalden/inside-palantir-silicon-valleys-most-secretive-company", note: "2차 보도. 유출된 내부 자료 기반" },
  { label: "BuzzFeed News, There's A Fight Brewing Between The NYPD And Silicon Valley's Palantir (2017-06-28)", href: "https://www.buzzfeednews.com/article/williamalden/theres-a-fight-brewing-between-the-nypd-and-silicon-valley", note: "2차 보도. 한쪽 주장과 업체 반론" },
  { label: "알렉스 에베를뢰프, Reliability Engineering for Air-Gapped Systems (2026-04-03)", href: "https://blog.alexewerlof.com/p/reliability-engineering-for-air-gapped", note: "자문가의 워크숍 정리. 구현 결과 없음" },
  { label: "PostHog, What most FDE teams get wrong (2026-12-10)", href: "https://posthog.com/blog/what-fde-teams-get-wrong", note: "회사 블로그 1인칭" },
  { label: "Vannevar Labs, Forward Deployed Engineering (2024-08)", href: "https://vannevarlabs.com/blog/2024/08/29/forward-deployed-engineering", note: "회사가 자기 프로그램을 설명한 글" },
  { label: "FDE Hub, State of FDE 2026: The Survey Results (2026-10-27)", href: "https://fdehub.substack.com/p/state-of-fde-2026-the-survey-results", note: "응답 24명" },
];

/** 본문 대응: 6(week) → 7(patterns) → 7(sources-check) → review(prediction-questions). */
export default function Cases4() {
  return (
    <>
      <section id="week" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 한 주는 이렇게 생겼다</h2>
        <ShortExplainer spec={HEAD_WEEK} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞 장면들이 사건이라면 한 주는 사건 사이의 시간이다. 밀로스 만디치가 2025-12에 쓴 한 주는 고객 열 곳, 50시간이다. 월요일 아침에 동료 현장 엔지니어들과 고객 전달 책임자가 1시간 동안 모든 고객을 훑으며 우선순위를 정하고, 그 뒤로는 상태 점검 통화와 아직 계약 전인 고객과의 범위 통화가 이어져 저녁 6시가 되도록 코드를 한 줄도 못 쓴 날이 많다고 한다.
          </p>
          <p className="leading-7">
            화요일과 목요일은 4시간짜리 집중 시간으로 지키려 하지만 고객 하나가 급해지면 쉽게 깨진다. 회의 사이 30~60분은 지시문을 조정하거나 시험 결과를 보거나 답장을 쓰는 작은 일의 자리이고, 그 주에는 외부 클라우드 사업자의 장애로 반나절이 대응에 사라졌다. 고객마다 다른 메신저 작업 공간 수십 개에 로그인해 있고, 대화 상대는 대부분 개발자가 아니라 운영 관리자와 부서장이라 시스템 접근이나 연동이 필요할 때만 기술자를 만난다고 한다.
          </p>
          <p className="leading-7">
            같은 설명을 되풀이하다 못해 그는 모든 고객에게 주는 안내서를 만들었다. 받아야 할 데이터와 소통 방식, 시험하고 의견을 주는 방법, 업무 규칙(SOP)을 넘기는 방법을 적어 코드를 쓰기 전에 기대를 맞추는 문서다. 금요일은 사내 회고와 제품팀과의 의견 나누기에 쓰고, 전체로는 회의 50%에 만들기 50%라고 본인이 어림한다.
          </p>
          <p className="leading-7">
            이 모양은 일하는 방식에 따라 크게 다르다. 저자도 큰 회사의 현장 엔지니어는 한두 고객에 깊게 들어가고 자기는 여러 고객을 병렬로 맡는 다른 판이라고 밝히며, 댓글에서는 한 독자가 이쯤이면 엔지니어보다 손을 쓰는 엔지니어링 관리자에 가깝다고 지적했다. 앞 글에서 본 24명 설문에서도 한 주의 80%가 발견이라는 네 사람은 모두 운영 코드를 쓰지 않았고 80%가 구축이라는 네 사람은 모두 썼다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 직무를 한 프로젝트의 달력으로 풀어 보고 싶다면 <Link to="/cs/ai/field-project-twelve-weeks">12주 글</Link>이 이어진다. 위의 한 주는 그 가운데 한 주를 다른 방향에서 본 것이다.
          </p>
        </div>
      </section>

      <section id="patterns" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 반복해서 나온 해결과 엇갈린 판단</h2>
        <ShortExplainer spec={HEAD_PATTERNS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            장면을 한꺼번에 놓고 보면 문제는 달라도 해결의 모양이 비슷하게 거듭된다. 아래 표는 이 글에 실은 장면만 근거로 했고 실제로 읽은 만큼만 담았다. 장면이 한두 개뿐인 칸은 반복이라 부르기엔 약하니 방향으로만 읽는다.
          </p>
          <p className="leading-7">
            판단이 엇갈리는 곳도 분명하다. 현장에서 만든 것을 일반화할지를 두고 쿠레시는 조립 라인 장면에서 걱정하지 않았다고 하고, 첫 장면과 Vannevar 쪽은 매번 제품화 여부를 가늠한다고 하며, 가네시의 Phoenix는 현장 없이 만든 일반 설계가 실데이터에서 깨진 예다. 고객 한 곳에 깊게 들어갈지 여럿을 병렬로 맡을지는 쿠레시의 1년 상주와 만디치의 열 곳이 반대편에 있다.
          </p>
          <p className="leading-7">
            가동 책임을 어디까지 질지도 갈린다. Horsey는 원인이 고객 현장의 전원과 망이어도 책임은 전부 졌고, 폐쇄망 자문가는 운영자가 혼자 진단하도록 도구와 함께 넘기는 쪽을 택했다. 요구서에 없는 것을 먼저 만들어 보이는 일은 Vannevar에서 48시간짜리 성공이었고 석 달짜리 AI 코드 리뷰 도구에서는 실패였는데, 둘의 차이는 기간(이틀과 석 달)과 사용자를 직접 관찰했는지였다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">막힌 곳</th>
                <th className="py-2 pr-3">반복해서 나온 해결</th>
                <th className="py-2">근거 장면</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">요청과 필요가 다름</td>
                <td className="py-2 pr-3">쓰는 사람 옆에서 일을 보고 결정 하나로 좁힘</td>
                <td className="py-2">조립 라인, 앞 글의 늦는 트럭, 석 달 걸린 도구(반례)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">접근이 안 열림</td>
                <td className="py-2 pr-3">위와 아래를 같이 움직이고, 접근을 요청하는 쪽이 보안 기능을 들고 감</td>
                <td className="py-2">파일럿 8~12주, 초보안실과 위아래 협공</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">데이터가 설명과 다름</td>
                <td className="py-2 pr-3">앞단에서 검증하고 보고서로 보임, 기계를 아는 사람에게 묻고, 없으면 만듦</td>
                <td className="py-2">은행 시험, Phoenix, 같은 값 두 열, 색 모래</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">쓰지 않는 사람</td>
                <td className="py-2 pr-3">설득하지 않고 옆에서 일하는 모습을 보고 빠진 것을 채움</td>
                <td className="py-2">Parquet 뷰어, 위험 점수(해결 기록 없음)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">운영에서 깨짐</td>
                <td className="py-2 pr-3">예외 유형 수로 진척을 재고, 권한과 삭제와 백업 위치를 운영 기준으로 봄</td>
                <td className="py-2">보험사 80%, LinkedIn, 9초, 챗봇</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">평가 기준이 없음</td>
                <td className="py-2 pr-3">기록을 읽고 실패 유형에서 시험을 만듦</td>
                <td className="py-2">대화 수십 건 읽기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">현장과 제품 사이</td>
                <td className="py-2 pr-3">한 문단으로 올리고, 횟수나 기한으로 올릴지 정함</td>
                <td className="py-2">은행 시험, 세 번째 규칙, 6개월 기한, 질문에서 제품 수정까지</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">나갈 때</td>
                <td className="py-2 pr-3">쌓인 것의 반출 형식을 계약에 적고, 운영자가 혼자 진단하게 도구를 넘김</td>
                <td className="py-2">경찰청 분쟁, 폐쇄망 워크숍, 인계 보고서</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={HEAD_SOURCES} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 주소는 2026-12-25에 직접 열어 읽은 것이다. 장면마다 출처의 성격을 밝혔고 문장은 옮기지 않고 요약했으며 숫자는 출처가 말한 그대로다. 다온부품유통의 숫자는 지어낸 것이라 실제 사례의 모양만 빌렸다고 본문에 적었다.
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
            이 글이 말하지 못하는 것도 있다. 현장 엔지니어가 떠난 뒤 시스템이 무너진 과정을 당사자가 쓴 글은 찾지 못했고, 고객 쪽 담당자가 바뀐 뒤의 일을 다룬 사례도 못 찾았다. 한국어로 쓴 현장 회고와 한국의 망 분리 환경에서 모델을 들여온 경험담은 이번 검색에서 나오지 않았고, 실수로 고객 운영을 멈춘 현장 엔지니어의 1인칭은 가네시의 Phoenix 하나가 전부다.
          </p>
          <p className="leading-7">
            싣지 않은 것도 밝혀 둔다. 현장 엔지니어 책임자가 나온 영상 대담의 장면들과 음성 주문, 후불결제, 은행 감원을 둘러싼 철회 보도들은 이번에 원문을 직접 열어 대조하지 못해 뺐다. 익명 게시판의 일과 글은 사실을 확인할 수 없어 싣지 않았다. 여기 실은 사건은 모두 회사나 당사자의 주장을 포함하므로 어느 하나도 이 직무의 평균을 뜻하지 않는다고 보아야 한다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">15. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            시연 20건이 다 맞다가 60건에서 22건이 틀렸다면 정답률은 얼마일까? 틀린 22건이 세트 품번 9, 부분 입고 8, 금지 메모 5로 나뉠 때 세트 품번만 풀면 얼마가 될까? (답: 38 ÷ 60 = 63.3%, 47 ÷ 60 = 78.3%, 6절)
          </p>
          <p className="leading-7">
            첫 파이프라인이 한 시간 만에 걸린 뒤 현장 엔지니어가 정식 검증을 기다리지 않고 한 일은 무엇이었을까? (답: 앞단에 버릴 용도의 검증을 세우고, 오류 로그를 빈 칸 보고서로 바꾸고, 회의 한 번으로 우회의 한계를 합의, 1절)
          </p>
          <p className="leading-7">
            230만 개의 키 공간에 파일 핸들당 5MB가 든다면 대략 몇 TB일까? 이 값이 14TB와 다른 것은 어떻게 읽어야 할까? (답: 2.3×10^6 × 5MB ≈ 11.5TB이고 나머지는 설명되지 않으므로 본인 기억의 숫자는 방향으로만 읽는다, 4절)
          </p>
          <p className="leading-7">
            약 1년 동안 이전을 막은 담당자의 진짜 이유는 어떻게 드러났고 무엇이 승인으로 이어졌을까? (답: 현장 엔지니어가 그녀의 작업을 옆에서 보고 CSV를 눈으로 훑는 검사를 알았고, 같은 날 밤 만든 Parquet 뷰어로 이틀 뒤 승인, 5절)
          </p>
          <p className="leading-7">
            경찰청이 받은 읽을 수 있는 파일에 없다고 주장한 것은 무엇이고, 처음 계약서에 무엇을 적었다면 다툼이 줄었을까? (답: 분석 결과와 연결·규칙이 빠졌다는 주장이고, 이 층들을 열린 형식으로 가져간다는 반출 조항, 11절)
          </p>
        </div>
      </section>
    </>
  );
}
