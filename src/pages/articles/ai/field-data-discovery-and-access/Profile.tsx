import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { SourceLine, Invented } from "./Basis";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HEAD_COLS, HEAD_FIVE, HEAD_TRUST } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: B(columns) → B(five) → B(trust). 숫자는 ../field-data-discovery-and-access.tsx 머리 주석. */
export default function Profile() {
  return (
    <>
      <section id="columns" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 열 분포에서 보는 것: 빈 비율, 서로 다른 값 수, 양 끝</h2>
        <ShortExplainer spec={HEAD_COLS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            열마다 여섯 가지만 재도 이상한 열은 대부분 드러난다. 빈 비율, 서로 다른 값의 수, 가장 흔한 값 몇 개, 최솟값, 최댓값이다. 코드로는 열 이름만 바꿔 같은 질의를 돌리면 되는데, 중요한 것은 숫자가 아니라 숫자를 본 뒤에 던지는 질문이다.
          </p>
        </div>
        <pre className={PRE}>{`def prof(t, cols):
    n = q(f"select count(*) from {t}")[0][0]
    for c in cols:
        nul = q(f"select sum({c} is null) from {t}")[0][0]
        d, mn, mx = q(f"select count(distinct {c}), min({c}), max({c}) from {t}")[0]
        top = q(f"select {c}, count(*) from {t} group by 1 order by 2 desc limit 3")
        ...  # 빈 비율 nul/n, 서로 다른 값 수 d, 최소 mn, 최대 mx, 최빈 상위 top 3 출력

# 실행 출력(일부)
# 열          빈 비율  서로다른  최소         최대         최빈값 상위
# promise_dt    0.6%     131  2026-09-12  2027-01-20   ...
# created_at    0.0%     105  1970-01-01  2026-12-18   ...      (so_line)
# eta           0.0%     119  2026-09-27  9999-12-31   [('9999-12-31', 83), ('2026-11-27', 28), ...]   (po)
# 약속일 = 요청일인 행: 1986 / 1986`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            숫자 넷이 질문 넷을 만든다. 약속일이 비어 있는 12행(0.6%)은 지연을 계산할 수 없으므로 &quot;지연 아님&quot;으로 두면 안 되고 &quot;알 수 없음&quot;으로 따로 세어야 한다. 생성 시각의 최솟값이 1970-01-01인 3행은 옛 시스템에서 이관하며 빈 시각이 기원 시각으로 채워진 흔적으로 보이는데, 정말 그런지는 서 대리에게 물어야 안다.
          </p>
          <p className="leading-7">
            가장 흔한 입고 예정일이 <code>9999-12-31</code>(83행, 5.5%)이라는 것도 질문거리다. 날짜를 모를 때 담당자들이 먼 미래를 넣는 습관일 텐데, 이 값으로 날짜 계산을 하면 도구마다 다르게 반응한다.
          </p>
          <p className="leading-7">
            파이썬은 이틀을 더하는 순간 <code>OverflowError: date value out of range</code>로 멈추고, SQLite는 <code>date('9999-12-31','+2 days')</code>가 조용히 빈 값을 돌려준다(둘 다 실행 확인). 멈추는 쪽이 오히려 낫고 조용한 쪽이 위험하다.
          </p>
          <p className="leading-7">
            이 자리표시가 붙은 발주가 달린 주문 라인은 78개다. 값 그대로 약속일과 비교하면 이 라인이 전부 지연으로 판정되므로, 날짜 열은 비교하기 전에 양 끝을 먼저 보고 &quot;날짜 아님&quot;을 뜻하는 값을 따로 표시해 둔다.
          </p>
        </div>
        <CalculationWalkthrough
          title="날짜 양 끝이 만드는 거짓 경보 (가정한 표본)"
          question="입고 예정일의 자리표시 83행은 전체의 몇 퍼센트이고, 라인 단위로는 얼마나 영향을 줄까?"
          scope="가상 추출 파일에서 센 값이다. 라인 78개는 이 발주 중 하나라도 달린 주문 라인 수다."
          steps={[
            { label: "자리표시 비율", expression: "83 ÷ 1,500", result: "5.5%", reason: "eta가 9999-12-31인 발주 행이다." },
            { label: "달린 라인", expression: "중복 라인 제외", result: "78개", reason: "한 라인에 발주 여러 개가 붙으면 라인은 한 번만 센다." },
            { label: "그대로 비교하면", expression: "9999-12-31 > 약속일", result: "78개 전부 지연", reason: "미정과 지연이 구별되지 않는다." },
          ]}
          conclusion="자리표시는 지연이 아니라 날짜 없음이다. 같은 열을 쓰는 질의마다 이 처리를 반복하지 않도록 정제 층에서 한 번만 비운다."
          caveats={["자리표시 83행이 모두 서로 다른 라인에 붙은 것은 아니라서 건수가 83보다 작은 78이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            기원 시각에 관해서는 실제 사고가 하나 알려져 있다. 비누 가네시는 2013년에 Palantir에서 거래 저장소를 은행에 올렸다가, 실제 데이터의 빈 시각이 1970년으로 읽히는 바람에 보존 기간 로직이 그때부터 지금까지의 10분 구간을 전부 만들어 서버가 메모리 부족으로 죽은 일을 자기 실수담으로 적었다.
          </p>
          <p className="leading-7">
            그가 기억하는 숫자(키 공간 약 230만 개, 다시 올리는 데 필요한 메모리 약 14TB)는 기억에 기댄 것이라 크기보다 방향으로 읽어야 한다. 본인의 진단은 명세와 조사는 있었지만 그 시스템이 고객의 운영 데이터로 도는 모습을 본 사람이 없었다는 것이었다.
          </p>
          <p className="leading-7">
            이 사례의 자세한 맥락은 <Link to="/cs/ai/forward-deployed-field-cases">현장 사례 모음</Link>에 있고, 여기서는 날짜 열의 양 끝을 열어 보는 이유로만 가져왔다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭(본인 실수담)">
          비누 가네시, Latent Space 기고(2026-09 게시본)를 2026-12-25에 직접 읽었다. 숫자는 본인 기억이고 강연 영상 원문은 열지 못했다.
        </SourceLine>
        <Invented>이 글의 1970-01-01 행 3개와 9999-12-31 행 83개는 난수로 심은 값이다. 실제 사고의 원인과 다를 수 있다는 점을 전제로 읽어야 한다.</Invented>
      </section>

      <section id="five" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 담당자가 아는 다섯 건을 표에서 찾아 맞춰 본다</h2>
        <ShortExplainer spec={HEAD_FIVE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            통계를 아무리 봐도 &quot;이 표로 지연을 맞게 계산하는가&quot;에는 답이 나오지 않는다. 가장 빠른 신뢰 검사는 서 대리가 이미 답을 아는 주문 라인 다섯 개를 받아 표에서 같은 값이 나오는지 보는 것이다. 목요일에 서 대리는 기억에 남는 건 다섯 개를 불러 주고, 엔지니어는 허브 글의 계산(입고 예정일에 출하 2일을 더해 약속일과 비교)을 그대로 적용한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">주문 라인</th>
                <th className="py-2 pr-3">서 대리(일)</th>
                <th className="py-2 pr-3">표, 첫 발주만</th>
                <th className="py-2 pr-3">표, 모든 발주의 마지막 입고</th>
                <th className="py-2">판정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">SO-1042/2</td><td className="py-2 pr-3">15일 지연</td><td className="py-2 pr-3">15</td><td className="py-2 pr-3">15</td><td className="py-2">일치</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">SO-1042/1</td><td className="py-2 pr-3">지연 아님</td><td className="py-2 pr-3">−6</td><td className="py-2 pr-3">−6</td><td className="py-2">일치</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">SO-1050/1</td><td className="py-2 pr-3">8일 지연</td><td className="py-2 pr-3">−2</td><td className="py-2 pr-3">8</td><td className="py-2">첫 발주만 보면 틀림</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">SO-1061/3</td><td className="py-2 pr-3">4일 지연</td><td className="py-2 pr-3">−3</td><td className="py-2 pr-3">−3</td><td className="py-2">불일치</td></tr>
              <tr><td className="py-2 pr-3">SO-1077/2</td><td className="py-2 pr-3">지연 아님</td><td className="py-2 pr-3">−2</td><td className="py-2 pr-3">−2</td><td className="py-2">일치</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            다섯 건에서 얻는 것은 정답률이 아니라 틀린 이유 둘이다. SO-1050/1은 주문 100개가 발주 7745(60개, 1월 14일)와 7746(40개, 1월 24일) 둘로 나뉘어 들어오는 라인인데, 첫 발주만 따라가면 지연이 없고 마지막 입고를 따라가야 8일 지연이 나온다. 앞 절의 &quot;한 라인에 발주가 여러 개&quot;라는 분포가 현실에서 어떤 모양인지 보여 주는 건이다.
          </p>
          <p className="leading-7">
            SO-1061/3은 표가 고칠 수 없는 불일치인데, 서 대리 말로는 공급사가 전화로 1월 16일에야 보낼 수 있다고 했는데, 구매 시스템의 발주 7760은 예정일이 1월 9일 그대로다. 전화 내용이 시스템에 반영되지 않았다는 뜻이며, 이는 입고 예정일 열을 어디까지 믿을지로 이어진다.
          </p>
          <p className="leading-7">
            이 대조에서 지킬 것은 셋이다. 서 대리가 고른 다섯 건은 기억에 남은 사건이라 편향돼 있으니 정확도로 보고하지 말고 어긋난 이유를 찾는 데만 쓴다. 불일치한 건은 표를 탓하기 전에 &quot;서 대리가 어디서 그 답을 알았는가&quot;(전화, 엑셀, 공급사 메일)부터 묻는다. 다섯 건이 모두 맞았더라도 안심하지 말고 틀린 건을 일부러 한두 개 더 달라고 한다.
          </p>
        </div>
        <Invented>다섯 건의 주문 번호, 서 대리의 답, 발주 7745·7746·7760·7770의 값(SO-1042 두 줄만 허브 글과 같음). 계산 규칙은 허브 글의 규칙이고 표의 값은 파이썬으로 계산해 맞춘 출력이다.</Invented>
      </section>

      <section id="trust" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 어느 열을 믿을 것인가: 누가 그 열을 보고 일하는가</h2>
        <ShortExplainer spec={HEAD_TRUST} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            열이 맞는지 틀린지는 표만 봐서는 가려지지 않고, 그 열이 틀렸을 때 누가 알아채고 고치는지를 물어야 가려진다. 돈, 출하, 법적 의무와 묶인 열은 틀리면 누군가 곧바로 불평하므로 대체로 맞다. 자유 입력 열이나 선택 입력 열, 값의 절반이 &quot;기타&quot;인 코드 열은 아무도 보고 일하지 않으니 의심한다. 이 판단 기준은 일반 실무의 경험칙이며 특정 문헌에서 가져온 것이 아니다.
          </p>
          <p className="leading-7">
            측정으로 확인할 수 있는 것도 있다. 입고 예정일이 정말 유지되는 열이라면 만든 뒤에 고쳐진 행이 많아야 하는데, 갱신 시각이 생성 시각보다 늦은 행은 1,500행 중 53행(3.5%)뿐이다. 그중 24행은 상태 변경 기록이라 예정일을 고쳤을 가능성이 있는 것은 많아야 29행이다. 공급사가 전화로 날짜를 바꿔 말해도 시스템에는 거의 반영되지 않는다는, 앞 절의 SO-1061/3과 같은 이야기를 숫자가 다시 말하고 있다.
          </p>
          <p className="leading-7">
            값이 같은 두 열도 따로 묻는다. 요청일과 약속일은 약속일이 비어 있지 않은 1,986행에서 전부 같다(1986/1986). 고객이 부른 날짜를 영업이 그대로 약속으로 확정하는 업무 규칙인지, 한 열을 다른 열에 복사하는 화면 동작인지는 표로 가를 수 없다.
          </p>
          <p className="leading-7">
            사라 콘스탄틴은 공장 센서 자료를 정리한 경험에서, 같은 값의 두 열이 한 센서의 복사본이면 지워도 되지만 서로 다른 센서가 우연히 같은 값을 낸 것이면 지우면 안 되는데 그 차이는 기계를 아는 사람이 알려 주지 않으면 알 수 없다고 썼다.
          </p>
        </div>
        <SourceLine kind="당사자 1인칭(자기 경험에 대한 글)">
          사라 콘스탄틴, The Great Data Integration Schlep(2024-09)을 2026-12-25에 직접 읽었다. 항공우주 제조사가 시험 결과를 손으로 쓴 서식의 스캔 PDF로 보관한다는 대목은 본인이 전해 들은 이야기라고 밝히므로 이 글에서는 쓰지 않았다.
        </SourceLine>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">열</th>
                <th className="py-2 pr-3">판정</th>
                <th className="py-2">근거와 남은 질문</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">so_line.qty</td><td className="py-2 pr-3">믿음</td><td className="py-2">출하와 청구에 묶임(일반 실무 판단, 이 표로 따로 검증하지는 않음)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">po.state</td><td className="py-2 pr-3">믿음</td><td className="py-2">바뀔 때마다 기록이 쌓임(24건)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">so_line.promise_dt</td><td className="py-2 pr-3">조건부</td><td className="py-2">12행 빈 값, 요청일과 전부 같음. 고쳐졌는지 이력이 없음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">po.vendor_id</td><td className="py-2 pr-3">조건부</td><td className="py-2">V-502가 마스터에 없음(196행)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">po.so_ref</td><td className="py-2 pr-3">조건부</td><td className="py-2">자유 글, 파싱 93.8%</td></tr>
              <tr><td className="py-2 pr-3">po.eta</td><td className="py-2 pr-3">의심</td><td className="py-2">고쳐진 흔적 29행 이하, 자리표시 83행, SO-1061/3은 공급사 전화 날짜(1월 16일)와 시스템 예정일(1월 9일)이 7일 어긋남</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            판정표의 &quot;의심&quot;은 &quot;쓰지 않는다&quot;가 아니다. 입고 예정일은 이 예제의 핵심 열이라 버릴 수 없으니, 두 번째 주부터는 화면에 출처와 신뢰 정도를 같이 보여 주거나 공급사가 확약한 날짜를 받는 별도 경로를 설계에 올린다. 의심 열을 일찍 알아내는 값은 설계가 그 열을 전제하기 전에 알려 주는 데 있고, 이렇게 정리한 질문 목록은 접근 요청서를 보완하는 근거도 된다.
          </p>
        </div>
      </section>
    </>
  );
}
