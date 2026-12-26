import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import SceneBasis from "./SceneBasis";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_PILOT, HEAD_PERM, HEAD_SCOPE } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: pilot(장면 7, 6~8주차) → permissions(장면 8, 8주차) → scope(장면 9, 9~10주차). 숫자는 ../field-project-twelve-weeks.tsx 머리 주석. */
export default function Pilot() {
  return (
    <>
      <section id="pilot" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 믿지 않는 사람 앞에서는 제안만 한다</h2>
        <ShortExplainer spec={HEAD_PILOT} />
        <div className={PROSE}>
          <p className="leading-7">
            6주차에 시범 운영이 시작된다. 구매 담당자 둘이 매일 쓰기로 했는데, 첫 주에 엔지니어가 화면 뒤에서 기록을 보니 둘 다 추천을 열어 보고는 예전처럼 엑셀 파일을 연다. 서 대리에게 이유를 묻자 왜 그 공급사인지 모르겠고 단가가 맞는지는 자기 눈으로 봐야 한다는 답이 돌아온다(가정). 제안 29건 가운데 승인된 것은 9건, 31.0%였다.
          </p>
          <p className="leading-7">
            엔지니어는 계획해 둔 자동 발주를 미루고 추천마다 근거 표를 붙이기로 한다. 후보 공급사 셋의 재고, 단가, 납기, 최소 주문 수량과 원천 행으로 가는 링크를 한 화면에 모은 표이며, 시스템은 제안까지만 하고 발주 버튼은 담당자가 누르게 된다. 예제의 SO-1042/2에서는 표가 이렇게 읽힌다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">후보 공급사</th>
                <th className="py-2 pr-3">리드타임</th>
                <th className="py-2 pr-3">단가(원)</th>
                <th className="py-2 pr-3">도착 예정(오늘 01-05)</th>
                <th className="py-2">판정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">청솔정밀(기존 발주 7731)</td>
                <td className="py-2 pr-3">20일(입고 01-28)</td>
                <td className="py-2 pr-3">15,000</td>
                <td className="py-2 pr-3">01-30</td>
                <td className="py-2">약속 01-15보다 15일 늦음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">마루씰</td>
                <td className="py-2 pr-3">7일</td>
                <td className="py-2 pr-3">18,500</td>
                <td className="py-2 pr-3">01-14</td>
                <td className="py-2">맞춤, 추가 비용 40 × 3,500 = 140,000원</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">해오름부품</td>
                <td className="py-2 pr-3">5일</td>
                <td className="py-2 pr-3">21,000</td>
                <td className="py-2 pr-3">-</td>
                <td className="py-2">심사 중이라 제외</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 회사 이름과 값은 같은 예제의 가정이고 공급사 이름은 일부러 지어낸 것이다. 한 주 뒤 담당자들은 이 표의 숫자를 직접 대조해 보기 시작했고, 둘째 주에는 제안 33건 중 24건이 승인되어 72.7%가 됐다. 자동으로 구매 시스템에 써 넣는 기능은 승인율이 70%를 넘고 두 사람 모두 근거 표를 열어 본 기록이 있을 때 켜기로 했는데(저자가 정한 기준, 가정), 원래 7주차에 켜려던 것을 8주차 점검 뒤로 미룬 셈이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="승인율로 맡기는 범위 넓히기 (가정)"
          question="근거 표를 붙이기 전후의 승인율은 얼마이고, 자동 써 넣기를 켜도 되는가?"
          scope="건수와 기준 70%는 설명용 가정이다."
          steps={[
            { label: "첫 주 승인율", expression: "9 ÷ 29", result: "31.0%", reason: "추천만 보여 줬을 때다." },
            { label: "둘째 주 승인율", expression: "24 ÷ 33", result: "72.7%", reason: "추천마다 근거 표를 붙인 뒤다." },
            { label: "기준과 비교", expression: "72.7% ≥ 70%", result: "충족", reason: "숫자만으로 켜지 않고 근거 표를 열어 본 기록도 함께 본다." },
          ]}
          conclusion="승인율은 신뢰의 대용 지표일 뿐이라, 켠 뒤에도 대체 발주의 실제 입고일을 대조해 맞는지 확인한다."
          caveats={["승인은 담당자가 눌렀다는 사실일 뿐 추천이 옳았다는 증거가 아니다. 옳았는지는 실제 입고일을 대조해야 안다."]}
        />
        <SceneBasis
          invented="서 대리의 말, 29건과 33건, 승인율 기준 70%, 근거 표의 값."
          real="한 모델 회사 현장 팀의 반도체 고객 사례를 2차로 요약한 글은 처음에는 모델이 버그를 조사해 원인을 적은 티켓만 쓰게 했고 엔지니어들이 믿게 된 뒤에야 직접 고쳐 변경 요청을 올리게 했으며, 평가는 고객 전문가가 스무 동작쯤의 순서로 적은 정답 표본으로 만들었다고 전한다. 같은 글은 한 금융사에서 핵심 파이프라인이 6~8주에 돌았는데 현업이 쓰기까지 시범과 평가에 약 4개월이 더 들었다고 전한다."
          kind="회사 쪽 발언을 요약한 2차 글이다(2026-12-25 확인). 원 대담의 자막은 열지 못해 수치를 원문과 대조하지 못했다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 장면의 규칙은 맡기는 범위를 한꺼번에 넓히지 않고 세 번에 걸쳐 넓히는 것이다. 조언만 하는 데서 담당자가 승인하는 제안으로, 승인이 안정되면 실행까지 가는데, 다음 칸으로 넘어가는 열쇠는 점수와 승인율 같은 평가 숫자다. 그 대신 일정을 내줘서 자동 발주는 약 한 주 늦어졌다.
          </p>
        </div>
      </section>

      <section id="permissions" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 켜기 전에 계정이 쥔 권한부터 읽는다</h2>
        <ShortExplainer spec={HEAD_PERM} />
        <div className={PROSE}>
          <p className="leading-7">
            8주차, 써 넣기를 켜기 전 점검에서 시범용 서비스 계정이 발주 초안 생성뿐 아니라 발주 취소와 공급사 정보 수정까지 할 수 있다는 것이 드러난다. 계정을 받을 때 일단 넓게 달라고 했던 탓이다. 엔지니어는 점검 하루 만에 권한을 초안 생성 하나로 줄이고, 금액 한도를 넘는 건은 팀장 승인을 거치게 하고, 만들어진 초안은 30분 뒤에야 확정되게 하며, 시험 환경과 운영 환경의 접속 정보도 갈라 놓는다. 실제 사고는 없었던 것으로 지어낸 장면이다.
          </p>
          <p className="leading-7">
            포기한 것은 편의였다. 담당자가 화면에서 발주를 바로 취소하던 버튼이 사라져 취소는 예전처럼 구매 시스템에서 직접 해야 하는데, 이 불편은 서 대리에게 이유를 미리 알린 뒤에 줄였다. 권한을 어디까지 어떻게 나눌지는 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위·되쓰기·권한</Link>에서 객체의 행위 단위로 풀어 둔다.
          </p>
        </div>
        <SceneBasis
          invented="서비스 계정의 권한 목록, 금액 한도, 30분 지연, 사고가 없었다는 설정."
          real="2026년 4월 말 한 소규모 SaaS 창업자의 사후 분석을 인용한 2차 보도에 따르면, 스테이징에서 일하던 코딩 에이전트가 무관한 파일에서 찾은 API 토큰(원래 도메인 관리용이지만 범위 제한이 없었다)으로 운영 볼륨 삭제를 한 번 호출했고, 같은 볼륨에 있던 백업도 함께 사라졌으며 창업자는 그 시간이 9초였다고 말한다. 인프라 업체 대표가 일요일 저녁에 약 한 시간 만에 복원했고, 지연 삭제가 빠져 있던 옛 엔드포인트를 고쳤다고 밝혔다."
          kind="2차 보도(2026-12-25 확인)이고 창업자의 원 게시글은 열지 못했다. 업체 대표는 정해진 권한대로 수행된 요청이라고 반박했으므로 책임 소재는 양쪽 주장이 갈린다."
        />
      </section>

      <section id="scope" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 범위가 붙을 때, 본사에서 답이 올 때</h2>
        <ShortExplainer spec={HEAD_SCOPE} />
        <div className={PROSE}>
          <p className="leading-7">
            9~10주차에 영업팀장이 이왕 하는 김에 고객에게 납기 회신 메일도 자동으로 보내자고 하고, 재무는 재고 평가 보고서도 부탁한다. 엔지니어는 둘 다 받아 적은 뒤 1~2주차에 합의한 한 쪽짜리 범위 문서를 꺼내 구매 담당 임원과 함께 읽는다. 납기 회신은 같은 객체를 다시 쓰니 12주 이후의 다음 결정으로 올리고, 재고 평가는 이 프로젝트 밖으로 정리했다. 걸린 시간은 이틀, 포기한 것은 납기 회신 자동화를 12주 안에 보여 주는 일이다.
          </p>
          <p className="leading-7">
            같은 주에 4주차에 올렸던 한 문단에 제품팀의 답이 온다. 일치율을 재는 기능은 다음 분기 계획에 있고 구매 시스템 써 넣기 실패 시 재시도는 이미 시험 중이니 현장에서 따로 만들지 말라는 내용이다. 엔지니어는 막 짜던 재시도 코드를 접고, 임시 처리가 필요한 곳에 교체 예정이라고 표시해 둔다. 올라가는 길과 내려오는 길이 둘 다 있었던 셈이다.
          </p>
        </div>
        <SceneBasis
          invented="영업팀장과 재무의 요청, 범위 문서, 제품팀의 회신 내용."
          real="앞의 핀테크 제품 관리자는 고객이 챔피언·챌린저 모델을 자동으로 바꿔 달라고 했을 때 이미 제품 품질 검증에 들어가 있는 기능이라고 알려 줘서 현장 엔지니어가 따로 만들지 않았다고 쓴다. 한 투자사 글에 인용된 회사 임원은 초기 범위 확대를 고객에게 해결할 문제가 더 있다는 신호로 읽고 워크플로 단위로 과금했다고 하면서도, 소프트웨어 이득 없이 같은 작업을 계속 반복하게 되면 선을 그어야 한다고 말한다."
          kind="앞은 제품 관리자의 1인칭 글, 뒤는 회사 임원의 회상을 실은 인터뷰 글이다(2026-12-25 확인). 후자는 회사 쪽 주장이다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            범위를 막는 쪽이 옳은지 반기는 쪽이 옳은지는 11절에서 다시 따진다. 이 장면에서 확인할 것은 하나뿐이다. 범위 문서가 없으면 이틀로 끝난 대화가 몇 주짜리 약속이 된다.
          </p>
        </div>
      </section>
    </>
  );
}
