import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import { ID_KEYCHANGE_HEAD } from "./viz/heads.shorts";
import { ID_CHECK_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Martin Fowler, Bitemporal History",
    href: "https://martinfowler.com/articles/bitemporal-history.html",
    note: "2026-12-25 확인(요약 도구). 실제 시간과 기록 시간의 이름, 급여 예(Feb 15 인상이 $6500으로 보고되고 Apr 5에 $6400으로 정정), 기록 시간을 바꿔 묻는 질의",
  },
  {
    label: "Kimball Group, Slowly Changing Dimension Type 2",
    href: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/",
    note: "2026-12-25 확인(요약 도구). 새 행을 더하는 방식, 대리 키, 유효 시작·끝과 현재 행 표시. 3형은 열어 본 쪽에 정의가 없어 확인하지 못함",
  },
  {
    label: "Kimball Group, Slowly Changing Dimension Type 1",
    href: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-1/",
    note: "2026-12-25 확인(요약 도구). 옛 값을 덮어써 이력을 잃는 방식",
  },
  {
    label: "Palantir Foundry, Ontology anti-patterns",
    href: "https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns",
    note: "2026-12-25 확인(요약 도구). time machine 안티패턴의 정의와 처방",
  },
  {
    label: "Palantir Foundry, Schema migrations",
    href: "https://www.palantir.com/docs/foundry/object-edits/schema-migrations",
    note: "2026-12-25 확인(요약 도구). 기본 키 변경은 파괴적이고 기본 키에는 이주 지침을 못 씀, 편집을 옮기거나 버리는 이주 도구",
  },
  {
    label: "Palantir Foundry, How edits are applied",
    href: "https://www.palantir.com/docs/foundry/object-edits/how-edits-applied",
    note: "2026-12-25 확인(요약 도구). 충돌은 기본 키 값이 같은 객체마다 풀림, 최근 값 우선 병합은 타임스탬프 속성이 필요",
  },
  {
    label: "Palantir Foundry, Ontology best practices",
    href: "https://www.palantir.com/docs/foundry/ontology/ontology-best-practices",
    note: "2026-12-25 확인(요약 도구). 열 이름 복사 금지와 이름 예. 기본 키·이력 지침은 이 문서에 없음",
  },
];

/** 본문 대응: 9(key-change) → 10(sources-check) → review. 숫자는 ../ontology-identifiers-time-history.tsx 머리 주석의 공유 숫자. */
export default function Change() {
  return (
    <>
      <section id="key-change" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 번호 체계가 바뀌는 날</h2>
        <ShortExplainer spec={ID_KEYCHANGE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2027년 3월 2일에 다온부품유통이 ERP를 교체해 주문 라인 번호가 <code>SO-1042/2</code>에서 <code>2027-A-000781</code> 같은 형식으로 바뀌었다고 가정하자. 영업이 고친 약속일 1월 30일은 여전히 이 라인에 붙어 있어야 한다.
          </p>
          <p className="leading-7">
            답은 정본 키를 건드리지 않는 것이다. 새 ERP의 키를 정본 키로 바꾸는 대신 대응표에 새 키가 옛 정본 키에 속한다는 줄을 더하면, 이후 새 ERP에서 오는 행이 이 줄을 거쳐 같은 객체로 간다. 교체한 날과 맞춘 사람, 맞춘 근거도 줄에 남긴다.
          </p>
        </div>
        <pre className={PRE}>{`insert into crosswalk values('erp2', '2027-A-000781', 'SO-1042/2', 'human', '2027-03-02');

select e.canon, e.val
from crosswalk x join edits e on e.canon = x.canon
where x.src = 'erp2' and x.src_key = '2027-A-000781';
-- [('SO-1042/2', '2027-01-30')]   새 키로 찾아도 영업의 편집이 그대로 붙어 있음
-- 실행 확인(SQLite). 새 키 형식과 교체일은 이 글이 더한 가정`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            반대로 정본 키를 새 형식으로 바꾸면 무슨 일이 생기는지는 Foundry 문서가 보여 준다. 객체 타입의 기본 키를 바꾸는 것은 파괴적 변경이고, 기본 키 속성에는 이주 지침을 적용할 수 없다고 한다. 이주 도구에는 편집을 새 속성이나 새 데이터소스로 옮기는 것과 모든 편집을 버리는 것이 있지만, 키가 달라진 객체에 옛 편집을 이어 붙이는 일은 도구가 대신해 주지 않는다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            그래서 키를 바꿔야 한다는 요구가 오면 작은 수정이 아니라 새 객체 타입으로 옮기는 프로젝트로 다룬다. 옛 객체의 편집과 링크, 행위 기록을 새 키로 옮기는 대응표를 먼저 만들고, 옮긴 건수와 옮기지 못한 건수를 센 뒤에 전환한다. 이 마지막 절차는 이 글의 일반 실무 판단이며 공개 문서에서 확인한 것이 아니다.
          </p>
          <p className="leading-7">
            대응표가 있으면 하나가 더 가능해진다. 개체 해소가 틀렸을 때 줄 하나를 고쳐 정본 키에 붙은 원천 행만 갈아 끼울 수 있다. 병합이 어떻게 판정되는지는 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">표에서 객체로 올리는 글</Link>에서, 키에 붙은 편집이 되쓰기와 권한에 어떻게 맞물리는지는 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위·되쓰기·권한</Link>에서 이어서 본다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={ID_CHECK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인했는데, 요약 도구를 거쳐 읽어 문장을 글자 단위로 대조하지는 못했다. 다온부품유통, 영업 편집(1월 6일, 1월 30일), 해오름부품 승인(1월 12일 결정, 1월 14일 기록), 예정일 변경 두 번, 발주 1,000건과 변경 3회, ERP 교체일과 새 키 형식은 설명하려고 지어낸 가정이다. 실행 확인이라 적은 것은 파이썬 3.12와 SQLite로 돌려 맞춘 값이다.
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
            확인하지 못한 것이 있다. SQL 표준의 시간 테이블 기능과 이중 시간 모델링의 다른 원전, 느리게 변하는 차원 3형의 정의는 열지 못했다. Foundry의 기본 키 지침(결정적이어야 한다는 말)은 이번에 연 객체 타입 문서에서 찾지 못해, 이 글의 세 조건은 일반 실무의 판단이다.
          </p>
          <p className="leading-7">
            대리 키를 기준 키 하나에서 만들고 대응표에 저장하는 규칙은 이 글이 정한 것이며 문헌에서 확인한 것이 아니다. 운영 온톨로지 표기는 특정 제품 문법이 아닌 의사 표기이고, 제품 이름은 &quot;한 제품의 구현&quot;으로만 언급했다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            어제 2번이던 행이 오늘 3번이 됐는데 편집이 행 번호 2에 붙어 있다면 어느 행이 편집을 받을까? (답: 오늘 2번인 SO-1042/1, 1절)
          </p>
          <p className="leading-7">
            원천 키들의 정렬 해시로 대리 키를 만들었는데 새 원천이 합류하면 키는 어떻게 될까? (답: 달라진다. 기준 키 하나로 만들고 대응표에 저장한다, 3절)
          </p>
          <p className="leading-7">
            <code>SO-1</code>과 라인 <code>2/3</code>, <code>SO-1/2</code>와 라인 <code>3</code>을 슬래시로 이으면 어떻게 될까? (답: 둘 다 SO-1/2/3이 되어 충돌한다, 3절)
          </p>
          <p className="leading-7">
            해오름부품 승인이 1월 12일에 정해지고 1월 14일에 기록됐을 때, 1월 20일에 &quot;1월 13일의 상태&quot;를 물으면 답은 무엇일까? (답: 그날 우리가 알던 것은 심사중, 지금 아는 것은 승인, 6절)
          </p>
          <p className="leading-7">
            발주 1,000건이 평균 3번 바뀌면 버전 객체 방식과 이력 타입 방식의 객체 수는? (답: 4,000개 대 1,000개와 이력 3,000행, 7절)
          </p>
          <p className="leading-7">
            마루씰 대체의 마지막 발주일은 언제이고 1월 7일에는 판정이 어떻게 될까? (답: 1월 15일 − 9일 = 1월 6일이고 1월 7일은 불가능, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
