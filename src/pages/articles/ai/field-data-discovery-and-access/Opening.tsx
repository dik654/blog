import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIELD_PROFILING_SHORT } from "./viz/profiling.shorts";
import { Invented } from "./Basis";
import { HEAD_GRAIN, HEAD_KEYS } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → B(grain) → B(keys). 숫자는 ../field-data-discovery-and-access.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 계정은 12영업일 뒤에 나오는데 월요일에 표 두 장이 왔다</h2>
        <ShortExplainer spec={FIELD_PROFILING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            다온부품유통에 출근한 첫 월요일(지어낸 장면이다), 엔지니어는 접근 계정을 신청했지만 나오려면 12영업일이 걸린다는 답을 받는다. 대신 구매 담당 서 대리가 화면에서 내려받은 파일 두 개를 건넨다. ERP의 주문 라인 2,000행쯤과 구매 시스템의 발주 1,500행쯤이다.
          </p>
          <p className="leading-7">
            이 파일로 일주일 안에 알아내야 할 것은 하나다. 서 대리가 매일 아침 40분을 들여 찾는 &quot;약속 납기를 못 맞출 주문 라인&quot;을 이 표에서 믿고 계산해도 될까? 표 모양만 보고 바로 객체를 설계하면 두 번째 주에 거의 틀림없이 되돌아온다. 표가 말하는 것과 현업이 아는 것이 어디서 갈리는지를 먼저 재 둬야 하기 때문이다.
          </p>
          <p className="leading-7">
            그래서 순서를 정해 둔다. 한 행이 무엇인지부터 묻고, 키 후보와 표 사이 일치율을 재고, 열마다 분포를 보고, 서 대리가 이미 아는 다섯 건과 맞춰 본 다음에야 어느 열을 믿을지 정한다. 그 사이 접근 요청과 보안 확인도 같이 진행해야 하므로, 뒤쪽 절에는 최소 권한, 읽기 전용 사본, 개인정보 마스킹을 실무 순서로 적었다.
          </p>
          <p className="leading-7">
            이 글의 표는 전부 지어낸 가정이며 난수로 만들었고(씨앗 7), 코드는 파이썬 3.12와 SQLite로 실제로 돌려 출력을 그대로 옮겼다. 예제의 결정과 숫자는 <Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 하나로 따라가는 온톨로지</Link>를 따르고, 12주 일정 속에서 이 일이 놓이는 자리는 <Link to="/cs/ai/field-project-twelve-weeks">현장 프로젝트 12주</Link>가 다룬다.
          </p>
        </div>
        <ContentBoundary article="field-data-discovery-and-access" />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">요일</th>
                <th className="py-2 pr-3">한 일</th>
                <th className="py-2">남기는 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">월</td><td className="py-2 pr-3">파일 받기, 한 행이 무엇인지 적기</td><td className="py-2">표마다 한 문장</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">화</td><td className="py-2 pr-3">키 후보 유일성, 표 사이 일치율</td><td className="py-2">일치율 표와 미일치 이유</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">수</td><td className="py-2 pr-3">열 분포, 날짜의 양 끝</td><td className="py-2">의심 열 목록</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">목</td><td className="py-2 pr-3">서 대리의 다섯 건과 대조</td><td className="py-2">맞은 것·틀린 것</td></tr>
              <tr><td className="py-2 pr-3">금</td><td className="py-2 pr-3">믿을 열 판정, 접근 요청서 보완</td><td className="py-2">열 판정표</td></tr>
            </tbody>
          </table>
        </div>
        <Invented>다온부품유통과 서 대리, 요일별 일정, 두 표의 모든 행(허브 글의 SO-1042·발주 7731·7740 몇 줄만 같음).</Invented>
      </section>

      <section id="grain" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 한 행은 무엇인가: 주문 라인인지, 변경 기록인지</h2>
        <ShortExplainer spec={HEAD_GRAIN} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            첫 질문은 표마다 &quot;한 행이 현실의 무엇 하나에 해당하는가&quot;다. 이 단위를 낟알(grain)이라 부르는데, 낟알을 잘못 잡으면 그 뒤의 모든 건수와 비율이 부풀거나 줄어든다. 이름만 보면 <code>po</code>는 발주 하나가 한 행일 것 같지만, 건수 세 개를 나란히 놓으면 확인할 수 있다.
          </p>
        </div>
        <pre className={PRE}>{`select count(*), count(distinct so_no||'/'||line_no), count(distinct so_no) from so_line;
select count(*), count(distinct po_id) from po;

-- 실행 출력
-- so_line  행 1998 / 키(so_no,line_no) 1990 / 주문 1006
-- po       행 1500 / po_id 1476`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            주문 라인은 행이 1,998개인데 키로 센 것은 1,990개라 8행이 겹친다. 겹친 키 8개를 열어 보면 모든 열의 값이 같다. 같은 화면을 두 번 내려받아 생긴 완전 중복이다. 이런 중복은 지워도 안전하지만, 지우기 전에 &quot;완전히 같은가&quot;를 열 값으로 확인해 두는 것이 순서다.
          </p>
          <p className="leading-7">
            발주 쪽은 사정이 다르다. 행 1,500개에 발주 번호가 1,476개이니 24개 번호가 두 번씩 나오는데, 두 행은 상태와 갱신 시각만 다르다. 발주 7811은 한 행이 OPEN(갱신 10월 31일), 다른 행이 RECEIVED(갱신 11월 9일)였다. 이 표의 낟알은 &quot;발주 하나&quot;가 아니라 &quot;발주가 바뀔 때마다 쌓이는 기록&quot;인 셈이다.
          </p>
          <p className="leading-7">
            그대로 세면 발주 24건이 두 번 계산되고, 최신 상태를 고르는 규칙도 따로 필요해진다. 가장 흔한 처방은 발주 하나에서 갱신 시각이 가장 늦은 행만 남기는 것인데, 행마다 번호를 매기는 윈도 함수로 쓴다.
          </p>
        </div>
        <pre className={PRE}>{`select * from (
  select p.*, row_number() over (partition by po_id order by upd_ts desc) as rn
  from po p
) where rn = 1;          -- 발주 1,476건이 남는다(실행 확인: 1,476행)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            낟알은 이렇게 한 문장으로 적어 둔다. &quot;so_line의 한 행은 주문 한 줄(주문 번호와 줄 번호)이고, po의 한 행은 발주 하나의 상태 기록이며 발주 번호만으로는 유일하지 않다.&quot; 이 문장이 두 번째 주의 객체 설계에서 기본 키와 이력 열을 정하는 근거가 되므로, 서 대리에게 물을 것은 &quot;발주를 고치면 줄이 새로 생기나요, 덮어쓰나요?&quot; 하나로 줄어드는데, 상태 변경 기록이 정말 전부 남는지, 일부만 남는지는 답을 알아야 판단된다.
          </p>
        </div>
        <Invented>24개 번호가 두 번 나오는 것, 8행 완전 중복(난수로 만든 값). 낟알을 먼저 묻는 순서는 일반 실무 관행이고 특정 문서에서 가져온 것이 아니다.</Invented>
      </section>

      <section id="keys" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 키 후보와 일치율: 한 숫자가 아니라 방향과 이유로 읽는다</h2>
        <ShortExplainer spec={HEAD_KEYS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            두 표를 잇는 열은 발주의 <code>so_ref</code>인데, 사람이 자유롭게 적은 글이라 <code>SO-1042/2</code>, <code>so1042-1</code>, <code>1042 2번 라인</code> 세 꼴이 섞여 있다. 그래서 정규식 셋으로 읽고 읽지 못한 행을 세는 것이 먼저다. 읽은 값이 주문 라인 키에 실제로 있는지는 그다음 질문이다.
          </p>
        </div>
        <pre className={PRE}>{`pat = [r"^SO-(\\d+)/(\\d+)$", r"^so(\\d+)-(\\d+)$", r"^(\\d+) (\\d+)번 라인$"]   # 세 꼴만 허용
# 정규화한 키 = "SO-{주문}/{줄}"; 못 읽으면 None(비슷한 값으로 채우지 않는다)

# 실행 출력
# so_ref 파싱 1407/1500 = 93.8%  (빈 값 93건)
# 파싱된 것 중 so_line에 있는 비율 1407/1407 = 100.0%
# po 전체 대비 1407/1500 = 93.8%
# 반대 방향: so_line 키 1990개 중 발주가 붙은 키 977 = 49.1%`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            숫자 넷은 서로 다른 질문에 답한다. 파싱 93.8%는 &quot;글을 키로 읽을 수 있는가&quot;이고, 읽은 것의 100%가 주문 라인에 있다는 것은 읽기만 하면 연결이 틀리지 않는다는 뜻이다. 미일치 6.2%는 전부 빈 값 93건이라 이유가 하나뿐이어서, 서 대리에게 &quot;이 93건은 왜 비어 있나요?&quot; 하고 한 번 물으면 끝난다.
          </p>
          <p className="leading-7">
            방향도 따져야 한다. 주문 라인 쪽에서 보면 발주가 붙은 것이 49.1%뿐이지만, 창고 재고로 바로 출하하는 라인은 발주가 없는 것이 정상이라 이 숫자는 문제가 아니다. 만약 발주 쪽에서 보며 49.1%였다면 큰일이었을 것이다. 그래서 일치율에는 항상 &quot;어느 표의 값 가운데 몇 퍼센트가 상대 표에 있는가&quot;라고 방향을 붙여 적는다.
          </p>
          <p className="leading-7">
            품번과 공급사 코드도 같은 방식으로 잰다. 발주의 <code>mat_no</code>가 주문 라인의 <code>item_cd</code>와 글자 그대로 같은 것은 22.7%(340/1,500)이고, 접두어 붙이기와 다섯 자리 0 채우기만 적용하면 100%로 올라간다(실행 확인). 같은 규칙을 처음 돌려 일치율이 오르는 장면과 남은 행을 가르는 방법은 <Link to="/cs/ai/field-project-twelve-weeks">현장 프로젝트 12주</Link>와 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">표에서 객체로</Link>가 다룬다. 여기서는 정규화 전과 후에 같은 질의로 재는 것까지만 한다.
          </p>
          <p className="leading-7">
            공급사 코드 쪽은 마스터에 6개 값이 있다고 가정하고 쟀더니 발주의 86.9%(1,304/1,500)만 마스터에 있었고, 없는 값은 <code>V-502</code> 하나다. 하나뿐이라는 점이 중요하다. 코드 하나가 196행을 차지하므로 마스터에서 빠졌거나 폐업한 공급사일 가능성이 크고, 이것도 서 대리에게 던질 질문 한 줄이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="일치율 손계산 (가정한 표본)"
          question="발주 1,500행에서 주문 라인에 이을 수 있는 행은 몇 건이고, 반대 방향 비율은 왜 다를까?"
          scope="건수는 이 글의 가상 추출 파일에서 실제로 센 값이다. 라인 쪽 모집단은 키 1,990개다."
          steps={[
            { label: "읽은 행", expression: "1,500 − 93", result: "1,407행", reason: "빈 so_ref 93건은 읽을 수 없다." },
            { label: "발주 쪽 일치율", expression: "1,407 ÷ 1,500", result: "93.8%", reason: "분모는 발주 행 전체다." },
            { label: "라인 쪽 일치율", expression: "977 ÷ 1,990", result: "49.1%", reason: "분모가 주문 라인 키라서 값이 달라진다." },
            { label: "공급사 코드 일치율", expression: "1,304 ÷ 1,500", result: "86.9%", reason: "빠진 V-502가 196행이다." },
          ]}
          conclusion="93.8%와 49.1%는 모순이 아니라 분모가 다른 두 질문의 답이다. 이유가 하나뿐인 미일치(빈 값 93건, 코드 하나 196행)는 질문 한 번으로 풀린다."
          caveats={["977개 키는 발주가 한 건 이상 붙은 라인이고, 한 라인에 붙는 발주 수는 1건 646·2건 248·3건 69·4건 12·5건 2개 라인으로 나온다(실행 확인). 일대다를 가정하고 설계하면 안 되는 이유다."]}
        />
      </section>
    </>
  );
}
