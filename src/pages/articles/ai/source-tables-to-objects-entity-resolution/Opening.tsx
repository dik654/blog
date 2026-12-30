import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SOURCE_PIPELINE_SHORT } from "./viz/pipeline.shorts";
import { OPENING_HEAD, ORIGINS_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(origins) → 0(pipeline). 숫자는 ../source-tables-to-objects-entity-resolution.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 품번이 세 가지로 적혀 있어서 표를 합칠 수 없다</h2>
        <ShortExplainer spec={OPENING_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            다온부품유통의 구매 담당자는 아침마다 ERP에서 미출고 주문을, 구매 시스템에서 미입고 발주를 내려받아 엑셀 한 장에 붙인다. 이 일에 하루 40분을 쓰는데, 회사도 공급사도 설명하려고 지어낸 이름이다.
          </p>
          <p className="leading-7">
            시간을 잡아먹는 범인은 품번이다. 같은 부품이 ERP에는 <code>P-00417</code>, 구매 시스템에는 <code>417</code>, 구매팀 엑셀에는 <code>P-417</code>로 적혀 있으니 VLOOKUP이 비어 나오고, 그때마다 손으로 고치는데도 주에 두세 건은 놓친다.
          </p>
          <p className="leading-7">
            이 표들을 온톨로지 객체로 올린다고 하면 흔히 표 하나를 객체 타입 하나로 옮기는 일을 떠올린다. 그런데 실제로 정해야 하는 것은 무엇이 같은 것인지, 같다는 판정을 어디에 남길지, 틀린 행이 들어오면 어디서 막을지다.
          </p>
          <p className="leading-7">
            그래서 표 세 장을 놓고 이 세 가지를 하나씩 손으로 계산해 본다. 확률과 비용에 쓰는 숫자는 전부 설명하려고 정한 가정이며, 파이썬과 SQLite로 돌려 맞춰 본 값에는 &quot;실행 확인&quot;이라고 적었다.
          </p>
          <p className="leading-7">
            예제의 결정과 표 전체는 <Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 하나로 따라가는 온톨로지</Link>에서 볼 수 있고, 개체를 어떻게 고르는지는 <Link to="/cs/ai/ontology-design-from-decisions">결정에서 거꾸로 설계하기</Link>, 정본 키와 대응표가 왜 필요한지는 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link>에 있다. 글에서 뽑은 문장 속 이름을 짝짓는 일은 <Link to="/cs/ai/knowledge-graph-construction">Knowledge Graph 구축</Link>이 다루니 여기서는 업무 표의 행을 맞추는 쪽만 본다.
          </p>
        </div>
        <ContentBoundary article="source-tables-to-objects-entity-resolution" />
      </section>

      <section id="origins" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 표를 올리기 전에 원천마다 적어 둘 여덟 가지</h2>
        <ShortExplainer spec={ORIGINS_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            표 세 장을 열기 전에 시스템마다 같은 질문을 적어 둔다. 어떤 업무 사건이 행을 만드는지, 키는 누가 발번하는지, 행이 고쳐지는지 쌓이기만 하는지, 삭제는 지우는 것인지 표시만 하는 것인지, 어떻게(API·복제·파일) 얼마나 자주 꺼내는지, 시간대와 코드표 위치는 어디인지, 그리고 주인이 누구인지까지다. 특정 문서에서 가져온 목록이 아니라 일반적인 실무 관행이다.
          </p>
          <p className="leading-7">
            엑셀도 시스템으로 친다. 구매팀 공급사 조건표처럼 정본이 엑셀에만 있는 일이 흔한데, 누가 언제 고치는지 정하지 않은 파일이라면 온톨로지의 리드타임과 단가에는 주인이 없는 셈이다. 값이 틀려도 물어볼 사람이 없으니까.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">질문</th>
                <th className="py-2 pr-3">ERP 주문 라인 표</th>
                <th className="py-2 pr-3">구매 시스템 발주 표</th>
                <th className="py-2">구매팀 엑셀</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">행을 만드는 사건</td>
                <td className="py-2 pr-3">주문 라인 접수</td>
                <td className="py-2 pr-3">발주 확정</td>
                <td className="py-2">공급사와 조건 합의</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">키</td>
                <td className="py-2 pr-3">so_no + line_no (ERP가 발번)</td>
                <td className="py-2 pr-3">po_id (구매 시스템이 발번)</td>
                <td className="py-2">없음, 공급사명과 품번</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">고쳐지나</td>
                <td className="py-2 pr-3">고쳐짐(약속일, 상태)</td>
                <td className="py-2 pr-3">고쳐짐(입고 예정일)</td>
                <td className="py-2">덮어씀, 이력 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">삭제</td>
                <td className="py-2 pr-3">상태를 CANCELLED로</td>
                <td className="py-2 pr-3">행 삭제 여부 확인 필요</td>
                <td className="py-2">행을 지움</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">꺼내는 법과 주기</td>
                <td className="py-2 pr-3">야간 파일</td>
                <td className="py-2 pr-3">API 조회</td>
                <td className="py-2">공유 폴더의 파일</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">주인</td>
                <td className="py-2 pr-3">영업·ERP 운영</td>
                <td className="py-2 pr-3">구매 시스템 운영</td>
                <td className="py-2">정해지지 않음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 칸은 이 글이 예제에 맞춰 채운 가정이다. 마지막 줄이 &quot;정해지지 않음&quot;으로 남는 것이 가장 위험해서, 엑셀 정본은 누가 맡을지 정하거나 아니면 그 속성을 올리지 않는다. 시스템마다 이 표를 채우다 보면 어느 열을 속성으로 올릴지도 저절로 가려진다.
          </p>
        </div>
      </section>

      <section id="pipeline" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 표 세 장이 객체가 되기까지, 먼저 그림으로</h2>
        <ShortExplainer spec={SOURCE_PIPELINE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전체 길을 한 번 훑고 나서 단계마다 손으로 계산한다. 위 그림의 점은 값이 한 단계씩 넘어가는 모습이고, 4절부터 상자를 하나씩 연다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            층을 나누는 까닭은 틀린 곳을 찾기 위해서다. 원본은 형식만 통일한 채 그대로 두고, 정제에서 타입·단위·코드를 맞추고, 통합에서 여러 원천의 행을 한 개체로 묶어 정본 키를 붙인 뒤, 통합한 표 하나로 객체 타입 하나를 뒷받침한다. 값이 이상하면 이 순서를 거슬러 올라가며 어느 층에서 틀어졌는지 본다.
          </p>
          <p className="leading-7">
            통합 층을 건너뛰면 한 개체가 원천마다 다른 객체 타입이 된다. Palantir Foundry 문서는 이 설계 안티패턴을 &quot;system silo&quot;라 부르며, 객체 타입은 하나만 두고 원천들을 합치는 파이프라인이 뒷받침하게 하라고 권한다(2026-12-25 확인). 추출 시각·감사 열·내부 ID 같은 기술 열까지 속성으로 올리는 것은 &quot;kitchen sink&quot;이므로, 그런 열은 뒷받침 표에만 둔다.
          </p>
          <p className="leading-7">
            같은 문서군의 모범 사례 쪽은 열 이름을 그대로 복사하지 말라며 <code>equipment.lastInspectionDate</code>가 <code>equipment.dtLastInspMod</code>보다 낫다는 예를 든다. 이 예제에 대입하면 ERP의 <code>promise_dt</code>는 <code>promiseDate</code>로, 한 행에 같이 든 <code>so_no</code>와 <code>cust_cd</code>는 주문 객체로, 라인 번호와 수량은 주문 라인 객체로 갈라진다.
          </p>
        </div>
      </section>
    </>
  );
}
