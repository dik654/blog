import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KEY_HANGS_SHORT } from "./viz/key.shorts";
import { ROW_NUMBER_KEY_SHORT } from "./viz/rowshift.shorts";
import { ID_SURROGATE_HEAD } from "./viz/heads.shorts";
import { ID_XWALK_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → 0(primary-key) → 4(surrogate) → 5(crosswalk). 숫자는 ../ontology-identifiers-time-history.tsx 머리 주석의 공유 숫자. */
export default function Keys() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 재적재했더니 영업이 고친 약속일이 다른 주문에 붙어 있다</h2>
        <ShortExplainer spec={ROW_NUMBER_KEY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            다온부품유통(설명하려고 지어낸 회사다)의 영업 담당자가 1월 6일에 주문 라인 SO-1042/2의 약속일을 1월 30일로 고쳤다고 하자. 다음 날 아침 파이프라인이 ERP 파일을 다시 올렸더니, 고친 날짜는 SO-1042/1에 붙어 있고 SO-1042/2는 예전 약속일 그대로다.
          </p>
          <p className="leading-7">
            원인은 키다. 객체의 키를 파일의 행 번호로 만들었는데, 그 사이 SO-1041/1이 새로 들어와 정렬 순서가 한 칸씩 밀렸다. 어제 2번이던 행이 오늘은 3번이고 편집은 여전히 2번에 붙어 있으니, 엉뚱한 행이 받아 간다(실행 확인).
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 식별자에서 시작해 값에 붙는 단위, 시간 두 축, 이력을 두는 자리, 오늘 날짜에 기대는 값을 차례로 정해 본다. 앞에서 정한 정본 키는 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">표 세 장을 객체로 올리는 글</Link>에서 개체 해소의 결과를 쌓는 자리가 되고, 어떤 개체를 만들지는 <Link to="/cs/ai/ontology-design-from-decisions">결정에서 거꾸로 설계하기</Link>에서 정한다.
          </p>
          <p className="leading-7">
            쓰는 숫자는 <Link to="/cs/ai/late-order-ontology-walkthrough">예제 허브</Link>와 같다. 약속 납기 1월 15일, 발주 7731의 입고 예정 1월 28일, 마루씰 7일·18,500원 같은 값이고, 이 글이 더한 가정은 그때마다 가정이라 적었다.
          </p>
        </div>
        <ContentBoundary article="ontology-identifiers-time-history" />
      </section>

      <section id="primary-key" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 키 하나에 편집과 링크와 기록이 매달린다</h2>
        <ShortExplainer spec={KEY_HANGS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            키가 왜 중요한지는 객체 하나에 무엇이 붙는지를 보면 드러난다. 객체에는 원천의 값뿐 아니라 사용자의 편집, 다른 객체와의 링크, 행위의 기록이 붙고, 그 모두가 정본 키를 보고 붙는다. 위 그림의 네 번째와 다섯 번째 장면이 키가 바뀌어 이 셋이 한꺼번에 끊기고 다시 이어지는 모습이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            Foundry 문서가 이를 뒷받침한다. 편집과 원천 값의 충돌은 기본 키 값이 같은 객체마다 따로 풀리고, 기본 키 변경은 스키마 변경 중 파괴적인 것으로 분류되며, 기본 키 속성에는 이주 지침을 적용할 수 없다고 적는다(두 문서 모두 2026-12-25 확인). 링크와 행위 기록이 키에 매달린다는 설명은 이 글의 해석이지 문서에서 확인한 문장은 아니다.
          </p>
          <p className="leading-7">
            그래서 기본 키는 같은 입력이면 언제나 같은 값이 나오고(결정적), 한 번 정하면 바뀌지 않으며, 개체마다 하나뿐이어야 한다. 행 번호, 실행할 때마다 새로 만드는 무작위 UUID, 실행 시각이 섞인 해시는 첫째 조건에서 걸린다.
          </p>
          <p className="leading-7">
            사람이 눈으로 보는 이름은 기본 키와 따로 둔다. 화면 제목에 쓰는 이름은 바뀔 수 있고 기본 키는 바뀌면 안 되므로, 둘을 같은 열로 두면 이름을 고칠 때마다 키가 흔들린다.
          </p>
        </div>
      </section>

      <section id="surrogate" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 자연 키로 갈까, 대리 키를 발급할까</h2>
        <ShortExplainer spec={ID_SURROGATE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            원천이 하나이고 번호 체계가 안정적이면 자연 키를 정규화해 그대로 쓴다. 주문 번호와 라인 번호를 이은 주문 라인 키 <code>SO-1042/2</code>가 그런 예다. 사람이 알아볼 수 있고 원천과 바로 대조된다.
          </p>
          <p className="leading-7">
            원천이 둘 이상이거나 번호 체계가 바뀔 수 있으면 대리 키를 발급한다. 흔히 떠올리는 방법은 그 개체에 속한 원천 키들을 정렬해 해시하는 것인데, 새 원천이 합류하는 순간 값이 달라진다. 아래 실행 결과에서는 같은 라인인데 구매 시스템의 발주가 연결되자 키가 바뀐다.
          </p>
        </div>
        <pre className={PRE}>{`import hashlib
def sk(*parts):
    return "S-" + hashlib.sha256("\\x1f".join(sorted(parts)).encode()).hexdigest()[:10]

sk("ERP:SO-1042/2")               # S-7242241384
sk("ERP:SO-1042/2", "PO:7731")    # S-49cd428c86   <- 원천이 하나 늘자 키가 달라짐

ORDER = ["ERP", "PO", "XLS"]      # 고정한 원천 우선순위
def anchor_key(members):          # 기준 키 하나만 해시한다
    first = sorted(members, key=lambda m: ORDER.index(m.split(":")[0]))[0]
    return sk(first)
anchor_key(["ERP:SO-1042/2"]), anchor_key(["PO:7731", "ERP:SO-1042/2"])
# ('S-7242241384', 'S-7242241384')   <- 같은 기준 키라 합류해도 그대로 (실행 확인, Python 3.12)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 규칙은 이렇게 잡는다. 대리 키는 처음 발급할 때 정한 기준 키(우선순위가 가장 높은 원천의 키) 하나에서 만들고, 발급한 값은 대응표에 저장해 다음 실행부터는 해시를 다시 계산하지 않고 표를 읽는다. 해시는 표가 통째로 날아갔을 때 같은 값을 복원하는 보험 구실을 한다. 원천 키들의 정렬 해시를 쓰라던 조사 노트의 초안과 달라진 부분이다.
          </p>
          <p className="leading-7">
            복합 키를 한 열로 이을 때는 두 군데를 확인한다. 먼저 구분자가 값 안에 나오지 않는지 본다. 라인 번호가 <code>2/3</code>인 <code>SO-1</code>과 라인이 <code>3</code>인 <code>SO-1/2</code>를 슬래시로 이으면 둘 다 <code>SO-1/2/3</code>이 되어 충돌한다(실행 확인).
          </p>
          <p className="leading-7">
            다음으로 앞자리 0이 사라지지 않는지 본다. <code>int(&quot;00417&quot;)</code>은 417을 돌려주므로, 표를 숫자로 읽는 순간 자릿수 규칙을 따로 알아야만 P-00417로 되돌릴 수 있다. 키 열은 처음부터 문자열로 읽는다.
          </p>
        </div>
      </section>

      <section id="crosswalk" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 출처별 키 대응표 한 장</h2>
        <ShortExplainer spec={ID_XWALK_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            대응표(crosswalk)는 (원천 시스템, 원천의 키)에서 정본 키로 가는 표 한 장이다. 개체 해소의 결과가 여기에 쌓이고 사람이 정한 병합과 분리도 여기에 남으므로, 이 표가 없으면 재실행할 때마다 병합 결과가 달라질 수 있다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">원천</th>
                <th className="py-2 pr-3">원천의 키</th>
                <th className="py-2 pr-3">정본 키</th>
                <th className="py-2 pr-3">결정</th>
                <th className="py-2">날짜</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">ERP</td><td className="py-2 pr-3">SO-1042/2</td><td className="py-2 pr-3">SO-1042/2</td><td className="py-2 pr-3">규칙</td><td className="py-2">2027-01-05</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">구매 시스템</td><td className="py-2 pr-3">V-203</td><td className="py-2 pr-3">S-203</td><td className="py-2 pr-3">규칙</td><td className="py-2">2027-01-05</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">엑셀</td><td className="py-2 pr-3">청솔정밀(주)</td><td className="py-2 pr-3">S-203</td><td className="py-2 pr-3">규칙</td><td className="py-2">2027-01-05</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            읽는 순서도 정해 둔다. 새 행이 들어오면 먼저 이 표를 찾아 있으면 그 정본 키를 쓰고, 없을 때만 규칙과 점수로 후보를 찾아 새 줄을 쓴다. 사람이 고친 줄에는 결정한 사람과 이유가 남고, 자동 규칙은 이 줄을 덮어쓰지 못하게 한다. 병합과 점수 쪽은 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">표에서 객체로 올리는 글</Link>에 있다.
          </p>
          <p className="leading-7">
            분리는 병합보다 까다롭다. 잘못 합친 공급사 둘을 나누려면 한쪽에 새 정본 키를 발급해야 하는데, 그동안 쌓인 편집과 링크와 기록을 어느 쪽이 물려받을지 정해야 한다. 대응표에 원천 키별 줄이 남아 있으면 적어도 어느 원천의 행이 어느 쪽에 속했는지는 가려낼 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
