import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCHEMA_BACKFILL_ORDER_SHORT } from "./viz/backfill.shorts";
import { SCHEMA_RETIRE_ORDER_SHORT } from "./viz/retire.shorts";
import { SE_EXTEND_SHORT, SE_REGRESS_SHORT } from "./viz/sections.shorts";
import { PRE, PROSE } from "./Tables";
import { BACKFILL_RUN, ORPHAN, REGRESS, REGRESS_RUN } from "./code";

/** 본문 대응: regress(5절) → backfill(6절) → extend(7절). 실행은 2026-12-25 rdflib 7.6.0·pyshacl 0.40.2, 문서 문장은 같은 날 확인. */
export default function Practice() {
  return (
    <>
      <section id="regress" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 역량 질문을 회귀 시험으로: 기대 답을 먼저 고친다</h2>
        <ShortExplainer spec={SE_REGRESS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            뜻 바꾸기를 막을 도구가 없으니 남는 방법은 정답을 적어 둔 시험이다. 예제 허브가 결정에서 뽑은 역량 질문 다섯 가운데 Q1(지연 라인), Q3(승인된 다른 공급사), Q4(맞추나와 추가 비용)는 답이 정해져 있어 그대로 시험이 된다. 답이 사람의 행위 기록인 Q5도 같은 방식으로 확장할 수 있지만 여기서는 다루지 않는다.
          </p>
        </div>
        <pre className={PRE}>{REGRESS}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            시험의 요점은 실행 순서에 있다. 변경 소식이 오면 구현보다 기대 답을 먼저 고친다. 구현은 아직 옛 계산이라 시험이 실패하고(빨강), 구현을 고치면 통과한다(초록). 아래는 이 순서를 그대로 돌린 출력이다.
          </p>
        </div>
        <pre className={PRE}>{REGRESS_RUN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            핵심은 [2]에서 Q4만 실패하는 장면이다. 구현을 먼저 고치고 시험을 나중에 맞추면 어떤 결과든 시험이 따라가니 아무것도 막지 못한다. 이 실패가 나려면 기대 답이 데이터 속 값이 아니라 업무가 정한 사실이어야 하는데, 영업일 계산을 손으로 확인해 두면 그 기대 답을 믿을 수 있다.
          </p>
        </div>
        <CalculationWalkthrough
          title="영업일 7일의 도착일 손계산"
          question="2027-01-05(화)에 발주한 마루씰의 영업일 7일 리드타임과 출하 2일을 더하면 언제 도착하고, 약속 1월 15일을 맞출 수 있을까?"
          scope="오늘 1월 5일 화요일, 리드타임 7일과 출하 2일, 약속 1월 15일은 예제 허브의 값이고 영업일로 센다는 것은 이 글의 가정이다. 공휴일은 세지 않았고 출하 2일은 달력일이다. 실행 확인: 파이썬 날짜 계산."
          steps={[
            { label: "달력일로 읽을 때", expression: "1월 5일 + 7일 = 1월 12일, + 출하 2일", result: "1월 14일 도착", reason: "허브 글의 값이며 약속 1월 15일 이내다." },
            { label: "영업일 세기 (1)", expression: "1월 6일(수) 1, 7일(목) 2, 8일(금) 3", result: "3영업일", reason: "화요일 발주의 다음 날부터 센다." },
            { label: "영업일 세기 (2)", expression: "주말(9일, 10일) 건너뜀, 11일(월) 4, 12일(화) 5, 13일(수) 6, 14일(목) 7", result: "1월 14일 입고", reason: "주말 이틀 때문에 달력일 계산보다 이틀 늦다." },
            { label: "도착일", expression: "1월 14일 + 출하 2일", result: "1월 16일", reason: "출하는 달력일로 두었다." },
            { label: "판정", expression: "1월 16일 > 1월 15일", result: "약속을 못 맞춤", reason: "달력일일 때와 달리 하루 늦다. 추가 비용 40 × 3,500은 그대로 140,000원이다." },
          ]}
          conclusion="입고일이 이틀 밀려도 도착일이 약속일을 하루 넘는 순간 대체 발주의 판정이 가능에서 불가능으로 뒤집히고, 비용은 그대로라서 화면 숫자만 보면 변화를 알 수 없다."
          caveats={["영업일 정의와 공휴일 처리, 출하 2일의 영업일 여부는 가정이며 실제 계약서가 정할 일이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            시험 데이터에는 경계도 넣어 둔다. <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link> 글은 달력일로 읽은 마지막 발주일을 1월 6일로 손으로 셌는데, 영업일로 읽으면 1월 4일 월요일이라 오늘(5일)은 이미 지났다(파이썬 날짜 계산으로 확인). 4일과 5일을 시험에 넣어 두면 하루 차이로 뒤집히는 판정도 잡힌다.
          </p>
          <p className="leading-7">
            한계도 분명하다. 시험은 적어 둔 질문만 지키므로 질문 다섯 개로 모델의 모든 변경을 덮을 수는 없다. 그래서 새 업무 질문이 생길 때마다 정답과 함께 시험 목록에 올리는 일이 모델 관리의 큰 몫이 된다.
          </p>
        </div>
      </section>

      <section id="backfill" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 더하기에도 순서가 있다: 채우고, 검사하고, 질의를 켠다</h2>
        <ShortExplainer spec={SCHEMA_BACKFILL_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            속성을 더하는 일은 안전하다고 했지만 필수로 바꾸는 순간은 다르다. 새 속성 validTo는 이미 있던 공급 조건 세 건에 값이 없으니, 값이 있어야 한다는 검사를 먼저 걸면 세 건이 전부 위반이 된다.
          </p>
        </div>
        <pre className={PRE}>{BACKFILL_RUN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            실행해 보니 기본 심각도(Violation)로 걸면 세 건이 모두 위반이고, 같은 조건을 Warning으로 걸면 보고서에는 같은 세 건이 나오되 pyshacl에서 allow_warnings를 켜면 통과로 처리된다. 경고를 허용하는 옵션이 다른 처리기에도 있는지는 확인하지 못했다.
          </p>
          <p className="leading-7">
            그래서 운영에서는 먼저 경고로 걸고, 위반 목록을 보며 백필하고, 0건이 된 날 위반으로 올리고, 맨 마지막에 새 질의를 켠다. 질의부터 켜면 허브 글에서 본 대로 validTo가 없는 기존 조건이 모조리 빠진다.
          </p>
          <p className="leading-7">
            백필할 값은 지어내지 않는다. 빈 칸에 가장 먼 날짜를 채우면 검사는 통과해도 만료 없음이라는 새 뜻이 생기니, 빈 값이 모름인지 해당 없음인지 아직 정해지지 않음인지부터 구분한다(<Link to="/cs/ai/ontology-identifiers-time-history#units">단위와 빈 값의 뜻</Link>).
          </p>
          <p className="leading-7">
            한 제품의 이주 도구에도 값 채우기가 있는데, 문서에 따르면 값이 설정되지 않은 객체에만 적용하고 명시적으로 null을 넣은 값은 덮어쓰지 않는다(2026-12-25 확인).
          </p>
        </div>
      </section>

      <section id="extend" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 고치지 말고 확장하고, 지울 때는 두 쪽을 함께 둔다</h2>
        <ShortExplainer spec={SE_EXTEND_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            개수 바꾸기를 겪어 보면 같은 속성에 값을 더하기보다 새 개체로 빼는 편이 안전하다는 것이 보인다. 한 제품의 설계 문서가 이 원칙에 이름을 붙였는데, 현장에서 검증되어 쓰이는 핵심 타입은 고치지 말고 연결된 확장 타입이나 새 인터페이스로 넓히라는 것이다(그 회사의 권고, 2026-12-25 확인).
          </p>
          <p className="leading-7">
            문서의 예는 장비 타입에 인증 속성 네 개를 직접 더하는 대신 장비 인증이라는 연결 타입을 붙이는 것이다. 우리 예라면 구간 단가를 같은 속성에 더하지 않고 공급 조건에 연결되는 구간 단가 개체(조건, 최소 수량, 단가)로 둔다. 옛 속성은 기본 단가로 남고, 구간이 없는 조건에는 옛 질의가 여전히 한 행을 돌려준다.
          </p>
          <p className="leading-7">
            대가도 있다. 새 질문은 두 곳을 읽어야 하고, 구간이 없으면 기본 단가를 쓴다는 규칙을 모든 소비자가 알아야 한다. 그 규칙은 질의나 함수 한 곳에 두고 나머지가 거기를 부르게 해야 흩어지지 않는다.
          </p>
          <p className="leading-7">
            지울 때의 순서는 저자가 정리한 것이다. 새 속성을 더하고, 옛것과 새것을 함께 제공하고, 소비자(질의, 행위의 제출 기준, 화면 필터, 에이전트 도구의 설명)를 하나씩 옮기고, 옛것에 폐기 표시를 한 뒤, 사용이 0인 것을 확인하고 삭제한다. 앞쪽 두 걸음을 건너뛰고 바로 지우면 소비자가 하나라도 남았을 때 3절의 이름 바꾸기 사고가 난다.
          </p>
        </div>
        <ShortExplainer spec={SCHEMA_RETIRE_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 순서를 돕는 표시는 제품 문서에도 있다. 한 제품은 객체 타입·속성·링크 타입마다 활성, 실험, 폐기, 예시 상태(객체 타입에는 승격도 있다)를 두고, 폐기 상태에는 사유, 삭제 예정 기한, 대체할 자원을 적게 한다. 활성 상태의 자원은 삭제와 API 이름 변경이 막혀 있다고 한다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            dbt도 같은 흐름을 권한다. 모델 버전과 deprecation_date로 새 버전을 개발해 최신으로 올리고, 옛 버전의 폐기를 예고한 뒤 참조를 갱신하고 나서 제거하는 방식이다(1.6부터, 같은 날 확인).
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">기본 키는 어떻게 되나</h3>
        <div className={PROSE}>
          <p className="leading-7">
            키가 바뀌는 날의 피해는 숫자로 한 번 보자. 영업이 약속 납기를 고친 편집 기록은 라인 키에 매달려 있는데, ERP 교체로 SO-1042_2의 키가 새 형식으로 바뀌면 편집이 가리킬 라인이 사라진다.
          </p>
        </div>
        <pre className={PRE}>{ORPHAN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            값 하나가 아니라 사람이 한 판단이 갈 곳을 잃으니 이름 바꾸기보다 무겁다. 옛 키와 새 키의 대응표를 두고 정본 키를 그대로 유지하는 방법은 <Link to="/cs/ai/ontology-identifiers-time-history#key-change">번호 체계가 바뀌는 날</Link>이 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
