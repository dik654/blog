import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import SceneBasis from "./SceneBasis";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_FIRST, HEAD_EXC } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: first-data(장면 4, 3~4주차) → exceptions(장면 5·6, 4~7주차). 숫자는 ../field-project-twelve-weeks.tsx 머리 주석. */
export default function Data() {
  return (
    <>
      <section id="first-data" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 실데이터를 처음 이은 한 시간</h2>
        <ShortExplainer spec={HEAD_FIRST} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            계정이 나온 3주차 수요일에 엔지니어는 구매 시스템의 미입고 발주 1,200건을 내려받아 ERP의 주문 라인과 품번으로 잇는다(건수는 가정). 일치한 건은 0건이다. 같은 부품을 ERP는 <code>P-00417</code>, 구매 시스템은 <code>417</code>이나 <code>00310-A</code>, 엑셀 파일은 <code>P-417</code>로 서로 다르게 부르고 있었기 때문이다.
          </p>
          <p className="leading-7">
            규칙은 셋이다. 접두어 <code>P-</code>를 붙이고, 숫자를 5자리로 0을 채우고, 끝의 개정 접미사(<code>-A</code>)는 떼어 따로 둔다. 작은 표본 11행으로 이 규칙을 실제로 돌려 보면 다음과 같다(품번과 행은 설명용으로 지어낸 값이고, 아래 출력은 표준 라이브러리만 쓴 파이썬으로 직접 실행한 결과다).
          </p>
        </div>
        <pre className={PRE}>{`import re
from datetime import date

def norm_part(raw):
    """품번 문자열 -> 'P-00000' 꼴. 개정 접미사(-A 등)는 잘라 따로 둔다."""
    s = raw.strip().upper()
    m = re.fullmatch(r"(?:P-?)?(\\d+)(?:-([A-Z]))?", s)
    if not m:
        return None, None
    return f"P-{int(m.group(1)):05d}", m.group(2)

so_lines = ["P-00310", "P-00417", "P-00502", "P-00618", "P-00733", "P-00801",
            "P-00920", "P-01044", "P-01107", "P-01255", "P-01390"]
po_rows = [("PO-7740", "00310-A", "2027-01-12"), ("PO-7731", "417", "2027-01-28"),
           ("PO-7750", "502", "2027-02-02"), ("PO-7751", "618", "2027-02-03"),
           ("PO-7752", "733", "2027-02-05"), ("PO-7753", "801", "2027-01-30"),
           ("PO-7754", "920", "9999-12-31"), ("PO-7755", "1044", "2027-02-09"),
           ("PO-7756", "1107", "2027-02-11"), ("PO-7757", "1255", "2027-02-12"),
           ("SET-9001", "KIT-77", "2027-02-14")]   # 마지막 행은 세트 품번

raw_hit = sum(1 for _, p, _ in po_rows if p in so_lines)
norm_hit, unresolved, placeholder = 0, [], []
for po, p, eta in po_rows:
    key, rev = norm_part(p)
    if key in so_lines:
        norm_hit += 1
    else:
        unresolved.append((po, p))
    if date.fromisoformat(eta).year == 9999:
        placeholder.append(po)
n = len(po_rows)
print(f"정규화 전 일치 {raw_hit}/{n} = {raw_hit/n:.0%}")
print(f"정규화 후 일치 {norm_hit}/{n} = {norm_hit/n:.1%}")
print("못 맞춘 행:", unresolved)
print("입고 예정일이 9999-12-31인 행:", placeholder)
print("00310-A ->", norm_part("00310-A"), "| P-417 ->", norm_part("P-417"))

# 실행 출력
# 정규화 전 일치 0/11 = 0%
# 정규화 후 일치 10/11 = 90.9%
# 못 맞춘 행: [('SET-9001', 'KIT-77')]
# 입고 예정일이 9999-12-31인 행: ['PO-7754']
# 00310-A -> ('P-00310', 'A') | P-417 -> ('P-00417', None)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            표본에서는 11행 중 10행이 맞아 90.9%이고 못 맞춘 한 행은 세트 품번이었다. 1,200건으로 늘려도 비율이 비슷하다고 가정하면 91%가 맞고 9%가 남는다. 남은 9%를 열어 보면 대부분 세트 품번(ERP에서는 한 줄인데 발주서에서는 구성품 네 줄)이거나 단종된 품번의 대체였다.
          </p>
          <p className="leading-7">
            더 위험한 것은 일치한 행 안에 있었다. 입고 예정일 열의 6%가 <code>9999-12-31</code>이었는데, 서 대리에게 물으니 날짜가 미정이면 그렇게 넣는다고 했다. 이 값을 그대로 약속 납기와 비교하면 72건이 전부 지연으로 판정된다. 날짜 칸이 비면 먼 미래로 채우는 습관과, 예전 시스템에서 빈 칸이 아주 먼 과거로 읽히는 사고는 방향만 다를 뿐 같은 종류의 문제다.
          </p>
        </div>
        <CalculationWalkthrough
          title="첫 실데이터 일치율 손계산 (가정)"
          question="발주 1,200건을 품번으로 이었을 때 정규화 전후 일치율과, 날짜 자리표시가 만드는 거짓 지연은 몇 건일까?"
          scope="모든 건수는 설명용 가정이다. 위 11행 표본의 출력(10/11)과 같은 규칙을 쓴다고 보고 1,200건으로 늘려 계산했다."
          steps={[
            { label: "정규화 전 일치", expression: "0 ÷ 1,200", result: "0%", reason: "ERP와 구매 시스템이 품번을 다르게 적었다." },
            { label: "정규화 후 일치", expression: "1,092 ÷ 1,200", result: "91.0%", reason: "접두어·0 채우기·개정 분리 세 규칙이다." },
            { label: "남은 건수", expression: "1,200 − 1,092", result: "108건", reason: "세트 품번 64건과 단종 대체 44건으로 나뉜다." },
            { label: "날짜 자리표시", expression: "72 ÷ 1,200", result: "6%", reason: "입고 예정일이 9999-12-31인 발주다." },
            { label: "그대로 비교하면", expression: "예정일 9999-12-31 > 약속 납기", result: "72건 전부 지연", reason: "미정과 지연을 구별하지 못해 거짓 경보가 생긴다." },
          ]}
          conclusion="일치율 91%는 시작선이고, 108건은 숨기지 않고 원인 불명으로 따로 표시해야 한다. 자리표시 날짜 72건은 지연이 아니라 날짜 없음으로 다룬다."
          caveats={["9%와 6%는 서로 겹칠 수 있고 겹치는 정도는 알 수 없다. 그래서 거짓 지연 72건은 일치 1,092건 안에 모두 들어 있다고 가정하지 않았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 한 시간에 엔지니어가 한 일은 셋이다. 먼저 수집 앞단에 버릴 용도의 검증을 세웠고, 그다음 맞지 않는 행을 어느 발주의 어느 칸이 왜 틀렸는지가 보이는 목록으로 서 대리에게 보냈으며, 마지막으로 본사 제품팀에 한 문단을 썼다.</p>
          <p className="leading-7">
            품번 형식 차이와 자리표시 날짜는 다음 고객에게서도 나올 테니 일치율과 분포를 자동으로 재 주는 기능이 필요하다는 내용이었다. 포기한 것은 세트 품번 64건이다. 이번 조각의 1번 질문은 일치한 1,092건으로만 답하고 나머지 108건은 원인 불명으로 화면에 따로 남겼다.
          </p>
        </div>
        <SceneBasis
          invented="다온부품유통의 건수와 품번, 서 대리의 설명, 제품팀에 보낸 문단의 내용."
          real="한 핀테크 제품 관리자의 1인칭 글(2026-08)은 은행 인수 시험에서 첫 파이프라인을 돌린 지 한 시간 안에 문의가 쏟아졌고, 현장 엔지니어가 버릴 용도의 검증 파이프라인과 은행이 손댈 수 있는 불일치 보고서를 만든 뒤 제품화해야 하는 이유를 올렸다고 쓴다. 한 강연자는 빈 날짜가 1970년으로 읽혀 시간 구간 저장 공간이 약 230만 개 생기고 서버를 다시 올리는 데 메모리 14TB가 필요했던 2013년 사고를 회상하며, 곱셈이 맞지 않는 수치임을 스스로 인정한다."
          kind="앞은 제품 관리자가 현장 엔지니어(그)의 행동을 서술한 1인칭 글, 뒤는 강연 요약 페이지의 회상이다(둘 다 2026-12-25 확인). 은행·회사 이름은 공개되지 않았다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            낯선 표의 한 행이 무엇을 뜻하는지와 일치율을 어떻게 읽는지는 <Link to="/cs/ai/field-data-discovery-and-access">데이터 파악과 접근</Link>이 자세히 다루고, 키가 안 맞는 원천을 객체로 묶는 방법은 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">표에서 객체로</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="exceptions" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 시연은 됐는데 정답 사례 60건에서 22건이 틀렸다</h2>
        <ShortExplainer spec={HEAD_EXC} />
        <div className={PROSE}>
          <p className="leading-7">
            4~5주차에 엔지니어는 평가용 정답 사례를 모으려고 영업, 구매, 창고에 지난달 지연 주문 열 건씩을 달라고 한다. 받아 보니 세 목록이 거의 겹치지 않는다. 영업은 고객에게 약속한 날을 넘긴 주문을, 구매는 공급사가 확약한 날을 넘긴 발주를, 창고는 입고된 뒤 출고가 늦은 건을 지연이라고 부르고 있었다.
          </p>
          <p className="leading-7">
            엔지니어는 서 대리와 이틀 동안 지난 석 달 기록 60건을 한 건씩 열어 메모를 달고, 지연을 세 속성(약속 대비, 확약 대비, 출고 대비)으로 나눈다. 이번 결정에 쓰는 것은 약속 대비 하나이고, 포기한 나머지 둘 가운데 확약 대비 지연은 12주가 지난 뒤의 후보로 적어 둔다.
          </p>
        </div>
        <SceneBasis
          invented="세 부서의 정의, 60건, 이틀."
          real="한 자문가의 1인칭 글은 임대 주택 상담 봇을 만든 고객사가 대화 수십 건을 한 건씩 읽으며 메모한 끝에 날짜 표현(예: 2주 뒤 방문)에서 66%가 틀리고 있음을 찾았고, 그 유형을 잡는 시험을 만들어 성공률을 33%에서 95%로 올렸다고 쓴다. 앞 강연자는 같은 고객을 영업은 customer, 운영은 client, 재무는 billing entity, 개발은 Org ID로 부르던 회사에서 통합이 계속 깨졌다고 말한다."
          kind="앞은 자문가의 1인칭 글이고 수치는 고객사 사례에 대한 그의 서술이다. 뒤는 강연 요약 페이지다(2026-12-25 확인)."
        />
        <div className={PROSE}>
          <p className="leading-7">
            5~6주차에 구매 담당자에게 보여 준 시연은 20건에서 잘 돌았지만 정답 사례를 60건으로 늘리자 22건이 틀렸다. 유형은 셋이었다. 세트 품번 9건, 부분 입고 8건(발주 100개 중 60개만 들어온 경우), 그리고 엑셀 파일에만 있고 시스템에는 없던 &quot;이 고객에게는 이 공급사를 쓰지 않는다&quot;는 메모를 어긴 5건이다.
          </p>
          <p className="leading-7">
            엔지니어는 진척을 &quot;몇 % 완료&quot;로 말하지 않고 예외 유형 셋 중 하나를 풀었다고 보고한다. 금지 공급사는 모델에게 알려 주는 대신 추천이 나온 뒤에 코드가 한 번 더 검사하게 했다. 아래는 이 검사를 작은 표본으로 직접 실행한 결과다(공급사 코드와 규칙은 설명용 가정).
          </p>
        </div>
        <pre className={PRE}>{`BANNED = {("C-88", "V-118")}   # (고객 코드, 공급사 코드): 이 고객에게는 이 공급사를 쓰지 않는다(가정)

def check(rec):
    problems = []
    if (rec["customer"], rec["supplier"]) in BANNED:
        problems.append("금지 공급사")
    if rec["arrive"] > rec["promise"]:       # ISO 날짜 문자열은 문자열 비교로 순서가 맞는다
        problems.append("약속일 초과")
    return problems

# 실행 출력(3건)
# SO-1042/2 통과
# SO-1050/1 ['금지 공급사']
# SO-1061/3 ['약속일 초과']`}</pre>
        <CalculationWalkthrough
          title="예외 유형으로 진척 보고 (가정)"
          question="정답 사례 60건 중 22건이 틀렸을 때 정답률과, 유형 하나를 풀었을 때의 정답률은?"
          scope="건수는 설명용 가정이다. 한 건이 한 유형에만 속한다고 가정했다."
          steps={[
            { label: "맞힌 건수", expression: "60 − 22", result: "38건", reason: "틀린 22건은 세트 품번 9, 부분 입고 8, 금지 공급사 5다." },
            { label: "정답률", expression: "38 ÷ 60", result: "63.3%", reason: "시연 20건에서 느낀 수준보다 한참 낮다." },
            { label: "금지 공급사를 코드로 검사", expression: "38 + 5", result: "43건", reason: "이 유형의 5건이 모두 걸러졌다고 보았다." },
            { label: "새 정답률", expression: "43 ÷ 60", result: "71.7%", reason: "유형 셋 중 하나를 풀어 8.3%p가 올랐다." },
          ]}
          conclusion="남은 17건은 세트 품번 9건과 부분 입고 8건이고, 6주차와 7주차에 차례로 풀었다. 그동안 이 두 유형의 주문은 추천 대신 사람이 봐야 함이라고 표시했다."
          caveats={["정답 사례 60건은 지난 석 달 기록에서 뽑아 앞으로 들어올 주문의 분포와 다를 수 있다."]}
        />
        <SceneBasis
          invented="22건과 그 내역, 60건, 금지 공급사 메모, 코드의 규칙."
          real="한 현장 엔지니어의 1인칭 뉴스레터(2025-12)는 보험사 문서 파이프라인이 약 80% 완료로 보이지만 그 80%는 정상 경로뿐이고 손글씨 주석과 있다가 없다가 하는 칸과 저해상도 스캔이 남았다고 쓰며, 시험 표본을 늘려 아직 못 본 실패를 찾는 데 시간을 썼다고 한다. 한 모델 회사의 현장 팀 사례를 2차로 요약한 글은 자동차 고객에게 타이어 공급사 최소 2곳 같은 규칙을 모델이 아닌 코드로 100% 검사하게 했다고 전한다."
          kind="앞은 당사자 1인칭 글(한 사람의 한 주), 뒤는 회사 쪽 발언을 요약한 2차 글이다(2026-12-25 확인). 대담 자막 원문은 열지 못했다."
        />
      </section>
    </>
  );
}
