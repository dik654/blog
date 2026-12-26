import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OPERATIONS, SOURCE } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SHIFT_ROSTER = `# 야간 교대 역할표 (예시, 인원과 시각은 가정)
현장 확인   시설 엔지니어 1   경보 위치로 이동, 상황 판단, 상황실에 보고
상황실      시설 엔지니어 1   119 신고와 사내 전파, 감시 화면 기록, 소방 맞이
호출 대기   전기 선임자       30분 안 도착, 차단 범위 결정
호출 대기   IT 당직           서비스 전환 판단, 끌 부하 순서 결정
자격 확인   오늘 밤 UPS 바이패스를 조작할 수 있는 사람: 현장 확인 1명`;

const MOP_NORMAL = `# 배터리 랙 이설 MOP 단계 기록 (예시 출력)
01 시작 조건  SOC 28%  (기준 30% 이하)   작업 A 09:02  확인 B 09:03  통과
02 끊기       UPS 본체 출력 차단          작업 A 09:10  확인 B 09:11  통과
03 끊기       1번 랙 BPU 차단, 전압 0V    작업 A 09:14  확인 B 09:15  통과
04 끊기       2번 랙 BPU 차단, 전압 0V    작업 A 09:18  확인 B 09:19  통과
...
18 절연       8번 랙 전선 절연            작업 A 10:40  확인 B 10:41  통과
→ 18/18 통과, 이설 시작 가능`;

const MOP_FAULT = `# 같은 양식, 확인 칸이 막은 경우 (예시 출력)
01 시작 조건  SOC 80%  (기준 30% 이하)   작업 A 20:01  확인 -          보류
   → 방전 후 다시 측정. 다음 단계로 넘어가지 않음
04 끊기       2번 랙 BPU 차단, 전압 52V   작업 A 20:12  확인 B 20:13  불일치
   → 예상 결과(0V)와 다름. 되돌리기 계획 B-2 실행, 작업 중지
→ 2/18 통과, 이설 금지`;

/** 본문 대응: 5(source) → 6(operations). 원문은 짧게 인용하고, 운영 절은 3절의 18칸과 4절의 두 역할을 현장 문서로 옮긴다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 통계와 고시와 감사 결과가 실제로 말하는 것</h2>
        <div className="mb-6">
          <ShortExplainer spec={SOURCE} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 판단은 조사 응답, 정부 조사, 감사 결과, 고시에 기대고 있다. 출처마다 무엇을 말하고 무엇은 말하지 않는지 원문 몇 줄로 확인해 보자.
          </p>
        </div>

        <div id="source-uptime-outage" className="scroll-mt-20">
          <CitationBlock
            source="Uptime Institute · Annual Outage Analysis 2026 (2026.5, 2025년 데이터)"
            citeKey={1}
            href="https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf"
          >
            <span>요약: 중대 장애의 45%가 전력 원인(한 해 전 54%). 응답자의 92%가 최근 큰 장애에 사람 실수가 적어도 조금은 작용했다고 답했고, 사람 실수 장애의 59%는 절차 미준수였다.</span>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              사람 실수 장애의 원인은 절차 미준수 59%, 잘못된 절차 36%, 설치 문제 25%, 인력 부족 25%로 나뉜다(복수 응답). 87%는 더 나은 관리와 절차, 설정이었다면 막을 수 있었다고 답했다. 3절의 16칸이 정확히 첫째 항목이다.
            </p>
            <p className="leading-7">
              같은 보고서는 사람 실수가 실제보다 적게 잡힌다고 스스로 밝힌다. 시험이나 정비 중 실수로 생긴 배터리 장치 고장과 발전기 기동 실패를 보통 전력 문제로 분류하기 때문이다. 그래서 Uptime은 사람 실수를 근본 원인이 아니라 기여 요인으로 다룬다.
            </p>
            <p className="leading-7">
              이 숫자는 운영자 조사 응답이지 우리 센터의 고장 확률이 아니다. 보고서는 대전 화재를 제거 중 리튬 배터리가 열폭주에 들어간 사례로 요약했는데, 국내 경찰은 열폭주 발화는 없었고 작업 과실이라고 결론지었다. 인용할 때는 국내 수사 결론을 함께 적는다.
            </p>
          </div>
        </div>

        <div id="source-audit-board" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="아주경제 · 감사원 국정자원 화재 경위 및 대응·복구 실태 감사 결과 보도 (2026.9.7)"
            citeKey={2}
            href="https://www.ajunews.com/view/20260907153953136"
          >
            <q>무등록업체의 부실 시공과 허술한 관리·감독, 미흡한 초동 대응이 겹쳐 발생한 인재</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              감사원은 위법·부당 사항 18건을 적발해 징계 2건(4명), 주의 8건, 통보 8건을 요구했다. 원인 셋 가운데 둘은 작업 칸을 누가 채우는지에, 하나는 6절의 물 결정에 닿는다(해석).
            </p>
            <p className="leading-7">
              경찰 수사에는 계약 구조가 드러난다. 조달청 발주를 공동 수주한 업체가 일괄 하도급을 주고 그 업체가 다시 재하도급했으며, 하도급 업체 직원 2명은 원청 직원으로 위장 입사했다. 국정자원은 하도급 사실을 몰랐다고 진술했다.
            </p>
            <p className="leading-7">
              하도급이 여러 겹이면 실제로 손을 대는 사람이 계약서의 그 사람이 아닐 수 있다(해석). 그러면 절차서가 그 사람에게까지 내려갔는지도 아무도 확인하지 못한다. 원장을 포함해 19명이 입건됐다.
            </p>
          </div>
        </div>

        <div id="source-pangyo-gov" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="데일리안 · 과기정통부 SK C&C 화재·카카오 장애 조사 결과 (2022.12.6 발표)"
            citeKey={3}
            href="https://www.dailian.co.kr/news/view/1180889/"
          >
            <q>특정 공간의 UPS에 동시 장애가 생기면 거기서 전력을 받는 서버는 끊길 수밖에 없는 구조</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              정부 조사는 배터리와 UPS가 물리적으로 분리되지 않아 화재 열기로 일부 UPS가 멈췄다고 정리했다. 같은 발표를 보도한 전자신문에 따르면 카카오톡과 카카오T 등 주요 서비스는 최대 127시간 33분 동안 장애를 겪었고, 피해 접수는 10만5116건이었다.
            </p>
            <p className="leading-7">
              127시간 33분은 카카오 전체가 아니라 주요 서비스의 최대값이다. 정부는 운영 도구 이중화, 데이터센터 전소 가정 훈련, 장애 시 이용자 고지와 보상 기준을 함께 요구했다.
            </p>
          </div>
        </div>

        <div id="source-protection-rule" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="집적정보통신시설 보호지침 [별표] 보호조치 세부기준 (과학기술정보통신부고시 제2024-19호, 2024.6.1 시행)"
            citeKey={4}
            type="spec"
            href="https://www.law.go.kr/LSW/flDownload.do?flSeq=140735595"
          >
            <span>요약: 리튬배터리실은 원칙적으로 다른 전기설비와 분리된 격실에 두고, UPS 1개에 전력을 주는 배터리가 20kWh를 넘으면 반드시 분리한다. 축전지 사이 이격은 한국전기설비규정을 준용한다.</span>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              준용하는 한국전기설비규정(2026.1.5 시행판) 512.1.6은 이차전지 랙과 랙 사이 1m 이상, 랙과 벽 사이 앞쪽 1m 이상, 옆과 뒤 0.8m 이상을 요구한다. 랙 사이에 내화구조 격벽을 두거나 UL9540A 또는 동등 기준을 만족하는 배터리면 예외다.
            </p>
            <p className="leading-7">
              격실을 나누는 것은 배터리 불이 UPS를 함께 태우지 않게 하려는 것이고, 이격은 열폭주가 옆 랙으로 번지는 시간을 늦추려는 것이다. 같은 별표가 배터리실 안에 UPS 연결선 말고 다른 전력선을 깔지 못하게 한 것도 판교처럼 한 불이 다른 계통을 태우지 않게 하려는 장치다.
            </p>
            <p className="leading-7">
              끄는 쪽 규정도 있다. 리튬배터리 긴급상황 때 UPS와 배터리의 연결을 자동이나 수동으로 끊어야 하고, 준용하는 규정은 자동 비상정지를 5초 이내에 동작하게 한다. 상용 전원을 끊어도 배터리는 계속 전기를 내기 때문이다.
            </p>
            <p className="leading-7">
              대전의 배터리 이전 작업이 바로 이 방향의 작업이었다. 연합뉴스에 따르면 국정자원은 판교 화재를 계기로 전산실 안 배터리 384팩을 6개 조로 나눠 지하로 옮기던 중이었고, 그날은 둘째 조 작업이었다. 위험을 줄이려는 작업이 그 자체로 가장 위험한 순간을 만들었다.
            </p>
          </div>
        </div>

        <div id="source-drill-rule" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="집적정보통신시설 보호지침 [별표] 시설보호계획 및 업무연속성계획 (제2024-19호)"
            citeKey={5}
            type="spec"
            href="https://www.law.go.kr/LSW/flDownload.do?flSeq=140735595"
          >
            <q>실제 재난상황을 반영한 시나리오</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              별표는 이런 시나리오로 모의대응훈련을 분기마다 1회 이상, 소방과 전기 관계기관과의 합동 훈련을 해마다 1회 이상 하도록 정한다. 2022년 판교 화재 전의 훈련은 트래픽 폭증 대비였고 센터 전체 정지는 없었다.
            </p>
            <p className="leading-7">
              고시가 정하지 않는 것도 있다. 본문 제5조는 24시간 경비가 가능한 상근 경비원과 주요시설 관리 경력 2년 이상의 전문인력을 두라고만 하고, 교대 형태는 정하지 않는다. 교대가 사업자마다 다르고 공개 자료가 드문 까닭이다.
            </p>
            <p className="leading-7">
              원문을 겹쳐 보면 경계가 보인다. 통계는 사람 요인이 크다는 것을, 감사와 수사는 어느 칸이 비었는지를, 고시는 설비와 훈련의 최소선을 말한다. 그 최소선 위에서 칸을 실제로 채우게 만드는 일은 운영 조직의 몫이다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 교대, 인수인계, 훈련: 순서를 몸에 남기는 장치</h2>
        <div className="mb-6">
          <ShortExplainer spec={OPERATIONS} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            3절의 18칸과 4절의 두 역할은 문서로만 있으면 다음 사고에서도 비어 있다. 현장은 교대표, 인수인계 항목, 단계 기록, 훈련 일정으로 그 칸을 매일 채우게 만든다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">밤에 현장에 있는 사람은 누구인가</h3>
          <p className="leading-7">
            Uptime Institute는 설비를 멈추지 않고 정비할 수 있는 등급의 시설에 교대마다 자격을 갖춘 운영자 1~2명이 24시간 상주하라고 권하고, 사람 없이 돌리는 운영은 말린다. 자동화된 장애는 연쇄로 번지기 쉽고, 결국 사람이 현장에서 차단기를 만지고 장비를 다시 켜야 하기 때문이다.
          </p>
          <p className="leading-7">
            국내 교대 형태는 법이 정하지 않아 공개 자료가 단편적이다. 부산의 100MW급 외국계 센터 공고는 운영 엔지니어를 4조 2교대로 뽑았고, 한 시설관리 현직자는 정직 엔지니어는 주간, 도급 인력은 주간과 교대가 섞인다고 적었다(경험담). 한 센터, 한 사람의 이야기라 업계 전체로 넓히지 않는다.
          </p>
          <p className="leading-7">
            같은 현직자는 배터리 장치, 비상 발전기, 냉각탑, 펌프 운영이 거의 다 도급이라고 썼다(경험담). 그렇다면 밤에 현장을 지키는 사람이 정직원이 아닐 수 있고, 장애 때 그 장비를 만질 자격자가 지금 현장에 있는지가 이 구조에서 갈린다(해석).
          </p>
          <p className="leading-7">
            교대 길이도 실수와 이어진다. Uptime 조사에서 평균 교대는 8~10시간이고, 결원을 메우려 12시간을 넘기는 곳도 많다. Uptime은 12시간을 넘는 교대를 없애고 초과근무를 10% 아래로 묶으라고 권한다. 직원은 수당과 긴 휴일 때문에 오히려 긴 교대를 좋아하기도 해서, 바꿀 때는 천천히 바꾼다.
          </p>
          <p className="leading-7">
            아래는 4절의 두 역할을 교대표로 옮긴 예다. 마지막 줄처럼 사람 수가 아니라 오늘 밤 그 장비를 조작할 수 있는 사람이 누구인지를 따로 적는다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{SHIFT_ROSTER}</code>
          </pre>

          <h3 className="mt-8 text-xl font-semibold">인수인계에 적는 평소와 다른 상태</h3>
          <p className="leading-7">
            정비 중에는 보호 장치 일부를 꺼 둔다. 작업 절차서 양식에는 건물 자동제어 경보를 정비 모드로, 가스 소화설비를 수동 전용으로 바꾸는 단계와 작업 뒤 되돌리는 단계가 따로 있다(학습 자료). 먼지와 공구 때문에 가스가 잘못 방출되지 않게 하려는 것이다.
          </p>
          <p className="leading-7">
            그 상태를 다음 근무자가 모르면 그 시간 동안 센터는 보호 없이 돈다(해석). 그래서 교대 때 넘기는 목록은 이렇게 짠다.
          </p>
          <ol>
            <li>하고 있던 계획 작업과 그 작업 절차서의 현재 칸 번호</li>
            <li>정비 모드나 수동 전용으로 돌려 둔 설비, 억제한 경보, 되돌릴 시각</li>
            <li>한쪽 계통을 내려 이중화가 깎인 구역과 그 이유</li>
            <li>미해결 경보와 다음 근무자가 확인할 값</li>
            <li>오늘 밤 호출할 자격자와 연락 순서</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">작업 절차서의 칸을 남기는 기록</h3>
          <p className="leading-7">
            Uptime의 작업 절차서 해설은 단계마다 예상 결과를 적고 기술자가 이니셜과 시각을 남기게 한다. 아래 두 기록은 3절의 18칸을 같은 양식에 담은 것인데, 하나는 모두 통과한 경우이고 하나는 칸이 작업을 막은 경우다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MOP_NORMAL}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MOP_FAULT}</code>
          </pre>
          <p className="leading-7">
            판단을 가르는 열은 예상 결과다. 끊었다고 적는 것만으로는 모자라고, 전압이 0V인지 재서 예상과 같아야 다음 칸으로 간다. 다르면 미리 설계한 되돌리기 계획을 실행한다. Uptime은 절차서를 적어도 해마다 한 번, 그리고 설정값을 포함해 설비가 바뀔 때마다 다시 보라고 권한다.
          </p>
          <p className="leading-7">
            너무 긴 절차서도 실패한다. Uptime은 지나치게 자세한 절차서에서 기술자가 단계를 건너뛰거나 지루해져 집중을 잃는다고 경고하고, 설계사가 만든 첫 판을 운영팀이 넘겨받아 직접 고쳐 쓰게 하라고 권한다. 목적을 이해한 사람이 칸을 지킨다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">위험을 나누는 작업 날짜와 시간대</h3>
          <p className="leading-7">
            학습 자료는 이중화된 A계통과 B계통의 정비 기간을 겹치지 않게 며칠씩 떼어 잡으라고 한다. A를 정비하는 동안 B 하나로 버티는데 같은 날 B까지 만지면 이중화가 없어지고, 정비한 쪽이 정말 안정한지 지켜볼 기간도 필요하기 때문이다.
          </p>
          <p className="leading-7">
            국내 한 현직자는 배터리 방전 시험, 발전기 부하 시험, 설비 교체를 주로 새벽, 주말, 명절 전후에 한다고 적었다(경험담). 서버 사용량이 낮은 시간으로 위험한 작업을 미는 것인데, 그 시간은 사람이 가장 적고 지친 시간이기도 하다(해석).
          </p>

          <h3 className="mt-8 text-xl font-semibold">분기마다, 실제 손동작까지 하는 훈련</h3>
          <p className="leading-7">
            고시의 분기 1회 모의대응훈련은 현장에서도 같은 주기로 돈다. 한 하이퍼스케일러 현직자 인터뷰 영상은 긴급 장애 복구까지를 분기마다 훈련하고, 비상 절차를 미리 익혀 분 단위로 대응하게 한다고 말한다(발표 영상). 실제로 두 장애가 겹쳤을 때 훈련 덕에 침착했다는 경험도 덧붙인다.
          </p>
          <p className="leading-7">
            도상 훈련은 부서 사이 연락 틈을 찾는 데 좋지만 손동작은 남기지 못한다. 학습 자료는 어둠 속에서 수동 우회 스위치를 찾는 연습까지 넣으라고 한다. Uptime 2023년 조사에서는 응답 조직의 70% 넘게 실제로 시설 전원을 끊는 시험을 하고, 그중 약 95%가 적어도 해마다 한 번 한다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">출입은 한 명씩, 소방은 미리 알게</h3>
          <p className="leading-7">
            한 국내 센터 소개 영상에서 서버룸은 한 명씩 들어가며 IC카드, PIN 번호, 정맥 인증의 세 단계를 거친다(발표 영상). 영상은 이유를 말하지 않지만, 한 명씩 들이는 것은 앞사람 뒤로 따라 들어가는 사람을 막으려는 장치로 읽힌다(해석).
          </p>
          <p className="leading-7">
            하지만 문이 단단할수록 비상 때 소방이 들어오기 어렵다. OVH 화재를 조사한 프랑스 기관은 공공 소방대의 개입을 쉽게 하도록 비상 절차와 전원 차단 절차를 함께 만들고 훈련하라고 권고했고, 카카오도 센터 전용 화재 대응 문서를 소방서와 공유하기로 했다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">다시 켤 때도 지키는 순서</h3>
          <p className="leading-7">
            전원이 돌아왔을 때 서버가 네트워크 스위치보다 먼저 켜져 가상화 서버가 네트워크 카드를 꺼 버린 일이 있었다(경험담). 한 클라우드 사후 보고서에서는 랙 상단 스위치 3대를 코어에 다시 붙이는 데 수작업이 들었고, 일부 서버는 갑작스러운 정전 뒤 RAID 설정이 없다는 오류를 내 디스크를 다시 꽂아야 했다.
          </p>
          <p className="leading-7">
            그래서 복전 순서를 비상 절차서에 적어 둔다. 망, 인증과 DNS, 저장소, 서버, 서비스 순이다. 뒤 단계가 앞 단계 없이 먼저 켜지면 연결 실패를 그대로 안고 올라오기 때문이다(해석). 끌 때보다 켤 때 손이 더 많이 간다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">대전 화재를 끝까지 따라간 기록</h3>
          <p className="leading-7">공개된 수사와 감사 결과만으로 증상에서 재발 방지까지 적어 보자.</p>
          <ol>
            <li>증상: 배터리 이전 작업 중 5번 랙에서 발화, 전산실 전체로 번짐.</li>
            <li>원인: 18칸 중 2칸만 채움. 2~8번 BPU 미차단, 절연 생략, SOC 약 80%. 경험 없는 재하도급 인력, 설명을 못 들은 2명.</li>
            <li>격리: 물 사용 자제 요청으로 첫 주수가 약 3시간 늦었고 전원 차단과 방수포 조치가 없었음.</li>
            <li>복구: DR을 갖춘 54개 중 7개만 DR로 넘어감. 나머지는 백업에서 재설치, 709개 전체 복구에 95일.</li>
            <li>재발 방지(이 글의 정리): 칸마다 예상 결과와 확인 서명, 작업 전 브리핑 인원 확인, 배터리 화재 EOP를 소방과 함께 작성, DR 정기 절체 훈련, 백업을 다른 방화 구획으로.</li>
          </ol>
          <p className="leading-7">
            사람을 움직이는 장치는 여기까지다. 그렇다면 원인을 끝내 모르는 불은 어떻게 다루고, 이 글의 숫자가 답하지 못하는 것은 무엇일까?
          </p>
        </div>
      </section>
    </>
  );
}
