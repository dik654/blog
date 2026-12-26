import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SourceLine from "./SourceLine";
import { FDE_FIRST_HOUR_SHORT } from "./viz/hour.shorts";
import { HEAD_REQUESTS, HEAD_ACCESS } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(requests) → 0(access). 숫자는 ../forward-deployed-field-cases.tsx 머리 주석. */
export default function Cases1() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 첫 파이프라인을 돌리고 한 시간 만에 문의가 쏟아졌다</h2>
        <ShortExplainer spec={FDE_FIRST_HOUR_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            규제를 받는 핀테크 스타트업에서 제품 담당자(PM)로 일하던 한 사람이 어느 은행 프로젝트를 이렇게 적었다. 연 매출 100만 달러짜리 계약을 따낸 날 영업팀은 축하 중이었고 제품팀은 다음 개발 주기의 요구서를 쓰고 있었는데, 고객의 시험 환경(UAT)에서 구현팀이 첫 파이프라인을 돌리자 한 시간 안에 메신저와 메일과 이슈 티켓이 사방에서 쏟아졌다.
          </p>
          <p className="leading-7">
            이 제품은 은행 내부 데이터를 입력으로 받아 모델을 학습시켜야 쓸 수 있는데, 시범 제작은 합성 데이터로 했고 필수 칸과 중요한 칸과 있으면 좋은 칸으로 나눈 데이터 모형은 실제 기업 자료로 시험하지 않은 채 PM이 승인했다. 글쓴이는 이것이 자기 책임이라고 적는다. 실제 운영 데이터는 계약 전에 볼 수 없는 것이 이 업종의 보통이라 진짜 발견이 고객 시험 환경에서 일어난다는 설명도 붙인다.
          </p>
          <p className="leading-7">
            이때 현장 엔지니어가 한 일은 셋이다. 정식 검증 기능이 로드맵에 오르기를 기다리지 않고 수집 파이프 앞에 버릴 용도의 검증을 따로 세워 시험을 풀었고, 알아보기 어려운 오류 로그는 어느 칸이 비었고 어느 칸이 틀렸는지 보이는 보고서로 바꿨다. 마지막으로 영구 코드를 한 줄 쓰기 전에, 회의 한 번으로 이해관계자 모두에게 이 우회가 무엇을 풀고 무엇을 못 푸는지 설명하고 동의를 받았다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그다음이 이 직무다운 부분이다. 현장 엔지니어는 PM에게 이것은 한 고객의 일이 아니라 대부분의 기업 고객이 겪을 일이라고 알렸고, 그 한 줄 덕에 검증 계층이 다음 큰 계약보다 먼저 가까운 로드맵에 올랐다. 도움은 반대 방향으로도 왔는데, 같은 시험에서 고객이 지표가 나은 모델로 자동 교체해 달라고 했을 때 PM이 그 기능은 이미 개발팀 품질 검증에 있다고 알려 준 덕에 현장 엔지니어는 같은 것을 따로 만드는 데 들 몇 주를 아낀 셈이다.
          </p>
          <p className="leading-7">
            대가도 있었다. 글쓴이의 말로는 정식 검증을 만드는 일이 일손이 모자란 스타트업에 값비싼 범위 추가였고, 구현팀은 처음에 고객의 자료 탓을 했으며 그 뒤 이 일이 범위 확대 요청으로 자기 책상에 왔다. 이 장면을 쓴 사람은 현장 엔지니어가 아니라 제품 쪽 PM이고, FDE Hub라는 뉴스레터에 게스트로 실린 글이다(2026-08-25). 현장 엔지니어의 말은 PM의 눈을 거쳐 전해지며 회사와 은행 이름은 나오지 않는다.
          </p>
        </div>
        <SourceLine kind="제품 쪽 당사자의 1인칭 회고">
          FDE Hub 게스트 글, 2026-08-25, 2026-12-25에 원문을 직접 읽음. 현장 엔지니어 본인의 서술이 아니다.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            이어지는 장면은 요청서와 현실이 달랐던 날, 접근 권한을 기다린 날, 실데이터를 처음 만난 날, 쓰지 않겠다고 버틴 사람, 운영에서 터진 일, 고객이 떠난 날 순으로 따라간다. 장면마다 누가 어디서 무엇에 막혀 무엇을 했고 얼마가 걸렸고 무엇을 포기했는지를 적을 수 있는 만큼 적었고, 직무 자체가 무엇인지는 <Link to="/cs/ai/forward-deployed-engineering-role">앞 글</Link>에서 다뤘다.
          </p>
          <p className="leading-7">
            모든 장면은 2026-12-25에 원문을 직접 열어 다시 읽은 것만 실었고 열지 못한 것은 뺐다. 문장은 옮기지 않고 요약했으며 숫자는 출처가 말한 그대로 적되 얼마나 믿을 만한지를 같이 밝혔다. 장면마다 붙는 출처 성격의 뜻은 아래 표와 같다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">출처 성격</th>
                <th className="py-2 pr-3">누가 썼나</th>
                <th className="py-2">읽을 때 조심할 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">당사자 1인칭</td>
                <td className="py-2 pr-3">현장에서 일한 엔지니어나 팀이 자기 일을 쓴 글·강연</td>
                <td className="py-2">자기가 잘한 일 위주가 되기 쉽고 숫자는 검증할 수 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">제품팀·자문가 회고</td>
                <td className="py-2 pr-3">현장 엔지니어가 겪는 문제를 현장 밖에서 쓴 글</td>
                <td className="py-2">현장 엔지니어의 시점이 아님. 홍보 성격이 섞일 수 있음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2차 보도</td>
                <td className="py-2 pr-3">기자가 문서와 취재로 쓴 분쟁·사고</td>
                <td className="py-2">한 일은 얇고 결과가 두꺼움. 당사자 반론이 있으면 같이 적음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">검증할 수 없는 익명 글</td>
                <td className="py-2 pr-3">게시판의 한 사람</td>
                <td className="py-2">이번 글에는 싣지 않음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ContentBoundary article="forward-deployed-field-cases" />
      </section>

      <section id="requests" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 요청은 한 줄이었다: 조립 라인 옆의 1년과 아무도 안 쓴 석 달</h2>
        <ShortExplainer spec={HEAD_REQUESTS} />
        <div className={PROSE}>
          <p className="leading-7">
            나빌 쿠레시는 2015년에 Palantir에 들어가 첫 고객 일로 프랑스 툴루즈의 항공기 제조사에 1년 파견됐다. 주 4일을 공장에서 제조 담당자들 옆에 앉아 보냈고, 처음 한 달은 관제사 파업으로 주말마다 도시를 못 벗어났다고 적는다. 고객의 최고경영자가 가장 큰 문제로 꼽은 것은 A350 생산량을 늘리는 일이었고, 그래서 요구서에 쓰인 기능이 아니라 이 문제를 직접 겨냥한 소프트웨어를 만들었다고 한다.
          </p>
          <p className="leading-7">
            작업 지시서와 빠진 부품과 품질 부적합 기록이 서로 다른 곳에 흩어져 있었는데, 이를 한 화면에 모아 작업을 체크하고 다른 팀의 진행과 부품 위치와 일정을 보고 이전 품질 문제를 검색하게 한 것이 핵심이었다. 본인은 "비행기 만들기용 Asana"라고 부르며, 이 도구가 생산 속도를 4배로 올리는 데 도움이 됐다고 서술한다(본인의 서술이라 검증할 수 없다).
          </p>
          <p className="leading-7">
            포기한 것은 일반화였다. 한 문제를 끝에서 끝까지 푸는 맞춤형 소프트웨어라 설명하기 어려웠고, 과적합을 걱정하지 말고 문제를 푸는 것이 현장 쪽의 일이며 그 위의 일반화는 제품 개발 쪽의 몫이었다고 한다. 코드를 빠르게 짜느라 기술 부채와 임시방편이 많았다는 말도 같은 글에 있고, 한두 주 안에 쓸 수 있는 실제 소프트웨어를 내놓은 것이 고객의 낮은 기대와 대비돼 눈에 띄었다고 한다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭">
          나빌 쿠레시 "Reflections on Palantir", 2024-10. 본 사이트는 자동 접속 확인 화면이 떠서 보관 사본으로 읽음. 한 사람의 경험이고 숫자는 본인 서술이다.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            같은 문제를 요구서만 받고 풀면 어떻게 될까? 석 달짜리 반례가 있다. 개발자 커뮤니티(DEV)에 올라온 한 개인 글의 필자는 팀 회고에서 "코드 리뷰가 너무 오래 걸린다"는 말이 나왔고 그 말을 그대로 받아 풀었다고 쓴다. 주 40건이 넘는 리뷰에 건당 20~30분이면 매주 15~20시간이라는 계산이 나왔고, 그래서 모든 풀 요청에 자동으로 댓글을 다는 AI 도구를 석 달 걸려 만들었다.
          </p>
          <p className="leading-7">
            출시 첫 주에는 다들 써 봤지만 둘째 주에 사용이 절반으로 줄었고, 셋째 주에는 만든 팀만 남았으며 한 달 뒤에는 그 팀도 쓰지 않았다(같은 글 앞부분은 "2주 뒤 0"이라고 적어 안에서 엇갈린다).
          </p>
          <p className="leading-7">
            이유를 물으니 린터가 이미 보여 주는 지적이었고, 리뷰는 팀이 무슨 일을 하는지 배우는 시간이었으며, 풀 요청마다 달린 5~10개의 댓글이 읽을거리를 더 늘렸다는 답이 나왔다. 만든 팀은 사용량과 정확도만 쟀을 뿐 사람들의 리뷰 방식이 바뀌었는지는 재지 않았다.
          </p>
          <p className="leading-7">
            필자는 6개월 뒤 전혀 다른 도구를 만들었다. 풀 요청을 올리기 전에 커밋 기록으로 변경 설명 초안을 써 주는 작은 도구였는데, 리뷰가 느린 진짜 원인이 "고침" 한 줄짜리 설명이었다는 관찰에서 나왔고 이것은 쓰였다고 한다. 필자의 신원을 확인할 수 없고 현장 엔지니어의 사례도 아니라서, 요청을 말 그대로 구현했을 때 생기는 일의 하나로만 읽으면 된다. 앞 글의 47쪽 요구서와 슬랙 알림 일화와 같은 쪽을 가리킨다.
          </p>
        </div>
        <SourceLine kind="검증할 수 없는 개인 글(내부 도구 팀 회고)">
          DEV Community "Lessons From Building an Internal AI Tool Nobody Used", 2026-01-30, 2026-12-25에 원문을 직접 읽음. 소속과 신원 미확인.
        </SourceLine>
      </section>

      <section id="access" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 파일럿 8~12주를 접근 협상에 쓴 날들</h2>
        <ShortExplainer spec={HEAD_ACCESS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            쿠레시는 같은 글에서 데이터 통합이 어려운 이유를 기술이 아니라 조직 정치에서 찾는다. 어떤 팀이 핵심 데이터 원천을 쥐고 있고, 그 팀이 존재하는 이유가 바로 그 원천의 문지기이자 분석 제공자라는 것이다. 그래서 어떤 회사가 8~12주짜리 파일럿을 사 가면 그 기간을 전부 데이터 접근에 쓰고 마지막 한 주에 부랴부랴 시연을 만드는 일이 있었다고 한다.
          </p>
          <p className="leading-7">
            풀이는 두 갈래였다. 하나는 접근권을 쥔 사람과 하나씩 협상하는 일이고, 다른 하나는 통합 계층 안에 역할별 접근 통제와 행 단위 정책과 보안 표시와 감사 기록을 넣어서, 데이터를 들여오면 오히려 더 안전해진다는 조건을 만드는 일이었다. 쿠레시가 이것을 이 회사의 숨은 장점으로 꼽는 까닭은 접근 싸움이 부분적으로는 진짜 보안 걱정이기 때문이다.
          </p>
          <p className="leading-7">
            사라 콘스탄틴은 2016~2017년에 같은 회사에서 일한 경험을 2024-09에 풀어 쓰면서 이 협상이 노동집약적이라고 말한다. 소프트웨어 공급사에게는 수백만 달러 계약을 따내는 것보다 그 소프트웨어를 쓸 데이터를 받는 것이 더 어려운 일이 드물지 않고, 그녀가 함께 일한 한 회사는 계약이 닫히기도 전에 잠재 공급사가 자기 돈 100만 달러 넘게 들여 초보안실을 짓게 요구했다고 한다. 부서마다 정보기술 정책이 서로 모순되는 일도 있었다.
          </p>
          <p className="leading-7">
            그녀가 관찰한 이 회사의 순서는 이렇다. 존폐 위기에 처한 고객에게만 팔고, 임원진의 지지를 받고, 일선 작업자가 쓰도록 현장에서 도와 관계를 쌓은 뒤, 위의 임원과 아래의 일선이 같이 압박해 가운데에 낀 관리자(주로 정보기술·데이터 부서)가 길을 열게 한다. 이를 위해 인원의 3분의 1 이상이 고객 현장에 내려가 데이터베이스를 설치하고 사용자를 교육하고 접근을 협상했다고 한다.
          </p>
          <p className="leading-7">
            그 대가는 사람과 시간이다. 그녀는 이 방식이 자동화할 수도 없고 체계화하기도 어려워 "그런 회사가 백 개는 없다"고 말하며, 자기는 이런 회사 안의 사정을 캐는 데 서툴러 직설적으로 묻다가 반발에 물러서곤 했다고 인정한다. 정부 쪽은 모른다고 선을 긋고 상업 부문 얘기로 한정한다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭 두 건">
          쿠레시 회고(2024-10)와 사라 콘스탄틴 "The Great Data Integration Schlep"(2024-09), 둘 다 2026-12-25에 원문을 직접 읽음. 한 사람의 경험이고 콘스탄틴의 "3분의 1"은 그녀의 관찰이다.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            다온부품유통에 대입하면 어떻게 될까(지어낸 예다). 읽기 계정 신청은 첫날 넣었는데 구매 시스템 관리자가 외부 업체에 원가가 보이면 안 된다고 한다.
          </p>
          <p className="leading-7">
            현장 엔지니어는 담당자가 내려받아 준 표본으로 먼저 일하면서, 원가 열을 가린 조회 화면과 조회 기록을 관리자에게 먼저 제안할 수 있다. 계정이 나오는 기간을 줄여 주는 것은 이런 보안 제안이다. 열두 주 일정에서 접근이 차지하는 비중은 <Link to="/cs/ai/field-project-twelve-weeks">12주 글</Link>이, 데이터를 열어 보는 순서는 <Link to="/cs/ai/field-data-discovery-and-access">데이터 파악과 접근</Link>이 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
