import { Link } from "react-router-dom";
import { SourceLine, Invented } from "./Basis";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_ACC, HEAD_LEAST, HEAD_MASK, HEAD_LIM, HEAD_SRC } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "나빌 쿠레시, Reflections on Palantir (서브스택 판, 2024-10)", href: "https://nabeelqu.substack.com/p/reflections-on-palantir", note: "2026-12-25 확인. 접근 협상이 파일럿을 거의 다 쓴 예, 통합 층의 보안 통제와 고객 데이터 소유 서술" },
  { label: "사라 콘스탄틴, The Great Data Integration Schlep (2024-09)", href: "https://sarahconstantin.substack.com/p/the-great-data-integration-schlep", note: "2026-12-25 확인. 같은 값의 두 열, 접근을 막는 보안·정책·비용·정치" },
  { label: "비누 가네시, Latent Space 기고(2026-09)", href: "https://latent.space/p/forward-deployed-engineer-best-practices", note: "2026-12-25 확인. 2013년 빈 시각이 1970년으로 읽힌 사고와 본인 진단" },
  { label: "SQLite, URI Filenames", href: "https://www.sqlite.org/uri.html", note: "2026-12-25 확인. mode=ro와 SQLITE_OPEN_URI" },
  { label: "PostgreSQL, GRANT", href: "https://www.postgresql.org/docs/current/sql-grant.html", note: "2026-12-25 확인. 열 단위 SELECT 권한과 표 단위 권한을 열 단위로 줄일 수 없다는 점" },
];

/** 본문 대응: B(access) → B(least) → B(mask) → B(limits) → 확인 → 예측. */
export default function Access() {
  return (
    <>
      <section id="access" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 접근을 얻는 일은 기술보다 협상에 가깝다</h2>
        <ShortExplainer spec={HEAD_ACC} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            월요일에 받은 파일은 서 대리의 호의로 나온 것이고, 정식 접근은 데이터를 가진 팀이 허락해야 열린다. 쿠레시는 Palantir에서 일한 경험을 돌아보며 통합 작업은 먼저 기업 데이터에 접근하는 일에서 시작하며 그 접근은 데이터를 쥔 팀과의 협상이라고 썼다. 그가 든 한 사례에서는 8~12주 파일럿의 거의 전부가 접근 협상에 쓰여, 데모를 만들 시간이 마지막 한 주뿐이었다.
          </p>
          <p className="leading-7">
            콘스탄틴은 막히는 까닭을 더 구체적으로 늘어놓는다. 반출을 엄격히 막는 보안 정책, 부서마다 서로 어긋나는 정책, 판매가 성사되기 전에 100만 달러가 넘는 보안실을 지으라고 요구한 회사(본인 경험으로 적음), 일자리를 걱정하는 사람이나 바빠서 도울 수 없는 사람 같은 정치와 사정이다. 두 사람 모두 기술 문제가 아니라 사람 문제로 읽었다는 점이 같다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭 회고 둘">
          쿠레시와 콘스탄틴의 글을 2026-12-25에 직접 읽었다. 둘 다 자기 경험에 대한 서술이고 업계 전체의 통계는 아니다.
        </SourceLine>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 첫날 접근 요청서를 쓰고, 계정을 기다리는 동안 추출 파일로 일주일치 프로파일링을 끝낸다. 요청서에는 협상 상대가 판단할 수 있도록 다음 내용이 한 장에 들어간다. 12영업일이라는 대기 시간을 12주 일정에서 어떻게 흡수하는지는 <Link to="/cs/ai/field-project-twelve-weeks">현장 프로젝트 12주</Link>에 있다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">항목</th>
                <th className="py-2">다온부품유통 요청서의 값(지어낸 예)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">목적</td><td className="py-2">납기 지연 주문 목록을 매일 아침 만드는 읽기 모델</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">표와 열</td><td className="py-2">so_line 열 10개, po 열 9개. 연락처 표는 제외</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">행 범위</td><td className="py-2">최근 120일 생성분, 취소 포함</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">방식과 주기</td><td className="py-2">읽기 전용 계정으로 읽기 복제본 조회, 야간 한 번</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">쓰는 사람과 보관</td><td className="py-2">엔지니어 한 명, 고객 쪽 서버 안에만 보관</td></tr>
              <tr><td className="py-2 pr-3">삭제와 주인</td><td className="py-2">12주 뒤 폐기. 승인자 서 대리의 팀장</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            열을 좁히는 데에는 앞 절의 프로파일링이 근거가 된다. &quot;쓰지 않을 열은 달라고 하지 않는다&quot;가 협상에서 가장 설득력 있는 문장인데, 표 두 장을 이미 열어 본 사람이라야 열 19개를 구체적으로 적을 수 있다. 일반 실무에서는 접근 조건(계정, 망, 장비 반입)이 몇 주 걸린다면 계약 단계에 넣어 두라고 권한다.
          </p>
        </div>
        <Invented>요청서의 값과 12영업일(허브 묶음의 가정). 요청서 항목은 일반 실무에서 흔히 쓰는 구성이고 특정 회사의 양식이 아니다.</Invented>
      </section>

      <section id="least" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 최소 권한과 읽기 전용: 운영 DB에 직접 붙지 않는다</h2>
        <ShortExplainer spec={HEAD_LEAST} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            받는 방식은 운영 데이터베이스에 직접 붙는 쪽에서 멀수록 안전하다. 운영 DB 직접 조회, 읽기 전용 복제본, 야간 덤프, 마스킹한 추출 파일의 순서로 갈수록 고객 서비스에 미치는 위험도 줄고 협상도 쉬워진다. 긴 질의 하나가 운영을 느리게 만들 수 있다는 점은 일반 상식이라 따로 근거를 달지 않았다.
          </p>
          <p className="leading-7">
            권한은 필요한 표와 열까지만 준다. PostgreSQL 문서를 보면 SELECT 권한은 표 전체뿐 아니라 열 단위로도 줄 수 있고, 표 전체에 준 권한을 나중에 열 하나만 회수해서 좁힐 수는 없다고 한다. 그러니 처음부터 열 단위로 주는 쪽이 맞다. 아래는 이 요청서에 맞춘 의사 표기인데, 제품마다 문법이 달라 실행 확인은 하지 않았다.
          </p>
        </div>
        <pre className={PRE}>{`-- 의사 표기(PostgreSQL 문서의 열 단위 GRANT 구문을 따름. 이 글에서 실행해 보지는 않음)
GRANT SELECT (so_no, line_no, cust_cd, item_cd, qty, req_dt, promise_dt, status, created_at, updated_at)
  ON so_line TO field_readonly;
GRANT SELECT (po_id, vendor_id, mat_no, qty, eta, state, so_ref, created_at, upd_ts)
  ON po TO field_readonly;
-- contact(연락처) 표에는 아무것도 주지 않는다`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            받은 파일을 다루는 쪽에서도 읽기 전용을 한 번 더 건다. 내가 실수로 원본 사본을 고치는 일을 막기 위해서이고, SQLite라면 파일을 읽기 전용 모드로 열면 된다. 아래 줄에서 쓰기를 시도하면 데이터베이스가 읽기 전용이라며 거절한다(실행 확인, 열기 방식은 SQLite 문서의 URI 파일 이름 절을 따름).
          </p>
        </div>
        <pre className={PRE}>{`con = sqlite3.connect("file:field.db?mode=ro", uri=True)   # 이 글의 모든 프로파일링은 이 연결로 돌렸다
con.execute("insert into po(po_id) values('x')")
# 실행 출력: OperationalError attempt to write a readonly database`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            질의를 언제 무엇으로 돌렸는지 날짜와 함께 남겨 두는 일도 필요하다. 고객 보안 담당이 &quot;그 계정으로 무엇을 읽었는가&quot;를 물을 때 답할 수 있어야 하기 때문이다. 쿠레시도 통합 층에 역할 기반 접근, 행 단위 정책, 보안 표시, 감사 기록을 넣었더니 고객 데이터가 오히려 더 안전해진 경우가 많았다고 전한다. 한 전직자의 주장이니 일반화하지 않고, 기록을 남기는 습관이 협상 카드가 된다는 정도로만 가져온다.
          </p>
        </div>
        <SourceLine kind="공식 문서 둘과 당사자 회고">
          SQLite와 PostgreSQL 문서는 해당 문법만 2026-12-25에 열어 확인했다. 쿠레시의 서술은 회사가 아니라 한 개인의 회고이고 감사 기록의 효과를 재는 자료는 없다.
        </SourceLine>
      </section>

      <section id="mask" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 개인정보는 눈에 띄는 열보다 자유 글에 숨어 있다</h2>
        <ShortExplainer spec={HEAD_MASK} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            요청서에서 연락처 표를 뺐더라도 서 대리가 보내는 파일의 비고 열에 고객 담당자 이름이 들어 있는 일은 흔하다. 그래서 받은 파일은 프로파일링 전에 열마다 &quot;개인을 가리킬 수 있는가&quot;를 표시하고, 가리킬 수 있으면 삭제, 토큰으로 바꾸기, 일부만 가리기 가운데 하나로 처리한다. 같은 사람을 묶어야 할 때는 토큰이 필요하고, 묶을 필요가 없으면 삭제가 가장 안전하다.
          </p>
        </div>
        <pre className={PRE}>{`KEY = b"customer-held-secret"   # 고객 보안 담당이 보관하는 키(가정). 이쪽에는 키가 없다.
def tok(v):  return "t_" + hmac.new(KEY, v.encode(), hashlib.sha256).hexdigest()[:10]
def mask(r):                                      # r = (cust_cd, contact_name, phone, email, memo)
    c, n, p, e, m = r
    return (c, tok(n), p[:3] + "-****-****", tok(e.lower()), "[삭제]" if m else "")

# 실행 출력(원본 3행)
# ('C-88', 't_9fe4cc10c6', '010-****-****', 't_04428b004b', '[삭제]')
# ('C-91', 't_9fe6f6d85f', '010-****-****', 't_3075ddbd6b', '')
# ('C-88', 't_9fe4cc10c6', '010-****-****', 't_04428b004b', '[삭제]')
# 같은 사람 두 행의 토큰이 같은가: True | 다른 키로 만들면: t_6bb792341d`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            같은 이름은 같은 토큰이 되어 첫 행과 셋째 행이 한 사람이라는 사실은 남고, 다른 키로 만들면 토큰이 달라지므로 키 없이는 이름을 되살릴 수 없다. 키를 고객이 보관해야 하는 까닭이 여기 있다. 엔지니어가 키를 쥐면 가림막은 의미를 잃는다.
          </p>
          <p className="leading-7">
            한계도 분명하다. 토큰은 이름만 가렸을 뿐 그 사람의 주문 이력과 주문 시각은 그대로라서, 다른 열과 겹쳐 보면 누구인지 짐작할 수 있다. 법적으로 이 처리가 가명 처리인지 익명 처리인지는 법령 원문을 열지 못해 이 글에서 판단하지 않았으니 고객 보안 담당과 법무에 확인해야 한다. 자유 글 열을 통째로 지우는 편이 정규식으로 이름을 찾는 것보다 안전한 것도 같은 이유다. 찾지 못한 한 건이 곧 유출이기 때문이다.
          </p>
        </div>
        <Invented>연락처 표의 사람과 값, 키 이름. 코드는 파이썬 표준 라이브러리 hmac으로 실제 실행했고 토큰 값은 이 키에서만 나오는 값이다.</Invented>
      </section>

      <section id="limits" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 고객 보안 안에서 일할 때 달라지는 것</h2>
        <ShortExplainer spec={HEAD_LIM} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            고객이 인터넷이 막힌 망이나 자체 서버 안에서만 일하게 하면 이 글의 일주일이 길어진다. 이 부분은 1인칭으로 공개된 경험담을 찾지 못했고, 아래는 일반 실무에서 흔히 하는 대비다. 반입 절차가 있으면 도구와 의존 패키지를 미리 묶어 두고, 승인된 외부 연결이 있는지 경계를 첫날 확인하며, 평가용 표본과 실패 사례는 안에서만 보게 한다.
          </p>
          <p className="leading-7">
            한국의 망 분리와 규제 환경은 금융위원회 보도자료와 개정 규정 원문을 열지 못해 쓰지 않는다. 현장 엔지니어에게 필요한 것은 규정 조문이 아니라 고객에게 던질 질문 하나다. &quot;어떤 등급의 데이터가 어떤 망에서 어떤 외부 서비스와 만날 수 있나요?&quot; 이 답이 설계의 첫 제약이 되므로 요청서의 보관 항목에 적어 둔다.
          </p>
          <p className="leading-7">
            마지막으로, 급해서 만든 임시 스크립트는 생각보다 오래 산다. 프로파일링 스크립트가 고객 환경에서 몇 달씩 돌게 되면 누가 유지하는지가 문제가 되니 처음부터 소유자와 폐기일을 적어 두어야 한다. 일치율과 분포를 자동으로 재 주는 도구처럼 다른 고객에게도 쓸 것은 본사 제품팀에 올리고, 고객마다 달라지는 품번 규칙은 현장에 남기는 쪽이 맞다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={HEAD_SRC} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인했다. 표의 모든 행, 서 대리와 다섯 건, 요청서의 값은 설명하려고 지어낸 것이며, 코드 출력은 파이썬 3.12와 SQLite로 실제로 돌린 결과다. 열기만 하고 실행하지 않은 것은 PostgreSQL 의사 표기뿐이다.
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
            확인하지 못한 것도 적어 둔다. 가네시의 숫자는 본인 기억이라 강연 영상 원문과 대조하지 못했고, 한국 망 분리 규정과 개인정보 관련 법령은 원문을 열지 못했다. 폐쇄망 실무를 1인칭으로 쓴 공개 글도 찾지 못했다. 프로파일링 순서와 믿을 열의 기준은 특정 문헌이 아닌 일반 실무 관행이고, 운영 온톨로지 표기와 SQL 의사 표기는 특정 제품 문법이 아니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            행 1,500개에 발주 번호가 1,476개라면 어떤 일이 벌어졌을까? (답: 24개 번호가 두 번씩 나오는 상태 변경 기록이고 최신 행만 남겨 1,476건, 2절)
          </p>
          <p className="leading-7">
            발주 쪽 일치율이 93.8%인데 라인 쪽은 49.1%다. 어느 쪽이 문제일까? (답: 둘 다 아니다. 분모가 다르고 재고 출하 라인은 발주가 없는 것이 정상, 3절)
          </p>
          <p className="leading-7">
            입고 예정일에 9999-12-31을 그대로 두고 이틀을 더하면 파이썬과 SQLite는 각각 어떻게 될까? (답: 파이썬은 OverflowError, SQLite는 빈 값, 4절)
          </p>
          <p className="leading-7">
            서 대리가 아는 다섯 건 중 하나가 어긋났다면 정확도를 보고해야 할까? (답: 아니다. 어디서 그 답을 알았는지 묻는 데 쓴다, 5절)
          </p>
          <p className="leading-7">
            열 단위 권한을 처음부터 주는 편이 나은 이유는 무엇일까? (답: 표 전체에 준 권한을 나중에 열 하나만 회수해 좁힐 수 없기 때문, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
