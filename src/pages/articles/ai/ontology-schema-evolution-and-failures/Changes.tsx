import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SE_STORES_SHORT, SE_TOOLS_SHORT } from "./viz/sections.shorts";
import { DataTable, PRE, PROSE } from "./Tables";
import { CLOSED, LINT, RENAME, SYMMETRIC, TIERS } from "./code";

/** 본문 대응: notations(3절) → tools(4절). 실행 결과는 2026-12-25 rdflib 7.6.0·pyshacl 0.40.2·owlrl 7.6.2·kuzu 0.11.3·sqlite3. 문서 문장은 같은 날 열어 확인. */
export default function Changes() {
  return (
    <>
      <section id="notations" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 같은 변경이 저장소마다 다르게 깨진다</h2>
        <ShortExplainer spec={SE_STORES_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            같은 변경도 저장소가 스키마를 얼마나 아느냐에 따라 시끄럽게 깨지기도 하고 조용히 깨지기도 해서 변경 넷을 실제로 돌려 봤다. 첫 번째는 이름 바꾸기다. leadTimeDays를 leadTimeCalendarDays로 바꾼 뒤에도 옛 이름으로 묻는 질의가 어딘가에 남아 있다고 해 보자.
          </p>
        </div>
        <pre className={PRE}>{RENAME}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            노드 테이블을 먼저 만들어야 하는 Kùzu와 열이 정의된 SQLite는 옛 이름을 바로 오류로 알린다. 스키마가 없는 RDF는 없는 속성을 물어도 그냥 빈 결과를 돌려주는데, 빈 결과는 대체 후보가 없다는 뜻으로도 읽혀 대체 발주 화면이 말없이 비게 된다.
          </p>
          <p className="leading-7">
            그래서 스키마가 없는 쪽에서는 시험이 시끄러운 실패를 대신해야 한다. 질의마다 &quot;이 데이터에서는 적어도 한 건은 나와야 한다&quot;는 기대 건수를 두면, 이름이 바뀐 날 빈 목록이 곧바로 실패로 보인다.
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">개수 바꾸기: 조건 하나에 단가가 둘</h3>
        <div className={PROSE}>
          <p className="leading-7">
            수량 구간 단가가 새 요구로 들어왔다고 해 보자(100개 이상이면 17,500원이라는 것은 이 글이 더한 가정이다). 가장 손쉬운 방법은 같은 속성에 값을 하나 더 적는 것인데, 그러면 &quot;조건 하나가 한 행&quot;이라는 옛 질의의 가정이 깨진다.
          </p>
        </div>
        <pre className={PRE}>{TIERS}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            저장은 멀쩡하고 오류도 없다. 다만 한 조건이 두 행으로 나와 추가 비용이 140,000원과 100,000원 둘로 보이고, 싼 쪽을 고르는 화면이라면 17,500원이 40개 주문에는 적용되지 않는데도 100,000원이 채택된다. 구간 단가는 같은 속성에 얹지 말고 별도 개체로 두는 편이 안전하다(7절).
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">더하기: 닫힌 모양은 새 속성을 위반으로 본다</h3>
        <div className={PROSE}>
          <p className="leading-7">
            SHACL 모양을 닫아 두면(sh:closed) 선언하지 않은 속성이 하나만 있어도 위반이다. 더하기가 소리 없이 지나가지 못하고 모양부터 고치게 만드니 변경 관리에는 도움이 된다.
          </p>
        </div>
        <pre className={PRE}>{CLOSED}</pre>
        <h3 className="mb-3 mt-8 text-xl font-semibold">더하기: 대체 관계를 대칭이고 추이로 선언하면</h3>
        <div className={PROSE}>
          <p className="leading-7">
            같은 기능의 다른 품번으로 대체할 수 있다는 관계 substitutableWith를 더했다고 해 보자(P-00418과 P-00419는 이 글이 더한 가정 부품이다). OWL로 대칭과 추이를 선언하면 추론기가 후보를 늘린다.
          </p>
        </div>
        <pre className={PRE}>{SYMMETRIC}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            P-00417에서 바깥으로 묻는 질의라 대칭만으로는 후보가 그대로이고, 추이까지 더하면 자기 자신과 두 걸음 건넌 P-00419가 후보에 든다. 호환이 추이적인지는 현업이 정할 일이다. A가 B를 대신하고 B가 C를 대신해도 A가 C를 대신한다는 보장은 없으니, 이 선언 하나가 대체 발주의 정답을 바꾼다.
          </p>
          <p className="leading-7">
            그러니 추론이 새로 만드는 결론까지 변경의 영향 범위로 봐야 한다. 추론과 검사의 관계는 <Link to="/cs/ai/owl-inference-shacl-validation-sparql">OWL·SHACL 글</Link>이 다룬다.
          </p>
        </div>
      </section>

      <section id="tools" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 도구가 잡는 것과 못 잡는 것</h2>
        <ShortExplainer spec={SE_TOOLS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            변경을 막아 준다는 도구들도 막는 범위는 저마다 다르다. 두 제품 문서와 직접 실행해 본 것을 한 표로 모았는데, 문서의 문장은 2026-12-25에 직접 열어 확인했고 표의 마지막 열이 그 근거다.
          </p>
        </div>
        <DataTable
          caption="안전장치 다섯 개의 범위"
          head={["장치", "잡는 변경", "못 잡는 변경", "근거"]}
          mono={false}
          min="52rem"
          rows={[
            ["데이터 모델 계약(dbt)", "빌드 때 열 이름·자료형 일치를 검사하고, 이전 상태와 비교해 열 삭제, 자료형 변경, 제약 삭제나 수정, 계약된 모델 삭제를 파괴적 변경으로 보고", "열 추가(목록에 없음), 값의 뜻, 값의 내용", "dbt 문서. 계약은 모양이고 데이터 테스트는 내용이라고 문서가 구분"],
            ["이주 지침(한 제품, 문서상 객체 저장소 2판의 기능)", "입력 데이터소스·기본 키·자료형 변경, 편집을 받은 속성의 삭제나 ID 변경을 자동으로 감지하고 이주를 정의할 때까지 저장을 막음", "값의 뜻, 기본 키 속성에 대한 이주(지원하지 않는다고 문서가 적음)", "그 제품의 스키마 변경 문서"],
            ["닫힌 SHACL 모양", "선언하지 않은 새 속성", "빈 값, 값의 뜻", "3절 실행"],
            ["점검 질의", "오타 속성, 거의 안 채워지는 속성", "값의 뜻", "아래 실행"],
            ["회귀 시험", "시험에 적은 질문의 답이 바뀌는 모든 변경", "시험에 없는 질문", "5절 실행"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            점검 질의 두 개는 만들기 쉬운데 뜻밖에 자주 걸린다. 앞의 것은 속성마다 채워진 건수를 세어 promiseDate가 2건인데 promiseDat이 1건인 식의 오타를 드러내고, 뒤의 것은 선언한 속성 목록에 없는 속성이 데이터에 있는지 찾는다. 오타가 오류 없이 저장돼 쌓이는 RDF 쪽에 특히 필요하다.
          </p>
        </div>
        <pre className={PRE}>{LINT}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 읽어야 할 것은 마지막 줄이다. 값의 뜻이 바뀌는 변경은 앞의 네 장치가 모두 지나친다. 이 몫을 맡는 것이 회귀 시험인데, 어떤 모양이어야 하는지는 다음 절에서 보자.
          </p>
        </div>
      </section>
    </>
  );
}
