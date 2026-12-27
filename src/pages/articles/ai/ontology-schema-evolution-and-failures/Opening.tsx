import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCHEMA_MEANING_CHANGE_SHORT } from "./viz/meaning.shorts";
import { SE_KINDS_SHORT } from "./viz/sections.shorts";
import { DataTable, PRE, PROSE } from "./Tables";
import { MEANING_RUN } from "./code";

/** 본문 대응: overview(1절) → kinds(2절). 숫자와 이름은 ../ontology-schema-evolution-and-failures.tsx 머리 주석의 공유 값. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 열 이름도 값도 그대로인데 대체 발주의 답이 뒤집혔다</h2>
        <ShortExplainer spec={SCHEMA_MEANING_CHANGE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2027년 1월 5일 화요일 아침, 구매팀장이 공급사 계약서를 다시 보니 마루씰의 리드타임 7일은 영업일 기준이라고 말한다. 공급 조건표에서 바뀐 칸은 하나도 없다. 열 이름은 leadTimeDays 그대로, 값도 7 그대로이고 달라진 것은 이 숫자를 읽는 사람들의 합의뿐이다(다온부품유통은 설명하려고 지어낸 유통사이고 계약 내용도 가정이다).
          </p>
          <p className="leading-7">
            그런데도 답은 뒤집힌다. 달력일로 7일이면 1월 12일에 입고되고 출하 2일을 더한 14일에 도착하니 1월 15일 약속을 맞춘다. 영업일로 7일이면 주말을 건너뛴 14일에 입고되고 16일에 도착해 하루 늦는다. 추가 비용 140,000원을 쓰고도 약속은 못 지키는 대체 발주가 나가게 된다.
          </p>
          <p className="leading-7">
            예제 허브 글은 이보다 눈에 띄는 변경을 이미 보여 줬다. 유효 기간 열을 더한 뒤 validTo &gt;= 오늘만 쓰면 3건이 0건이 되는 사고다(<Link to="/cs/ai/late-order-ontology-walkthrough#change">허브 글의 스키마 변경 절</Link>). 그쪽은 결과가 텅 비어서 알아채기라도 하지만, 뜻이 바뀌는 변경은 결과가 그럴듯하게 나와 알아챌 신호가 없다.
          </p>
        </div>
        <pre className={PRE}>{MEANING_RUN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            절 첫머리 그림의 결론은 하나다. 형식을 비교하는 검사로는 이 변경을 못 잡고 정답을 적어 둔 시험만 잡는다. 그래서 변경을 종류로 가르는 데서(2절) 출발해, 같은 변경이 저장소마다 어떻게 깨지는지 돌려 보고(3절), 도구가 잡는 몫과 못 잡는 몫을 가른다(4절).</p>
          <p className="leading-7">
            못 잡는 몫은 5절부터 7절에서 시험과 순서로 막고, 끝에서는 흔한 실패 열두 개(8절)와 온톨로지가 낡는다는 비판(9절)을 다룬다.
          </p>
        </div>
        <ContentBoundary article="ontology-schema-evolution-and-failures" />
      </section>

      <section id="kinds" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 변경에는 세 종류가 있다: 더하기, 바꾸기, 뜻 바꾸기</h2>
        <ShortExplainer spec={SE_KINDS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            스키마 변경이라고 한데 묶으면 위험한 것과 안전한 것이 섞여 무엇을 확인할지 정하기 어렵다. 여기서는 깨지는 방식이 다른 세 종류로 가른다(저자의 구분이다). 새 속성·링크·타입을 더하는 것, 있던 것의 이름·자료형·개수·키를 바꾸는 것, 이름과 형식은 그대로인데 뜻이 달라지는 것이다.
          </p>
        </div>
        <DataTable
          caption="다온부품유통의 변경 다섯 건을 세 종류로 나누면"
          head={["종류", "예", "저장", "기존 질의", "도구가 잡나"]}
          mono={false}
          min="50rem"
          rows={[
            ["더하기", "공급 조건에 validTo를 더함, 대체 가능 관계를 더함", "안 깨짐", "조용히 틀릴 수 있음(허브 글)", "닫힌 SHACL 모양만 반응(3절)"],
            ["바꾸기", "leadTimeDays의 이름을 바꿈", "저장소마다 다름", "빈 결과나 오류(3절)", "스키마가 있는 저장소는 바로 오류"],
            ["바꾸기", "한 조건에 구간 단가를 여러 개 둠(개수)", "안 깨짐", "한 조건이 두 행이 됨(3절)", "개수 제약이 있어야 반응"],
            ["바꾸기", "주문 라인의 키가 바뀜", "편집·링크·로그가 고아가 됨(7절)", "키로 조인하던 질의가 빔", "이주 지침이 있는 제품만 막음"],
            ["뜻 바꾸기", "7일이 달력일에서 영업일로", "안 깨짐", "그럴듯한 틀린 답", "정답을 적어 둔 시험만(5절)"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            한 제품의 문서(2026-12-25 확인)는 같은 문제를 다른 기준으로 가른다. 파괴적 변경을 저장된 사용자 편집이 깨지는 변경으로 좁게 정의하고, 입력 데이터소스 변경, 기본 키 변경, 속성 자료형 변경, 편집을 받은 속성의 삭제나 ID 변경을 그 목록에 올린다. 표시 이름이나 가시성 변경, 편집을 받은 적 없는 속성의 삭제는 파괴적이지 않다는 것이 문서의 설명이다.
          </p>
          <p className="leading-7">
            두 분류는 묻는 것이 다르다. 제품 문서는 저장된 값이 깨지느냐를 따지고 위 표는 읽는 쪽의 답이 틀어지느냐를 따지는데, 저장이 멀쩡해도 답은 틀릴 수 있으니 여기서는 뒤쪽 기준을 따른다.
          </p>
          <p className="leading-7">
            같은 문서에는 기본 키 속성에 이주 지침을 적용할 수 없다는 문장도 있다. 키가 바뀌는 변경은 어느 기준으로도 가장 크며, 그 이유와 대응표로 흡수하는 방법은 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link>이 다룬다. 여기서는 7절에서 한 번만 실행 결과로 확인한다.
          </p>
        </div>
      </section>
    </>
  );
}
