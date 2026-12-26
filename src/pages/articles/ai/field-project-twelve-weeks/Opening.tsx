import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SceneBasis from "./SceneBasis";
import { FIELD_WEEKS_SHORT } from "./viz/weeks.shorts";
import { HEAD_BEFORE, HEAD_ACCESS } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(장면 시작) → before(장면 1·2, 0~1주차) → access(장면 3, 1~3주차). 공유 숫자는 ../field-project-twelve-weeks.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 시범 사업 8~12주를 접근에 쓰고 마지막 주에 시연을 만든 팀</h2>
        <ShortExplainer spec={FIELD_WEEKS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            Palantir 출신 한 사람이 2024년에 쓴 회고(당사자 1인칭)에 이런 일화가 있다. 고객이 8~12주짜리 시범 사업을 사 놓았는데, 그 기간 내내 데이터 접근을 얻는 데 매달리다가 마지막 한 주에 부랴부랴 시연을 만든 적이 있었다는 이야기다. 필자가 보는 원인은 기술이 아니라 조직이다. 핵심 데이터를 쥔 팀은 문지기라는 점이 곧 자기 자리의 이유라서 쉽게 내주지 않는다는 것이다.
          </p>
          <p className="leading-7">
            이 일화를 보면, 12주 일정을 짤 때 첫 주에 무엇을 하느냐보다 접근이 몇 주차에 열리느냐를 먼저 물어야 한다. 달력으로 외우기는 어려우니 가상의 회사 한 곳에 12주를 올려놓고 한 장면씩 따라가 보자. 장면마다 누가 어디서 무엇에 막혔는지, 무슨 행동을 했고 얼마가 걸렸는지, 무엇을 포기했는지를 적는다.
          </p>
          <p className="leading-7">
            먼저 구분해 둘 것이 있다. 다온부품유통(산업용 부품 유통사), 구매팀장, 서 대리, 숫자는 전부 이 글에서 지어낸 것이며 같은 예제를 쓰는 <Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 예제</Link>의 숫자를 이어 쓴다. 반대로 각 장면이 기대는 사건은 공개된 글과 보도에서 가져왔고, 어느 쪽이 어느 쪽인지는 장면 끝의 상자에 나눠 적어 두었으니 거기서 확인할 수 있다.
          </p>
          <p className="leading-7">
            덧붙이면 열 장면이 한 프로젝트에서 모두 일어났다는 뜻은 아니다. 서로 다른 회사와 시기의 사건을 한 예제에 모았으니 사건의 꼴만 빌렸다고 읽으면 된다. 주차별 일정도 공개 자료에는 없어서 일반 실무에 맞춰 짠 저자의 구성이고, 근거가 있는 칸과 구성한 칸은 10절의 표에서 나눠 보인다.
          </p>
          <p className="leading-7">
            직무가 무엇이고 어디서 나왔는지는 <Link to="/cs/ai/forward-deployed-engineering-role">현장 배치 엔지니어는 무엇을 하는가</Link>에서, 이 글과 짝인 사건 모음은 <Link to="/cs/ai/forward-deployed-field-cases">현장 사례집</Link>에서 다룬다. 여기서는 12주 동안 주마다 무엇을 남기는지에만 집중한다.
          </p>
        </div>
        <ContentBoundary article="field-project-twelve-weeks" />
      </section>

      <section id="before" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 요청서는 대시보드였고, 필요는 결정 하나였다</h2>
        <ShortExplainer spec={HEAD_BEFORE} />
        <div className={PROSE}>
          <p className="leading-7">
            0주차, 2027년 1월 5일. 다온부품유통 영업이 현장 엔지니어에게 넘긴 요청서에는 &quot;납기 현황 대시보드, 지표 12개&quot;라고 적혀 있다. 엔지니어는 견적부터 내지 않고 구매팀장에게 30분만 통화하자고 청해 하나만 묻는다. 월요일 아침에 지연 소식을 알게 되면 그다음에 무엇을 하시나요?
          </p>
          <p className="leading-7">
            팀장의 대답은 이렇다(가정). 지연은 이미 알고, 모르는 것은 대체 발주를 낼 수 있는지와 어느 공급사에 내야 하는지다. 과제가 화면 열두 개에서 문장 하나로 줄어든다. 약속한 납기를 못 맞출 주문 라인을 찾아 대체 발주를 지시한다. 걸린 시간은 통화 30분이고, 포기한 것은 지표 열두 개 중 열한 개다. 다만 그 열한 개가 영영 필요 없다는 뜻은 아니라서 요청서에는 다음 후보로 옮겨 적어 둔다.
          </p>
        </div>
        <SceneBasis
          invented="요청서의 지표 12개, 팀장의 대사, 통화 30분."
          real="한 강연자(2026 AI Engineer 강연의 요약 페이지)는 배송 회사에서 47쪽 요구서와 지표 14개짜리 대시보드(개발 3개월 견적)를 받았고, 범위를 잡는 데에만 넉 달을 쓴 뒤 &quot;월요일 아침에 이 정보로 가장 먼저 하는 일이 무엇이냐&quot;고 물어 보니 늦은 트럭 확인이었다고 말한다. 4시간 만에 슬랙 알림으로 풀었다는 것도 본인의 말이다."
          kind="한 사람의 경험담을 요약한 페이지다(2026-12-25 확인). 원 영상은 보지 못했고 수치는 강연자 본인의 회상이다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            가기 전의 두 주에 엔지니어는 고객이 쓰는 말부터 익히게 된다. 약속 납기, 입고 예정, 할당 같은 낱말의 사내 뜻을 정리하고 접근 신청서를 미리 받아 두는 것도 이때 할 일이 된다. 이 두 주는 공개 자료에 일정이 없어 순전히 일반 실무로 구성한 부분이며, 요청 밑의 결정을 거꾸로 찾는 방법은 <Link to="/cs/ai/ontology-design-from-decisions">결정에서 거꾸로 설계하기</Link>에서 이어진다.
          </p>
          <p className="leading-7">
            1주차 첫 방문에서는 구매 담당자 서 대리(가정) 옆자리에 앉아 사흘 동안 아침 작업을 본다. 서 대리는 ERP에서 미출고 주문을 내려받고 구매 시스템에서 미입고 발주를 내려받은 뒤, 세 번째로 공유 폴더의 엑셀 파일을 연다.</p>
          <p className="leading-7">
            4년 전 누군가 만든 이 파일에 공급사별 최소 주문 수량과 대체 가능 품번이 적혀 있고, 지연이 의심되면 창고에 전화까지 건다. 면담에서는 이 파일 얘기도 전화 얘기도 나오지 않았다. 걸린 시간은 사흘이었고 그동안 코드는 한 줄도 쓰지 않았다.
          </p>
        </div>
        <SceneBasis
          invented="엑셀 파일, 서 대리, 창고 전화, 사흘."
          real="같은 강연자는 형식 이전(CSV에서 Parquet로)을 1년 가까이 반대하던 데이터 품질 담당자를 찾아가 보았더니, 윈도 노트북에서 CSV를 더블클릭해 훑어 보던 습관이 이유였다고 말한다. 그날 밤 뷰어를 만들자 이틀 만에 승인됐다는 것도 본인의 말이고, 회상이라며 파이프라인이 17시간에서 2시간 정도로 줄었다고도 덧붙인다. 또 다른 1인칭 회고의 필자는 항공기 제조사 공장에서 주 4일 제조 인력 옆에 앉아 1년을 일했다고 쓴다."
          kind="앞 둘은 강연 요약 페이지(한 사람의 경험), 뒤는 당사자 1인칭 글이다(2026-12-25 확인)."
        />
        <div className={PROSE}>
          <p className="leading-7">
            옆자리에서 보는 것과 별도로 첫 주에는 네 사람에게 물을 질문이 미리 정해져 있어야 한다. 의사결정자에게는 이 결정이 바뀌면 어느 숫자가 움직이고 누가 그 숫자를 매주 보는지를, 실제 사용자에게는 월요일 아침 가장 짜증 나는 일을 묻는다. 데이터 주인과 보안 담당에게 묻는 항목은 4절과 <Link to="/cs/ai/field-data-discovery-and-access">데이터 파악과 접근</Link>에서 자세히 다룬다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">누구에게</th>
                <th className="py-2 pr-3">묻는 것</th>
                <th className="py-2">첫 주에 남기는 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">의사결정자(구매 담당 임원)</td>
                <td className="py-2 pr-3">AI를 빼고 사업에서 가장 큰 지렛대는 무엇인가, 성공하면 어느 숫자가 바뀌고 누가 매주 보는가</td>
                <td className="py-2">후보 3~5개와 가치·실현성</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">실제 사용자(구매 담당자)</td>
                <td className="py-2 pr-3">월요일 아침에 무엇을 하나, 가장 짜증 나는 일은, 도구 사이를 손으로 옮기는 곳은</td>
                <td className="py-2">하루 작업 기록과 평가 표본을 만들 전문가 지정</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">데이터 주인(ERP·구매 시스템 관리자)</td>
                <td className="py-2 pr-3">원천과 갱신 주기, 키는 누가 발번하나, 같은 낱말이 부서마다 다른 뜻인 곳</td>
                <td className="py-2">접근 현황표와 데이터 사전 초안</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">보안 담당</td>
                <td className="py-2 pr-3">데이터 등급, 반출 범위, 계정 발급에 걸리는 기간, 기록 요구</td>
                <td className="py-2">신청서와 일정</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표에서 근거가 있는 쪽은 첫 두 줄의 질문이다. 첫 줄은 한 모델 회사의 현장 책임자가 첫 방문 이틀 동안 경영진에게 AI를 빼고 가장 큰 지렛대를 꼽게 한다고 말한 것(회사 쪽 주장, 2026 보도)이고, 둘째 줄은 위 강연자가 권하는 질문이다. 아래 두 줄의 질문은 일반 실무로 구성했다.
          </p>
        </div>
      </section>

      <section id="access" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 계정이 안 나오는 동안</h2>
        <ShortExplainer spec={HEAD_ACCESS} />
        <div className={PROSE}>
          <p className="leading-7">
            첫날 읽기 계정을 신청했는데 열흘이 지나도 답이 없다. 구매 시스템 관리자 노 차장(가정)을 찾아가니 외부 업체에게 원가가 보이면 안 된다는 말이 돌아온다. 엔지니어는 이 말을 거절로 읽지 않고 열 수 있는 조건을 찾는데, 담당자가 내려받아 준 표본으로 먼저 일하는 한편 노 차장에게는 원가 열을 가린 조회 화면과 조회 기록을 제안한다.
          </p>
          <p className="leading-7">
            같은 주 주간 회의에서는 구매 담당 임원이 이번 주 안에 열어 주라고 말했고, 아래에서는 서 대리 같은 담당자들이 그 화면을 쓰게 해 달라고 노 차장에게 졸랐다. 계정은 3주차 수요일에 나와 신청부터 12영업일이 걸린 셈이다. 포기한 것은 원가 열이다. 끝내 보지 못했고, 추천에 쓸 단가는 엑셀 파일에 적힌 값으로 대신했다.
          </p>
        </div>
        <SceneBasis
          invented="노 차장의 말, 원가 열, 12영업일, 임원의 한마디."
          real="한 필자는 2016~2017년에 있었던 회사(Palantir)에서 쓰던 방식이라며 위(경영진)와 아래(일선)를 같이 움직여 중간 관리자의 반대를 푸는 순서를 적고, 어떤 고객은 계약도 하기 전에 후보 업체에게 100만 달러 넘게 들여 전용 보안실을 지으라고 요구했다고 한다. 앞의 1인칭 회고 필자는 접근 다툼의 일부가 진짜 보안 걱정이라서 역할별 접근 통제, 행 단위 정책, 감사 기록을 제품에 넣었고 그것이 협상의 열쇠가 됐다고 쓴다."
          kind="둘 다 당사자 1인칭 글이다(2026-12-25 확인). 한 사람의 경험이라 모든 고객에게 통하는 처방은 아니고, 필자도 이 방식이 사람 손이 많이 들어 체계화하기 어렵다고 적는다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            첫날 신청하고 범위를 좁게 잡는 데에는 이유가 있다. 2016~2017년을 쓴 필자에 따르면 접근 협상의 수고는 모으려는 데이터의 양에 거의 비례해 늘어난다. 그러니 신청서에는 이번 결정에 필요한 표 세 개(주문 라인, 발주, 공급사 조건)만 적고, 나머지는 쓸 일이 생길 때 요청하면 된다.
          </p>
          <p className="leading-7">
            이 3주 동안의 일은 기다림이 아니다. 표본으로 정답 사례 후보를 모으고 용어를 맞추고 4절에서 쓸 검증 코드도 이때 미리 짜 두는 것이다. 계정이 열린 날 바로 첫 실데이터를 잇는 것이 목표라서 접근 대기는 곧 다음 장면을 준비하는 시간이기도 하다.
          </p>
        </div>
      </section>
    </>
  );
}
