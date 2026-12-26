import SceneBasis from "./SceneBasis";
import WeekBars from "./viz/WeekBars";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_HAND, HEAD_DIS, HEAD_CRIT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: handoff(장면 10, 11~12주차) → week-table(주차 표) → disagreements → critique. 근거 성격 구분은 ../field-project-twelve-weeks.tsx 머리 주석. */
export default function Handoff() {
  return (
    <>
      <section id="handoff" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 넘기는 날, 규칙을 고치는 사람은 누구인가</h2>
        <ShortExplainer spec={HEAD_HAND} />
        <div className={PROSE}>
          <p className="leading-7">
            11~12주차의 인계 주간에 구매팀이 공급사 V-118과 거래를 끊는다. 내부 담당 도 대리(가정)가 혼자 금지 공급사 규칙에 한 줄을 더하고, 정답 사례 60건을 다시 돌려 결과가 바뀐 건을 확인하고, 변경 기록을 남긴다. 엔지니어는 옆에서 보기만 했다. 도 대리가 이 일을 끝내는 데 걸린 시간은 한 시간이 안 됐고, 바뀐 결과는 V-118이 1순위였던 2건뿐이라 둘 다 기대한 변경이었다(가정).
          </p>
          <p className="leading-7">
            이날을 위해 엔지니어가 넘기는 것은 다섯 묶음이다. 왜 이 객체와 키와 규칙인지를 적은 결정 기록, 정답 사례와 채점 스크립트, 품번 대응표와 그 표의 주인, 고장 났을 때의 절차서(써 넣기 실패, 야간 배치 지연), 그리고 규칙이 바뀌면 누가 확인하는지가 적힌 이름이다.</p>
          <p className="leading-7">
            계약서에는 고객이 대응표, 규칙, 정답 사례를 열린 형식(CSV·JSON)으로 가져간다고 미리 적어 두었다. 포기한 것은 연장이다. 부분 입고의 예외 한 건은 아직 풀리지 않았지만 미해결 목록에 올려 넘겼다.
          </p>
        </div>
        <SceneBasis
          invented="V-118, 도 대리, 한 시간, 결과가 바뀐 2건, 계약서 문구."
          real="2017년 한 탐사 보도에 따르면 뉴욕 경찰청은 계약을 끝내며 넣어 둔 원자료와 그 위에서 만들어진 분석 결과의 사본을 요청했고, 5월에 받은 파일에는 원자료만 있고 분석 결과가 없다고 경찰이 주장했으며 양쪽 변호사가 나섰다. 업체는 협조하고 있고 고객 데이터와 분석은 열린 형식으로 언제나 제공된다고 밝혔다. 한 신뢰성 컨설턴트는 인터넷이 끊긴 군 시설의 시스템을 두고, 운영자가 스스로 진단할 상태 화면과 전화로 불러 줄 수 있는 짧은 오류 코드를 설계하자고 논의했다고 쓴다."
          kind="앞은 관계자 3명의 증언과 내부 이메일에 기댄 2차 보도이고 업체 쪽 입장도 실렸다. 뒤는 컨설턴트의 1인칭 글로, 설계 논의까지만 적었고 구현했는지는 밝히지 않았다(둘 다 2026-12-25 확인)."
        />
        <div className={PROSE}>
          <p className="leading-7">
            인계의 기준은 마지막 회차에 내부 엔지니어가 현장 엔지니어 없이 운영하고, 고장을 진단하고, 변경을 배포할 수 있느냐다. 한 시장조사 회사 분석가가 보고서에서 한 말로 전해지는 기준이고(2026 보도), 같은 분석가는 내부가 준비되지 않았다는 이유로 계약을 연장하지 말라고도 했다고 한다. 도 대리의 한 시간은 이 기준을 12주에 맞게 줄여 본 시험인 셈이다.
          </p>
          <p className="leading-7">
            12주가 끝난 뒤의 선택은 같은 객체를 쓰는 다음 결정(예제에서는 약속 납기 산정)으로 넓히거나 손을 떼는 것, 둘 중 하나다. 어느 쪽이든 현장에서 만든 것 가운데 두 고객 이상에게서 반복된 막힘만 제품팀에 올린다. 4절에서 올린 일치율 검사가 거기에 해당했다.
          </p>
        </div>
      </section>

      <section id="week-table" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 주차 표: 무엇이 근거이고 무엇이 구성인가</h2>
        <WeekBars />
        <div className={PROSE}>
          <p className="leading-7">
            주차마다 하는 일, 남기는 것, 흔한 막힘을 한 번에 보는 표다. 열 장면은 각각 위 절의 사건에서 왔지만 주차 배분은 공개 자료에 없어 일반 실무에 맞춘 저자의 구성이며, 마지막 열에 칸마다 근거를 나눠 적었다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[56rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">주차</th>
                <th className="py-2 pr-3">하는 일</th>
                <th className="py-2 pr-3">남기는 것</th>
                <th className="py-2 pr-3">흔한 막힘</th>
                <th className="py-2">근거</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">−2~0</td>
                <td className="py-2 pr-3">고객 말과 용어 익히기, 접근 신청서 미리 받기, 통화로 요청 좁히기</td>
                <td className="py-2 pr-3">용어집, 접근 요청 목록</td>
                <td className="py-2 pr-3">요청서의 지표가 필요가 아님</td>
                <td className="py-2">구성. 요청 좁히기는 강연 회상 한 건</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">첫 방문, 옆자리 관찰, 네 사람 면담</td>
                <td className="py-2 pr-3">문제 후보, 평가 표본을 만들 전문가</td>
                <td className="py-2 pr-3">면담에 안 나온 엑셀·전화</td>
                <td className="py-2">관찰은 강연 회상과 1인칭 글, 네 사람 질문은 일부만 근거</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">1~2</td>
                <td className="py-2 pr-3">한 결정으로 좁히기, 지표 합의</td>
                <td className="py-2 pr-3">한 쪽 범위 문서, 역량 질문 5개</td>
                <td className="py-2 pr-3">AI에 맞아 보이는 문제를 고름</td>
                <td className="py-2">구성(한 모델 회사 책임자의 주장을 참고)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">1~3</td>
                <td className="py-2 pr-3">접근 협상, 표본으로 선작업</td>
                <td className="py-2 pr-3">접근 현황표</td>
                <td className="py-2 pr-3">문지기, 보안 걱정</td>
                <td className="py-2">1인칭 글 둘</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">3~4</td>
                <td className="py-2 pr-3">첫 실데이터 연결, 버릴 검증</td>
                <td className="py-2 pr-3">일치율, 어긋난 행 목록, 제품팀에 한 문단</td>
                <td className="py-2 pr-3">형식 차이, 빈 날짜 자리표시</td>
                <td className="py-2">1인칭 글과 강연 회상</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">4~7</td>
                <td className="py-2 pr-3">정답 사례 60건, 예외 유형 풀기</td>
                <td className="py-2 pr-3">정답 사례와 채점, 유형별 보고</td>
                <td className="py-2 pr-3">80%가 정상 경로뿐</td>
                <td className="py-2">1인칭 글, 2차 요약</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">6~8</td>
                <td className="py-2 pr-3">시범 운영, 제안만</td>
                <td className="py-2 pr-3">승인율, 실패 사례</td>
                <td className="py-2 pr-3">쓰지 않고 예전 방식으로 돌아감</td>
                <td className="py-2">2차 요약(회사 쪽 발언)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">8</td>
                <td className="py-2 pr-3">권한 점검, 써 넣기 켜기</td>
                <td className="py-2 pr-3">권한표, 한도와 지연 확정</td>
                <td className="py-2 pr-3">일단 넓게 받은 권한</td>
                <td className="py-2">2차 보도(양쪽 주장이 갈림)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">9~10</td>
                <td className="py-2 pr-3">범위 지키기, 본사와 소통</td>
                <td className="py-2 pr-3">범위 문서 갱신, 올릴 것 한 문단</td>
                <td className="py-2 pr-3">범위가 슬금슬금 붙음</td>
                <td className="py-2">1인칭 글과 인터뷰 글</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">11~12</td>
                <td className="py-2 pr-3">인계, 내부 담당이 직접 변경</td>
                <td className="py-2 pr-3">다섯 묶음(결정 기록·정답 사례·대응표·절차서·확인자)</td>
                <td className="py-2 pr-3">내부가 혼자 못 고침, 반출 형식</td>
                <td className="py-2">2차 보도, 컨설턴트 글, 분석가 인용</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">12 이후</td>
                <td className="py-2 pr-3">확장 또는 손 떼기, 제품팀에 일반화 후보 전달</td>
                <td className="py-2 pr-3">회고, 재사용할 부품 목록</td>
                <td className="py-2 pr-3">끝내지 않고 연장만 반복</td>
                <td className="py-2">구성</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="disagreements" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 사람마다 다르게 하는 다섯 일</h2>
        <ShortExplainer spec={HEAD_DIS} />
        <div className={PROSE}>
          <p className="leading-7">
            위 12주는 정해진 답이 아니라 선택의 모음이다. 읽은 글에서 서로 다르게 말하는 곳이 다섯 군데 있었고, 어느 쪽이 맞는지는 일하는 곳의 사정에 달려 있었다.
          </p>
          <p className="leading-7">
            첫째는 범위다. 한 회사 임원은 범위가 늘어나는 것을 고객에게 풀 문제가 더 있다는 신호로 반겨 워크플로 단위로 값을 매겼고, 선을 긋는 일은 엔지니어가 아니라 그 관리자의 몫이라고 했다. 반대로 한 현장 출신 필자는 모든 요청에 예라고 하면 팀이 닳아 없어진다며, 예가 싸지도록 시스템을 만들되 거절은 이 고객에게도 이득이 없고 다음 고객에게 쓰일 가능성도 없을 때 하나로 족하다고 한다.
          </p>
          <p className="leading-7">
            둘째는 한 고객에게 얼마나 깊이 들어가느냐다. 항공기 공장 회고의 필자는 주 3~4일 고객 사무실에서 일하는 것이 기본이었다고 쓰고, 스타트업의 한 현장 엔지니어는 고객 열 곳을 병렬로 맡아 한 주의 절반을 회의에 쓰며 월요일에는 코드를 한 줄도 못 썼다고 적는다. 이 글의 12주는 앞쪽, 곧 한 고객에 가깝고, 병렬형이라면 시범과 인계를 요일 단위로 쪼개야 한다.
          </p>
          <p className="leading-7">
            셋째는 일반화를 누구의 일로 보느냐다. 한 회고는 현장 엔지니어가 그 문제 하나를 끝까지 풀 뿐 다른 고객에게 통할지는 제품팀이 생각한다고 하는데, 제품 관리자의 글은 반대로 우회를 만들 때마다 제품화해야 하는 이유 한 문단을 올리라고 한다. 또 다른 글은 같은 기능을 세 번째 만들 때 제품으로 올린다는 규칙을 둔다. 이 글의 4절과 8절은 그 가운데쯤에 서 있다.
          </p>
          <p className="leading-7">
            넷째는 인계 뒤의 연장이다. 시장조사 회사의 분석가는 마지막 회차에 내부가 혼자 운영해야 하고 연장하지 말라고 하지만, 한 모델 회사 사례의 2차 요약은 금융사에서 기술은 6~8주에 끝났어도 신뢰를 쌓는 데 4개월이 더 걸렸다고 전한다. 12주 안에 끝낼 수 있는지는 결국 현업이 얼마나 빨리 믿게 되느냐에 달렸다.
          </p>
          <p className="leading-7">
            다섯째는 가동 책임이다. 한 필자는 사고의 90% 이상이 자기 코드가 아니라 현장의 전원·망·장비 문제였는데도 고객에게 책임을 나누자고 할 수 없어 전부 졌고, 허리케인 뒤에도 시스템을 다시 살렸다고 쓴다. 반면 컨설턴트는 운영자가 스스로 진단할 도구를 주고 넘기는 설계를 논의하면서, 이것이 만든 사람이 운영하지 않는 깨진 소유 구조라는 점을 스스로 인정한다.
          </p>
        </div>
      </section>

      <section id="critique" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 비판과 값: 컨설팅과 종속과 소진</h2>
        <ShortExplainer spec={HEAD_CRIT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 12주는 아름답게만 읽힐 수 있어서 반대편 목소리도 적어 둔다. 2024년 회고 필자는 이 직무의 원조 회사가 한동안 소프트웨어를 가장한 컨설팅 회사라고 깎아내려지곤 했다고 쓴다. 그 비판의 핵심은 현장에서 만든 것이 제품으로 돌아가느냐인데, 이 글에서는 4절과 8절에서 본 올라가는 길이 있는지가 그 점검 항목인 셈이다.
          </p>
          <p className="leading-7">
            고객 쪽의 걱정거리는 종속이다. 한 IT 매체는 시장조사 회사 분석가의 말을 빌려 마지막 시점에 아는 사람이 현장 엔지니어 한 명뿐이면 그 프로젝트는 역량이 아니라 의존을 만든 것이라고 전하고, 같은 회사가 2028년까지 기업의 70%가 높은 업체 비용과 내부 기술 부족 때문에 이런 방식의 에이전트 도입을 접게 될 것이라고 예측했다고 적는다. 예측일 뿐 확정된 일은 아니고, 9절의 다섯 묶음은 이 위험을 줄이는 한 방법일 뿐이다.
          </p>
          <p className="leading-7">
            일하는 사람에게는 소진이 따라온다. 한 필자는 코드와 보안 책임과 팀 육성을 한 사람이 같이 떠안던 시기를 두고 반쯤은 가라앉는 줄 알았는데 헤엄치고 있었다고 쓰고, 열 곳을 병렬로 맡은 엔지니어는 월요일에 코드를 한 줄도 못 쓴 채 저녁 여섯 시가 됐다고 쓴다. 이 글의 12주가 쉬워 보인다면, 한 프로젝트에서 열 장면이 다 잘 풀리는 가상 예제이기 때문일 것이다.
          </p>
        </div>
      </section>
    </>
  );
}
