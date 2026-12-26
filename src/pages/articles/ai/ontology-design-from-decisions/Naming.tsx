import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import { DD_NAMING_HEAD } from "./viz/heads.shorts";
import { DD_DRILL_HEAD } from "./viz/heads.shorts";
import { DD_CHECK_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Palantir Foundry: 온톨로지 설계 모범 사례", href: "https://www.palantir.com/docs/foundry/ontology/ontology-best-practices", note: "원칙 넷의 우선순위, 원천이 아니라 현실을 모델링, 이름 예시, 인터페이스 대 깊은 상속, 파일 한 장의 개체 셋. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 설계 안티패턴", href: "https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns", note: "행위 난립, 타임머신, 신 객체, 부엌 싱크대, 모호한 이름, 시스템 사일로. 2026-12-25 확인(요약 도구)" },
  { label: "Palantir Foundry: 설계 검증", href: "https://palantir.com/docs/foundry/ontology/ontology-design-validation/", note: "만들지 않은 사람에게 시키기, 기록 항목, 사람과 에이전트 결과 네 갈래, 합격선 숫자가 없음. 2026-12-25 확인(요약 도구)" },
  { label: "TOVE 역량 질문 방법론 (Grüninger & Fox, 1995)", href: "https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf", note: "동기 시나리오 → 비공식 역량 질문 순서. 스캔 PDF라 이번 작업에서는 글자를 읽지 못했고 조사 노트의 확인에 기댐" },
  { label: "Ontology Development 101 (Noy & McGuinness, 2001)", href: "https://protege.stanford.edu/publications/ontology_development/ontology101.pdf", note: "일곱 항목과 세 기본 규칙. 이번에는 접속이 안 돼 조사 노트의 확인에 기댐" },
];

/** 본문 대응: 7(naming) → 8(drill) → 9(sources-check) → review. 숫자는 ../ontology-design-from-decisions.tsx 머리 주석의 공유 숫자. */
export default function Naming() {
  return (
    <>
      <section id="naming" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 상속은 아끼고 이름은 업무 말로</h2>
        <ShortExplainer spec={DD_NAMING_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            개체가 일곱 개쯤 남으면 공통점을 찾아 &quot;자산&quot;이나 &quot;사물&quot; 같은 윗 타입을 만들고 싶어지는데, 참는 편이 낫다. 윗 타입은 속성의 절반이 빈 값이 되고, &quot;이 객체가 뭐냐&quot;를 종류 필드로 가려야 한다. 한 제품의 안티패턴 문서는 이를 신 객체라 부르며 속성이 150개 넘게 쌓여 대부분 빈 값인 타입을 예로 든다.
          </p>
          <p className="leading-7">
            하위 타입은 상위에 없는 속성이 있거나 제한이 다르거나 다른 관계에 참여할 때만 만든다. 점검 대상이 되고 일정을 잡는 것처럼 능력이 겹치면 깊은 상속 사슬 대신 능력 단위 인터페이스를 조합하는 편이 낫다고 같은 문서가 권한다. 다온부품유통에는 아직 겹치는 능력이 없어 이번 모델에 상속은 하나도 없다.
          </p>
          <p className="leading-7">
            이름은 업무에서 쓰는 말로 짓는다. 같은 문서가 드는 대비는 equipment.lastInspectionDate 대 equipment.dtLastInspMod인데, 이름이 스스로 설명되면 사람도 에이전트도 길을 찾는다는 취지다. 한국어 현장에서는 한글 표시 이름과 영문 API 이름을 둘 다 정하고 현업이 쓰는 다른 말은 별칭으로 등록해 둔다. 표시 이름과 별칭이 곧 에이전트가 도구를 고를 때 읽는 글이 되기 때문이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">원천 열</th>
                <th className="py-2 pr-3">API 이름</th>
                <th className="py-2 pr-3">표시 이름</th>
                <th className="py-2">별칭(지어낸 예)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">promise_dt</td><td className="py-2 pr-3">promiseDate</td><td className="py-2 pr-3">약속 납기</td><td className="py-2">납기일, 회신 납기</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">item_cd, mat_no, 엑셀 품번</td><td className="py-2 pr-3">partNo</td><td className="py-2 pr-3">품번</td><td className="py-2">자재 번호</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">eta</td><td className="py-2 pr-3">expectedReceiptDate</td><td className="py-2 pr-3">입고 예정일</td><td className="py-2">ETA</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">리드타임(20일, 5)</td><td className="py-2 pr-3">leadTimeDays</td><td className="py-2 pr-3">리드타임(일)</td><td className="py-2">조달 기간</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">단가(15,000)</td><td className="py-2 pr-3">unitPriceKrw</td><td className="py-2 pr-3">단가(원)</td><td className="py-2">매입가</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            단위와 통화를 이름에 박은 것도 같은 맥락이다. 원천 열은 &quot;20일&quot;과 &quot;5&quot;처럼 단위가 섞여 오므로 파이프라인에서 정수 일로 바꾸고 이름이 단위를 말하게 해 두면, 나중에 주 단위 표를 들여와도 헷갈리지 않는다. 이름과 키를 어디서 어떻게 안정시키는지는 <Link to="/cs/ai/ontology-identifiers-time-history">다음 글</Link>이 이어 간다.
          </p>
        </div>
      </section>

      <section id="drill" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 만들지 않은 사람과 에이전트에게 같은 질문을 시켜 본다</h2>
        <ShortExplainer spec={DD_DRILL_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            만든 사람 눈에는 모델이 늘 잘 보이기 마련이다. 그래서 설계를 확인하는 자리에는 모델을 안 만든 사람, 예컨대 이번 달에 구매팀에 온 담당자를 앉힌다. 범용 탐색 도구만 주고 전용 화면과 AI 보조는 뺀 채 질문 Q3을 준다. 한 제품의 설계 검증 문서가 권하는 방식이며, 그 문서는 질문을 모델이 이미 답하는 것에서 고르지 말고 반복되는 보고와 부서 간 정보 요청 같은 조직의 운영 리듬에서 뽑으라고 한다.
          </p>
          <p className="leading-7">
            그동안 정답 여부, 걸린 시간, 망설인 지점, 검색한 낱말, 시도한 타입과 링크, 도움 요청, 그리고 엑셀로 내보내 손으로 조인한 횟수를 기록한다. 손으로 조인했다면 빠진 관계의 신호일 가능성이 크다. 헷갈린 순간에는 무엇이 있을 거라고 기대했는지 물어본다.
          </p>
          <p className="leading-7">
            다온부품유통에서 이렇게 시켰다고 가정해 보자. 신입 담당자가 &quot;공급사 조건표&quot;를 검색했는데 객체 타입 이름이 &quot;공급 조건&quot;이라 결과가 비었다. 담당자가 기대한 이름이 구매팀 엑셀 파일 이름이었던 셈이라, 모델을 고칠 것 없이 별칭만 더하면 된다. 같은 질문을 받은 에이전트가 도구 설명의 &quot;공급사×부품의 승인된 조건&quot;을 읽고 단번에 찾았다면 아래 표의 두 번째 줄에 해당한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">사람</th>
                <th className="py-2 pr-3">에이전트</th>
                <th className="py-2">해석(문서 기준)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">성공</td><td className="py-2 pr-3">성공</td><td className="py-2">질문에 이르는 길이 눈에 띈다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">실패</td><td className="py-2 pr-3">성공</td><td className="py-2">사람 쪽 이름·별칭·설명·기본 화면을 고친다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">성공</td><td className="py-2 pr-3">실패</td><td className="py-2">업무 논리가 사람 머릿속에만 있으니 모델에 적는다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">실패</td><td className="py-2 pr-3">실패</td><td className="py-2">데이터, 링크, 의미, 업무 논리가 빠졌다</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            한 번의 실패는 예외로 보고, 같은 타입이나 관계에서 혼란이 되풀이될 때 설계 문제로 본다. 문서에 합격선 숫자는 없으니 &quot;다섯 번 중 네 번&quot; 같은 선은 팀이 정할 몫이다.</p>
          <p className="leading-7">
            질문 묶음은 버리지 말고 회귀 시험으로 남긴다. Q1~Q4의 기대 답을 15일, 마루씰 7일 18,500원, 맞춤, 140,000원으로 파일에 고정해 두면 모델을 고칠 때마다 같은 질문으로 다시 잴 수 있다. 시간이 지나면 처음 보는 질문을 더해 개선이 일반화되는지도 확인한다.
          </p>
          <p className="leading-7">
            스키마를 바꿨을 때 이 기대 답이 어떻게 흔들리는지는 별도 글의 주제이고, 같은 모델을 에이전트에게 도구로 열 때의 문제는 <Link to="/cs/ai/ontology-as-agent-tools">에이전트 도구</Link> 글에서 이어진다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={DD_CHECK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 문서는 2026-12-25에 직접 열었고 대부분 요약 도구를 거쳤다. 다온부품유통, 구매팀, 주문 번호, 공급사 이름과 모든 숫자는 설명하려고 지어낸 것이며 청솔정밀·마루씰·해오름부품은 지어낸 이름이다. 같은 상호를 검색에서 찾지 못했지만, 그것이 실존하지 않는다는 증명은 아니다.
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
            확인하지 못한 것도 적는다. 1995년 논문과 2001년 입문서의 본문 글자는 이번에 직접 대조하지 못했다. 링크 양쪽 이름을 따로 짓는 방식과 &quot;질문 묶음이 회귀 시험이 된다&quot;는 문장은 조사 노트의 확인을 따랐고, 품목 분류를 참조 데이터로 두라는 권고는 문서가 아니라 일반 실무의 판단이다. 3절의 SQL은 SQLite로만 돌렸고 RDF·그래프 엔진에서는 실행하지 않았다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            대체 후보가 해오름부품(5일, 21,000원)까지 승인된다면 Q4의 답은 어떻게 달라질까? (답: 01-05 + 5 + 2 = 01-12 도착으로 더 일찍 맞추지만 추가 비용은 40 × (21,000 − 15,000) = 240,000원이라, 납기와 비용 중 무엇을 볼지는 결정 문장이 정한다, 3절)
          </p>
          <p className="leading-7">
            영업 담당자 알림 요구가 사라지면 주문 개체는 어떻게 될까? (답: 어느 질문에도 안 나오므로 첫 모델에서 뺄 후보가 된다, 4절)
          </p>
          <p className="leading-7">
            구매팀이 분할 발주를 시작하면 발주 → 공급사 기수는 어떻게 될까? (답: N : 1에서 N : M으로 바뀌고, 관계에 수량이 붙으면 연결 개체가 필요하다, 6절)
          </p>
          <p className="leading-7">
            사람은 실패하고 에이전트는 성공했다면 무엇을 고칠까? (답: 이름, 별칭, 설명, 기본 화면, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
