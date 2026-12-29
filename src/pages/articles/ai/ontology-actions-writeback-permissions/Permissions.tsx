import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { APPROVAL_CHAIN_SHORT } from "./viz/approval.shorts";
import { PERMISSIONS_HEAD, RECONCILE_HEAD, CHECK_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Palantir Foundry: 웹훅", href: "https://www.palantir.com/docs/foundry/action-types/webhooks", note: "되쓰기 웹훅은 다른 규칙보다 먼저, 실패하면 변경 없음, 행위당 하나, 출력 사용 가능, 외부 성공·내부 실패가 남음. 부작용 웹훅은 변경 뒤, 여러 개, 순서 없음, 실패가 사용자에게 안 보임. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 행위 권한", href: "https://www.palantir.com/docs/foundry/action-types/permissions", note: "제출 조건(객체·링크 타입과 데이터소스를 볼 수 있어야 함), 제출 기준(사용자·그룹과 파라미터 값 조합), 행·열 제한은 읽기에만 적용, 표식과 짝짓기, 행위 로그 권한. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 편집이 적용되는 방식", href: "https://www.palantir.com/docs/foundry/object-edits/how-edits-applied", note: "편집 우선이 기본, 최근 값 우선 대안, 원천 행이 사라질 때, 행위 삭제, 병합 빌드 6시간, 편집은 색인에 즉시 반영. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 행위 로그", href: "https://www.palantir.com/docs/foundry/action-types/action-log", note: "성공한 제출만 기록, 필수 칸(행위 RID·판·시각·제출자·바뀐 객체 기본 키)과 선택 칸(파라미터 값), 되돌림 여부 기록. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 객체 보안 관리", href: "https://www.palantir.com/docs/foundry/object-permissioning/managing-object-security", note: "객체·속성 보안 정책, 제한 뷰, 다중 데이터소스 객체. 세부 통제가 파생 결과에 안 따라감. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 행위 개요", href: "https://www.palantir.com/docs/foundry/action-types/overview", note: "행위는 변경 묶음이고 하나가 트랜잭션. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 설계 안티패턴", href: "https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns", note: "행위 난립: 객체 타입 하나에 행위 10개 넘음, 설정 행위의 나열. 2026-12-25 확인(요약 도구)" },
  { label: "Stripe API: Idempotent requests", href: "https://docs.stripe.com/api/idempotent_requests", note: "같은 키 재시도는 처음 응답 반환, 키 최대 255자, v1에서 24시간 뒤 삭제, 다른 매개변수는 오류. 2026-12-25 확인" },
];

/** 본문 대응: 7(permissions) → 8(approval) → 9(reconcile) → 10(sources-check) → review. 숫자는 ../ontology-actions-writeback-permissions.tsx 머리 주석의 공유 숫자. */
export default function Permissions() {
  return (
    <>
      <section id="permissions" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 권한은 두 층이고 읽기와 쓰기는 따로다</h2>
        <ShortExplainer spec={PERMISSIONS_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            권한을 설계할 때 먼저 갈라야 하는 것은 층이다. 객체 타입·링크 타입·행위 타입의 정의를 누가 고치느냐(스키마 층)와 객체의 실제 값을 누가 보고 누가 고치느냐(값 층)는 다른 문제다. 값 층은 뒷받침 데이터소스의 보기 권한을 물려받는 것이 기본이며, 행 수준은 객체 보안 정책이나 제한 뷰로, 열 수준은 속성 보안 정책이나 열마다 다른 데이터소스를 한 객체에 매핑하는 방식으로 건다(한 제품 문서, 2026-12-25 확인).
          </p>
          <p className="leading-7">
            다온부품유통에 대입해 보자. 구매담당은 모든 주문 라인과 단가를 보고 대체 발주를 제출한다. 영업담당은 자기 고객의 주문 라인만 보고(행 제한), 매입 단가 열은 가려진 채(열 제한) 약속 납기 변경을 제출한다. 아래 표는 설명용 가정이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">누가</th>
                <th className="py-2 pr-3">주문 라인(행)</th>
                <th className="py-2 pr-3">unitPriceKrw(열)</th>
                <th className="py-2 pr-3">directAlternateSupply</th>
                <th className="py-2">revisePromiseDate</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">구매담당</td><td className="py-2 pr-3">전체</td><td className="py-2 pr-3">보임</td><td className="py-2 pr-3">제출</td><td className="py-2">불가</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">영업담당</td><td className="py-2 pr-3">담당 고객만</td><td className="py-2 pr-3">가림</td><td className="py-2 pr-3">불가</td><td className="py-2">제출(새 약속일 &gt; 오늘, 사유 필수)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">구매팀장</td><td className="py-2 pr-3">전체</td><td className="py-2 pr-3">보임</td><td className="py-2 pr-3">제출, 승인 행위 제출</td><td className="py-2">불가</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표에서 놓치기 쉬운 곳이 두 군데 있다. 첫째, 같은 문서는 행·열 제한이 읽는 순간에만 적용되고 행위의 쓰기에는 확장되지 않는다고 명시한다. 영업담당이 못 보는 행이라고 그 행에 대한 쓰기까지 자동으로 막힌다고 믿으면 안 되고, 쓰기 통제는 제출 기준과 표식(마킹)으로 따로 걸어야 한다. 제출 기준은 사용자·그룹과 파라미터 값을 조합해 건다고 하는데, 객체의 속성(담당 고객 여부)까지 견줄 수 있는지는 제품마다 확인할 일이다.
          </p>
          <p className="leading-7">
            둘째, 가림은 파생물을 따라가지 않는다. 문서가 밝히듯 세부 행·열 통제는 내려받거나 파생시킨 결과에는 이어지지 않으니, 단가를 가려 놓아도 구매담당이 엑셀로 내려받아 영업에 전달하면 가림은 거기서 끝난다. 표식 기반 통제와 짝을 짓는 까닭이다. 또 행위에 로그가 있으면 제출자는 로그 객체 타입에도 권한이 있어야 하며, 없으면 제출 자체가 실패한다.
          </p>
          <p className="leading-7">
            에이전트에게 같은 행위를 쥐여 줄 때도 이 표를 그대로 적용해야 한다. 에이전트의 권한은 호출한 사용자 권한의 부분집합이 되는 구성이 기본값이고, 그 이야기는 <Link to="/cs/ai/ontology-as-agent-tools">에이전트 도구</Link> 글에서 한다.
          </p>
        </div>
      </section>

      <section id="approval" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 제안하고, 승인하고, 실행한다</h2>
        <ShortExplainer spec={APPROVAL_CHAIN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            140,000원을 더 쓰는 지시를 담당자 혼자 눌러도 될까? 다온부품유통이 추가 비용 100,000원을 넘으면 구매팀장이 승인하기로 했다고 가정해 보자(설명용 규칙이다). 그러면 SO-1042/2의 대체에는 승인이 필요하고 행위는 셋으로 나뉜다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">행위</th>
                <th className="py-2 pr-3">누가</th>
                <th className="py-2">무엇이 바뀌나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">proposeAlternateSupply</td><td className="py-2 pr-3">구매담당(또는 에이전트)</td><td className="py-2">초안 발주(PROPOSED)와 계산한 추가 비용 140,000원 기록. 구매 시스템은 부르지 않음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">approveAlternateSupply</td><td className="py-2 pr-3">구매팀장</td><td className="py-2">초안 승인 표시. 제출 기준에 제출자 ≠ 제안자</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">directAlternateSupply</td><td className="py-2 pr-3">구매담당</td><td className="py-2">승인된 초안만 실행. 구매 시스템 호출 먼저(앞의 순서)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            행위가 늘어난 것 아니냐고 물을 수 있다. 3절의 판정으로 보면 사람이 따로 판단하니 행위도 따로다. 제안은 값싼 쓰기라 에이전트에게 맡겨도 위험이 작고, 승인은 사람의 몫이며, 외부 시스템을 건드리는 것은 실행뿐이다. 제안하는 쪽이 에이전트이고 승인하는 쪽이 사람인 구성을 기본값으로 삼는 이유가 여기 있다.
          </p>
          <p className="leading-7">
            이때 규칙이 코드에 숨지 않게 한다. 100,000원이라는 한도는 제출 기준의 파라미터 조건으로 적고, 그 한도를 바꾸는 사람이 누구인지(스키마 층 권한)도 함께 정해 둔다.
          </p>
        </div>
      </section>

      <section id="reconcile" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 대사 작업과 되돌리기</h2>
        <ShortExplainer spec={RECONCILE_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            순서를 아무리 잘 짜도 어긋난 짝은 생기므로, 하루 한 번 두 쪽을 맞춰 보는 대사 작업을 둔다. 구매 시스템의 요청 목록과 온톨로지의 REQUESTED 발주를 요청 번호로 맞대는 것인데 어긋나는 모양은 세 가지다. 아래는 지어낸 표 몇 줄로 돌려 본 결과다(SQLite, 실행 확인).
          </p>
        </div>
        <pre className={PRE}>{`구매 시스템엔 있고 온톨로지엔 없는 요청: REQ-0001            -- ② 외부 성공·내부 실패
온톨로지엔 있고 요청 번호가 없는 REQUESTED 발주: PO-9003      -- 호출 기록이 없는 발주
요청 번호는 있는데 구매 시스템에 없는 발주: (없음)           -- 외부에서 취소됐거나 번호 오기`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            첫 줄의 REQ-0001은 같은 멱등 키로 행위를 다시 적용하면 풀린다. 다만 사람이 눈으로 확인하고 적용하는 편이 안전하며, 자동 수정은 멱등이 보장될 때만 한다. 둘째 줄은 요청이 나갔는지조차 모르는 발주라서 구매팀에 확인해야 하는 건이다.
          </p>
          <p className="leading-7">
            조사할 때 걸림돌이 하나 있다. 문서에 따르면 행위 로그는 성공한 제출만 기록하고, 실패한 제출과 행위 밖의 편집은 남기지 않는다. 실패한 시도를 추적하려면 구매 시스템 호출 쪽 기록(키, 시각, 응답)을 따로 남겨야 한다는 뜻이다.
          </p>
          <p className="leading-7">
            되돌리기는 더 조심스럽다. 같은 문서가 로그에 되돌림 여부와 시각이 기록된다고 적지만, 되돌림이 외부에 낸 구매 요청까지 취소하는지는 공개 문서에서 확인하지 못했다. 그래서 밖에 나간 일은 취소 호출을 먼저 하고 온톨로지 상태를 복원하는 별도의 보상 행위(예: cancelAlternateSupply)로 설계하는 편이 안전하다는 것이 일반 실무의 판단이다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="10" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={CHECK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 문서는 2026-12-25에 직접 열었고 대부분 요약 도구를 거쳐 읽었다. 본문에서 제품 이름 대신 &quot;한 제품&quot;이라 적은 것은 한 제품의 구현을 예로 든 것이라는 뜻이며, 다른 제품은 동작이 다를 수 있다. 다온부품유통, 구매 시스템, 요청 번호, 시각, 공급사 이름과 모든 숫자는 설명하려고 지어낸 것이다.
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
            확인하지 못한 것도 있다. 행위 되돌리기 문서(되돌림이 외부 호출을 어떻게 다루는지)는 찾지 못했고, 속성 보안 정책으로 가려진 값이 숨김으로 보이는지 빈 값으로 보이는지는 문서에 없었으며, 의사 표기의 행위 정의는 실행해 보지 않은 것이다. 시나리오 셋과 대사 질의는 가짜 시스템과 SQLite로만 돌렸다. 6절의 시각 표도 문서의 규칙을 가정한 값에 대입한 것이지 실제 제품에서 돌려 본 결과가 아니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            구매 시스템이 요청을 받은 직후 온톨로지 쓰기가 실패했다. 구매 담당이 단추를 다시 누르면, 멱등 키가 없을 때와 있을 때 각각 어떻게 될까? (답: 없으면 요청이 두 건, 있으면 같은 REQ-0001을 돌려받아 온톨로지만 적용된다, 5절)
          </p>
          <p className="leading-7">
            약속 납기를 01-22로 고친 뒤 ERP에서 같은 행의 상태만 고쳤다면, 최근 값 우선 전략에서 온톨로지의 값은 무엇일까? (답: 원천 타임스탬프가 편집보다 새로워 01-15로 되돌아간다, 6절)
          </p>
          <p className="leading-7">
            행·열 제한으로 단가를 가린 영업담당이 행위를 제출할 때 그 제한이 쓰기도 막아 줄까? (답: 문서는 읽기에만 적용된다고 하므로 쓰기는 제출 기준과 표식으로 따로 건다, 7절)
          </p>
          <p className="leading-7">
            행위 로그에서 Q5의 답이 &quot;그때 본 지연 일수&quot;를 포함하게 하려면 무엇을 해야 할까? (답: 제출하는 순간의 값을 파라미터로 받아 선택 칸을 켜 둔다, 2절)
          </p>
        </div>
      </section>
    </>
  );
}
