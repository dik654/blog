import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GATE_HEAD, INCREMENTAL_HEAD, WRONG_HEAD, CHECK_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Splink, Fellegi-Sunter model (theory guide)",
    href: "https://moj-analytical-services.github.io/splink/topic_guides/theory/fellegi_sunter.html",
    note: "2026-12-25 확인. m·u 정의, 무게식, 확률식, 독립 가정, 사전 −6.67 포함 예(문서 합 9.48, 직접 더하면 9.47)",
  },
  {
    label: "Splink, Blocking rules",
    href: "https://moj-analytical-services.github.io/splink/topic_guides/blocking/blocking_rules.html",
    note: "2026-12-25 확인. n(n−1)/2, 백만 건에 약 5천억 쌍, 엄격한 규칙의 합집합 권고, 느슨함과 비교량의 상충",
  },
  {
    label: "Palantir Foundry, Ontology anti-patterns",
    href: "https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns",
    note: "2026-12-25 확인. System silo, Kitchen sink, Department silo, God object, Time machine 정의와 처방",
  },
  {
    label: "Palantir Foundry, Ontology best practices",
    href: "https://www.palantir.com/docs/foundry/ontology/ontology-best-practices",
    note: "2026-12-25 확인. 원천 열을 그대로 복사하지 말 것, 열 이름 예(lastInspectionDate 대 dtLastInspMod). 기본 키 지침은 이 쪽에 없음",
  },
  {
    label: "Palantir Foundry, How edits are applied",
    href: "https://www.palantir.com/docs/foundry/object-edits/how-edits-applied",
    note: "2026-12-25 확인. 편집 우선이 기본, 최근 값 우선은 데이터소스별 설정, 병합 표는 새 트랜잭션 시 또는 편집이 있으면 6시간마다, 삭제 행과 편집",
  },
  {
    label: "Palantir Foundry, Schema migrations",
    href: "https://www.palantir.com/docs/foundry/object-edits/schema-migrations",
    note: "2026-12-25 확인. 기본 키 변경은 파괴적 변경이고 기본 키에는 이주 지침을 못 씀",
  },
  {
    label: "dbt, Data tests",
    href: "https://docs.getdbt.com/docs/build/data-tests",
    note: "2026-12-25 확인. 테스트는 실패한 행을 돌려주고 0행이면 통과, 기본 네 테스트, severity·store_failures 설정. 모델 계약은 이 쪽에서 확인하지 못함",
  },
  {
    label: "OpenLineage 문서",
    href: "https://openlineage.io/docs/",
    note: "2026-12-25 확인. 데이터셋·작업·실행 세 개체와 facet. 열 수준 계보 지원은 이 쪽에서 확인하지 못함",
  },
  {
    label: "OpenSanctions Pairs (arXiv 2603.11051)",
    href: "https://arxiv.org/abs/2603.11051",
    note: "2026-12-25 확인(초록). 755,540쌍, 3,000쌍 평가, F1 85.8 대 98.1, 작은 모델 약 20점 뒤짐, 문자 체계 교차 59.4 대 96.5 근처",
  },
];

/** 본문 대응: 10(gate) → 11(incremental) → 12(wrong) → 13(sources-check) → review. 숫자는 ../source-tables-to-objects-entity-resolution.tsx 머리 주석의 공유 숫자. */
export default function Gate() {
  return (
    <>
      <section id="gate" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 품질 관문: 검사가 실패한 행을 돌려준다</h2>
        <ShortExplainer spec={GATE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            맞춘 행이라고 모두 객체가 되어서는 안 된다. 표를 객체로 올리기 직전에 검사를 두고, 걸린 행은 객체로 올리지 않고 예외 목록으로 옮긴다. 유일성, 필수값, 허용 값, 참조 무결성, 표 사이의 일관성, 신선도, 어제와 비교한 분포 같은 것들이 검사의 종류다. 이 분류는 데이터 품질에서 통용되는 관행이며 이번에 원전을 열어 확인하지는 않았다.
          </p>
          <p className="leading-7">
            dbt 문서의 틀이 이 생각을 잘 보여 준다. 데이터 테스트란 실패한 행의 집합을 돌려주는 질의를 말하는데, 0행이면 통과이고(2026-12-25 확인), 기본 제공 테스트는 unique, not_null, accepted_values, relationships 네 가지다. 심각도(warn 또는 error)나 실패 행 저장 같은 것은 설정으로 두면 된다.
          </p>
          <p className="leading-7">
            예제의 발주 표에도 같은 틀을 댄다. 발주 7745는 이 글이 더한 가정으로, 구매 시스템의 주문 참조 칸에 사람이 <code>1042 2번 라인</code>이라고 적은 행이다. 아래 질의는 SQLite에서 실제로 돌렸다(실행 확인).
          </p>
        </div>
        <pre className={PRE}>{`-- 관계 검사: 정제한 발주(stg_po)의 주문 라인이 주문 라인 표에 없는 행
select p.* from stg_po p
left join so_line l on l.order_line_id = p.order_line_id
where l.order_line_id is null;
-- 결과 1행: (7745, 'P-00417', None, 'V-203', 5, '2027-01-30', 'OPEN', None)
-- 나머지 검사: unique po_id 0행, not_null part_no 0행, accepted state 0행, 발주 부품 = 라인 부품 0행`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            세 행 중 한 행이 걸렸으니 실패율은 33%이고, 이 정도면 파이프라인을 멈출 사유가 될 수도 있다. 중단과 경고의 경계는 원천 주인과 합의한 기준만 중단 사유로 삼고 나머지는 경고로 두어 추세를 보는 쪽으로 긋는다. 합의하지 않은 기준으로 멈추면 현업이 관문을 우회하기 시작한다.
          </p>
          <p className="leading-7">
            여기서 걸린 행이 객체에서 슬며시 빠져서는 안 된다. 발주 7745에는 주문 라인 링크가 없으니 Q1(오늘 약속 납기를 못 맞출 라인은?)의 답에 &quot;원인 불명&quot;으로 보여야 하는데, 조용히 빠지면 놓치는 건이 그만큼 늘기 때문이다. 그래서 파싱 실패율 자체를 지표로 두고 예외 목록을 화면에 보인다.
          </p>
          <p className="leading-7">
            dbt에는 실패한 행을 테이블에 저장하는 설정이 있지만, 같은 테스트의 새 결과가 이전 실패를 덮어쓴다고 문서에 적혀 있다. 실패 이력을 남기려면 날짜를 붙여 따로 쌓아야 한다. 모양 계약(열과 타입)과 내용 검사가 어떻게 다른지는 dbt의 모델 계약 문서를 열지 못해 다루지 않는다.
          </p>
          <p className="leading-7">
            계보는 거꾸로 올라가는 길이다. 객체의 속성이 통합 표의 어느 열에서 왔고 그 표가 정제 표와 원본 표를 거쳐 어느 원천에서 왔는지를 기록해 두는데, 값이 틀렸을 때 원인 찾기, 원천 스키마가 바뀔 때 영향 범위 알기, 개인정보가 흘러간 곳 보기의 셋에 쓴다. 공개 표준 OpenLineage는 데이터셋·작업·실행의 세 개체로 기록한다. 열 수준 계보를 그 표준이 어디까지 담는지는 열어 본 문서에서 확인하지 못했다.
          </p>
        </div>
      </section>

      <section id="incremental" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 증분 갱신과 지연: 이 화면의 데이터는 언제 것인가</h2>
        <ShortExplainer spec={INCREMENTAL_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전체를 매번 다시 올리면 단순하지만 비싸고 느리다. 증분으로 가려면 무엇이 바뀌었는지 알아야 하고, 원천의 수정 시각 열, 변경 데이터 캡처, 스냅샷 비교가 그 방법이다. 늘 구멍이 되는 것은 삭제인데, 행이 없어졌다고 알려 주는 신호가 없는 원천이 많다.
          </p>
          <p className="leading-7">
            Foundry 문서에 따르면 원천에서 행이 사라지면 그 객체도 온톨로지에서 사라지고, 삭제는 편집으로 치지 않으며, 행이 돌아오면 이전의 사용자 편집이 다시 적용된다(2026-12-25 확인). 엑셀이 행을 지우는 식이라면 이 성질이 곧바로 문제가 된다. 지워졌던 공급 조건이 돌아오면서 옛 편집까지 되살아나니까.
          </p>
          <p className="leading-7">
            지연은 구간별로 잰다. 원천이 바뀐 때부터 추출, 정제·통합, 색인, 화면까지 구간마다 시간이 걸리고 사용자가 느끼는 것은 그 합이다. ERP를 야간 파일로 받으면 추출에서 최대 24시간이 묵고 정제 40분과 색인 10분이 더해져, 화면의 주문 정보가 최대 24시간 50분 전의 것일 수 있다(설명용 가정). 그래서 화면에 &quot;이 데이터는 언제 것&quot;이라는 시각을 함께 보인다.
          </p>
          <p className="leading-7">
            사용자가 약속 납기를 고치면 온톨로지에는 곧바로 보이지만 ERP에는 다음 날 야간 배치로 반영된다. 그 사이에 원천 파일이 옛 약속일을 다시 보내면 어느 쪽이 이길지 정해야 한다. Foundry의 기본값은 편집 우선이고, 데이터소스별로 원천의 타임스탬프보다 편집이 새로울 때만 적용하도록 바꿀 수 있다. 병합 표는 새 데이터가 들어오거나 편집이 있으면 6시간마다 다시 만들어진다고 한다. 이 방식의 위험은 다음 절로 이어진다.
          </p>
        </div>
      </section>

      <section id="wrong" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 원천이 틀렸을 때 고치는 네 가지 길</h2>
        <ShortExplainer spec={WRONG_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            해오름부품의 승인 여부가 엑셀에는 &quot;심사중&quot;인데 실제로는 위원회가 이미 승인했다고 하자(가정). 이 틀린 값을 온톨로지에서 만났을 때 고칠 곳은 넷이다.
          </p>
          <p className="leading-7">
            첫째는 원천에서 고치는 것으로, 이것이 원칙이다. 온톨로지에서 본 오류를 원천 주인에게 넘기는 길, 곧 &quot;정정 요청&quot; 행위를 만들어 둬야 실제로 이 길을 쓰게 된다. 둘째는 파이프라인에서 덮는 것이다. 정정 표에 키, 속성, 바른 값, 누가, 왜, 만료일을 적고 조인하며, 소스 코드에 몰래 하드코딩하는 것이 가장 나쁘다.
          </p>
          <p className="leading-7">
            셋째는 온톨로지에서 직접 편집하는 것인데, 편집이 이기는 설정에서는 원천이 나중에 바로잡혀도 옛 편집이 남아 새 오류가 된다. 넷째는 객체로 올리지 않고 예외 목록에 두는 길이며, 이때도 틀린 줄 아는 값과 모르는 값은 구분해 표시한다.
          </p>
        </div>
        <pre className={PRE}>{`-- 두 번째 길: 정정 표를 조인하고 만료일이 지나면 원천 값으로 돌아간다
select o.offer_id,
  case when k.good_value is not null and k.expires >= :today then k.good_value else o.approval end as approval,
  case when k.good_value is not null and k.expires >= :today then 'CORRECTED' else 'SOURCE' end as origin
from offer_src o
left join correction k on k.offer_id = o.offer_id and k.prop = 'approval';
-- :today = 2027-02-01 -> S-402|P-00417 APPROVED, CORRECTED
-- :today = 2027-03-01 -> S-402|P-00417 IN_REVIEW, SOURCE   (정정이 만료되어 원천 값)
-- 실행 확인(SQLite). 정정 표의 한 줄: 구매팀 담당자(가상), 사유 "위원회 승인 1/12, 엑셀 미반영", 만료 2027-02-28`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            만료일이 있으니 정정은 영구한 하드코딩이 되지 않고, 원천이 고쳐지지 않았다면 만료일에 다시 드러난다. 그때 같은 오류가 되살아나지 않게 하려면 만료 전에 원천 주인에게 고쳐졌는지 묻는 알림이 따라와야 한다.
          </p>
          <p className="leading-7">
            승인 여부는 시간에 따라 바뀌는 값이어서 몇 월 며칠에 어떻게 알았는지도 중요하다. 이 질문은 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link>에서 이어지고, 이렇게 올린 객체에 행위를 붙이는 방법은 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위·되쓰기·권한</Link>에서 본다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={CHECK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인했는데, 문서는 요약 도구를 거쳐 읽었으므로 문장을 글자 단위로 대조하지는 못했다. 다온부품유통과 세 공급사 이름, V-402에만 발주 이력이 있다는 것, 사업자 번호 대조, m·u·λ, 비용 비율, 지연 구간 시간은 설명하려고 지어낸 가정이고, 실행 확인이라 적은 것은 파이썬 3.12와 SQLite로 같은 식을 돌려 맞춘 값이다.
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
            확인하지 못한 것도 있는데, 우선 펠레지-선터의 1969년 원 논문은 열지 못해 도구 문서의 설명으로 대신했다. 쌍 정밀도·재현율과 쌍 완전성의 원전 문헌, 데이터 품질 차원의 원전, 군집에서 약한 연결이 큰 덩어리를 만든다는 경험칙의 출처는 일반 관행으로 썼다.
          </p>
          <p className="leading-7">
            Foundry의 기본 키 지침은 이번에 연 두 문서에서 찾지 못했고, 다중 데이터소스 객체 타입과 삭제 열 처리의 세부는 확인하지 못했다. dbt 모델 계약과 OpenLineage의 열 수준 계보 역시 다루지 않은 부분이다. 운영 온톨로지 표기는 특정 제품의 문법이 아니라 이 글의 의사 표기이며, 제품 이름은 &quot;한 제품의 구현&quot;으로만 언급했다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            레코드 2,000건에서 모든 쌍은 몇 개일까? (답: 2,000 × 1,999 ÷ 2 = 1,999,000쌍, 5절)
          </p>
          <p className="leading-7">
            이름 정확 일치 무게 +9.64, 부품 이력 없음 −1.29, 사전 무게 −3.17이면 확률은 얼마일까? (답: 합 5.18, 2^5.18 ÷ (1 + 2^5.18) ≈ 0.973, 6절)
          </p>
          <p className="leading-7">
            잘못 합친 비용이 못 합친 비용의 100배라면 자동 병합 문턱은 얼마일까? (답: 100 ÷ 101 ≈ 0.990, 8절)
          </p>
          <p className="leading-7">
            발주 한 행의 주문 참조를 파싱하지 못하면 Q1 화면에는 어떻게 보여야 할까? (답: 조용히 빠지지 않고 &quot;원인 불명&quot;으로 보인다, 10절)
          </p>
          <p className="leading-7">
            ERP를 야간 파일로 받으면 화면의 주문 정보는 최대 얼마나 묵을 수 있을까? (답: 24시간에 정제 40분과 색인 10분을 더한 24시간 50분, 11절)
          </p>
        </div>
      </section>
    </>
  );
}
