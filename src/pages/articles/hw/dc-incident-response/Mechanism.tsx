import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NAMES } from "./viz/sectionHeads.shorts";
import SplitRolesViz from "./viz/SplitRolesViz";
import RecoveryFunnelViz from "./viz/RecoveryFunnelViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 작업(18칸 중 2칸, 5번 랙 발화)을 이어서 따라간다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 확인과 신고를 두 사람에게, 복구 도구를 두 곳에 둔다</h2>
        <SplitRolesViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절에서는 칸마다 서명을 둘 받았는데, 둘로 나누는 자리는 서명 말고도 있다. 한 사람이 두 일을 차례로 하거나 한 곳에 두 가지를 모아 두면 무엇이 함께 멈추는지 판교 화재로 보자.
          </p>
          <p className="leading-7">
            2022년 10월 15일 오후 3시 19분, 판교 데이터센터 지하 3층 배터리실에서 불이 났다. 관리자가 계단으로 내려가 직접 확인한 뒤에야 신고했기 때문에 첫 신고는 14분 뒤인 3시 33분이었고, 그 건물은 자동으로 소방에 알리는 대상도 아니었다.
          </p>
          <p className="leading-7">
            확인과 신고를 한 사람이 차례로 하면 신고는 확인이 끝날 때까지 기다린다. 그래서 현장 근무에는 적어도 두 사람을 두고, 한 명이 내려가 있는 동안 다른 한 명이 상황실에서 경보를 보고 신고와 전파를 맡게 한다(해석). 감전 위험이 있는 일을 혼자 하지 않으려는 이유도 겹친다.
          </p>
          <p className="leading-7">
            사람 수만으로는 모자란다. Uptime Institute가 든 한 센터는 교대마다 2~3명이 있었지만 핵심 설비를 다룰 자격자는 전체에서 2명뿐이라 장애마다 사람을 불러야 했다. 다른 사후 보고서에서도 현장 직원은 1시간 안에 왔지만 원인을 볼 전력 엔지니어는 3~4시간 뒤에 왔다.
          </p>
          <p className="leading-7">
            장소를 나누는 이유도 같은 화재에 드러난다. 정부 조사에 따르면 카카오의 서비스는 판교와 다른 센터에 이중으로 있었지만, 대기 쪽을 깨우는 운영과 관리 도구는 판교 안에서만 이중화돼 있었다. 카카오는 사내 계정 인증, 소스 관리, 배포, 위키도 그랬다고 밝혔다.
          </p>
          <p className="leading-7">
            감시 도구도 함께 꺼져 무엇이 죽었는지 보기도 어려웠다. 평소에는 도구를 한 곳에 모아 두는 편이 빠르고 편해서 이렇게 된다. 하지만 복구에 쓰는 도구가 복구 대상과 같은 건물에 있으면, 그 건물이 꺼지는 순간 복구할 손이 사라진다.
          </p>
          <p className="leading-7">
            카카오는 센터 전체가 꺼지는 상황을 설계에서 가정하지 않았고 훈련도 하지 않았다고 밝혔다. 정부는 사고 뒤 데이터센터 전소를 가정한 모의훈련을 요구했다. 해 보지 않은 장면에서는 도구가 어디 있는지부터 찾게 된다.
          </p>
          <p className="leading-7">
            즉 둘로 나누는 이유는 하나가 멈춰도 다른 하나가 움직이게 하려는 것이고, 그러려면 두 사람이 다른 일을, 두 도구가 다른 건물을 맡아야 한다. 구조 설명은 여기까지면 되니, 남은 일은 이 문서와 역할을 업계 이름으로 부르는 것이다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 작업 대본과 비상 순서의 표준 이름</h2>
        <div className="mb-6">
          <ShortExplainer spec={NAMES} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">하는 일은 앞에서 정했으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "SOP(표준 운영 절차)",
              description: "정상 운영 중 늘 하는 일을 통제하는 상위 문서다. 여러 작업 절차서를 묶고 그보다 덜 자세하다.",
              example: "Uptime Institute는 항온항습기 1·2호기 필터 교체 SOP를 호기마다 두되, 손동작은 같은 작업 절차서 하나를 함께 쓰게 하라고 설명한다.",
              boundary: "필터 교체 방법이 바뀌면 작업 절차서 하나만 고치면 되도록 나눈 구조다.",
            },
            {
              term: "MOP(작업 절차서)와 홀드 포인트",
              description: "핵심 부하에 영향을 줄 수 있는 계획 작업을 한 단계씩 적은 대본이다. 단계마다 예상 결과를 적고, 기술자가 마칠 때마다 이니셜과 시각을 남긴다.",
              example: "3절의 18칸이 MOP의 단계이고, 다음 칸으로 넘어가기 전 멈춰 확인하는 자리가 홀드 포인트(Go/No-Go 지점)다.",
              boundary: "Uptime은 감독자 동반을 회사 정책에 맡긴다. 칸마다 두 번째 서명을 의무로 둔 공개 표준은 찾지 못했다.",
            },
            {
              term: "되돌리기 계획(back-out plan)",
              description: "확인 단계 결과가 예상과 다르거나 작업 중 상용 전원이 끊기는 등 이상이 생기면 실행할 대체 단계다.",
              example: "MOP 안의 Go/No-Go 지점 뒤에 끼워 넣는다. 앞 단계를 거꾸로 밟는 것과 같지 않아 따로 설계한다.",
              boundary: "되돌리기 단계도 시험해 보지 않으면 작업 당일에 처음 실행된다.",
            },
            {
              term: "EOP(비상 운영 절차)",
              description: "이상 사건이 일어나면 발동해 순서대로 실행하는 상세한 서면 지침이다. 인쇄본을 쓰는 현장에 둔다.",
              example: "정전과 발전기 실패, 냉동기 정지, 침수, 소화설비 방출, 비상 전원 차단 버튼 작동처럼 상황마다 하나씩 둔다.",
              boundary: "예/아니오로 갈리는 흐름도로 만들어 코팅해 붙이는 형식은 학습 자료에만 있고 Uptime 정의에는 없다.",
            },
            {
              term: "LOTO(잠금·표지)",
              description: "작업 중 전원이 다시 들어오지 않게 차단 지점을 잠그고 표지를 거는 절차다.",
              example: "3절의 끊기 칸마다 잠금을 걸고, 실제로 전기가 없는지 시험한 뒤 다음 칸으로 넘어간다.",
              boundary: "상위 한 곳을 잠가도 배터리처럼 스스로 에너지를 품은 장비는 따로 막아야 한다.",
            },
            {
              term: "UPS(무정전 전원 장치)와 BPU(배터리 제어함)",
              description: "UPS는 정전 때 배터리로 서버 전기를 잇는 장치이고, BPU는 리튬 배터리 랙 위에서 그 랙의 전원을 다루는 제어함이다.",
              example: "대전 작업에서는 UPS 본체와 1번 랙 BPU만 끊고 2~8번 BPU는 살아 있었다.",
              boundary: "UPS를 끊어도 BPU는 자기 랙 배터리에 붙어 있으므로 랙 단위 확인이 따로 필요하다.",
            },
            {
              term: "SOC(충전 상태)",
              description: "배터리가 가득 찬 상태 대비 지금 얼마나 차 있는지를 나타낸 비율이다.",
              example: "업계 지침은 분리 작업 전 SOC를 30% 이하로 낮추라고 하지만 대전 작업 당시는 약 80%였다.",
              boundary: "SOC가 낮다고 불이 안 나는 것은 아니다. 경찰도 80%를 발화 원인이 아니라 불을 키운 요인으로 봤다.",
            },
            {
              term: "DR(재해복구)과 백업",
              description: "DR은 다른 장소에서 서비스를 이어 돌리는 체계이고, 백업은 데이터 사본이다.",
              example: "백업만 있는 시스템은 장비를 새로 마련해 다시 설치해야 하므로 DR보다 훨씬 오래 걸린다.",
              boundary: "DR도 실제로 넘겨 본 적이 없으면 사고 날 처음 넘기게 된다. 6절의 54개와 7개가 그 차이다.",
            },
            {
              term: "도상 훈련과 기능 훈련",
              description: "NIST SP 800-84는 장비를 움직이지 않고 시나리오로 역할과 판단을 토론하는 도상 훈련과, 모의 환경에서 실제처럼 맡은 일을 해 보는 기능 훈련을 나눈다.",
              example: "도상 훈련은 부서 사이 연락 틈을 찾고, 기능 훈련은 비상 순서를 찾아 꺼내는 시간과 실제 손동작을 잰다.",
              boundary: "도상 훈련만으로는 수동 우회 스위치를 어둠 속에서 찾는 손이 생기지 않는다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 18칸이 MOP이고, 칸 앞에서 멈추는 자리가 홀드 포인트다. 4절의 확인과 신고를 나눈 역할은 EOP의 첫 갈림길에 들어간다. 같은 이름으로 대전의 불 뒤를 끝까지 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 5번 랙에서 불이 난 뒤 709개 시스템이 돌아오기까지</h2>
        <RecoveryFunnelViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절의 작업을 다시 쓴다. 18칸 중 2칸만 채워져 2~8번 BPU가 살아 있는 채로 5번 랙에서 불이 났다. 그 뒤 EOP가 다뤄야 했던 갈림길은 무엇이었고, 복구는 얼마나 걸렸을까?
          </p>
          <p className="leading-7">
            첫 갈림길은 물이다. 리튬 배터리의 열폭주는 산소를 줄이는 가스로는 잠시 누를 뿐 열을 빼지 못해 다시 붙는다. 판교에서도 가스로 약 1시간을 버티다 결국 물로 갔다. 그런데 물은 전산 장비에도, 전기가 살아 있으면 소방관에게도 위험하다.
          </p>
          <p className="leading-7">
            감사원에 따르면 국정자원은 화재 직후 소방에 물 사용 자제를 요청했고, 전원 차단이나 방수포 조치는 없었다. 첫 물은 발화 약 3시간 뒤에 뿌려졌다. 물을 쓸지와 그 전에 어디까지 끊을지를 미리 정해 두지 않으면 그 자리에서 망설이게 된다.
          </p>
          <p className="leading-7">
            어디까지 끊을지는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#limits">전원 차단 범위 지도</Link>가 답한다. EOP는 그 지도를 가리키며 배터리 화재라면 어느 구역을 누가 끊고, 끊긴 것을 누가 확인하고, 언제 소방에 물을 쓰라고 말하는지를 순서로 적어 둔 문서다. 불은 다음 날 오후 6시께, 약 22시간 만에 꺼졌다.
          </p>
          <p className="leading-7">
            둘째 갈림길은 다른 곳으로 넘기는 일이다. 영향을 받은 시스템 709개 가운데 DR을 갖춘 것은 54개였고, 실제로 DR로 넘겨 살린 것은 7개였다. 판교 화재 뒤 내건 목표는 3시간 안의 복구였다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 불에서 복구까지"
          question="대전 화재에서 물을 쓰기까지, 그리고 DR로 넘기기까지 무엇이 얼마나 비었을까?"
          scope="감사원 결과를 보도한 두 기사와 행정안전부 발표의 수치만 쓴다. 분모는 정부가 정정한 709개다."
          steps={[
            {
              label: "발화에서 첫 물까지",
              expression: "23:13 − 20:16",
              result: "2시간 57분",
              reason: "물 사용 자제를 요청하는 동안 배터리 불은 열을 빼지 못한 채 커졌다.",
            },
            {
              label: "DR을 갖춘 비율",
              expression: "54개 ÷ 709개",
              result: "7.6%",
              reason: "다른 곳에서 바로 돌릴 준비가 있던 시스템의 몫이다. 나머지는 백업에서 다시 설치해야 했다.",
            },
            {
              label: "실제로 DR로 살린 비율",
              expression: "7개 ÷ 709개",
              result: "약 1%",
              reason: "보도는 0.98%로 적었다. 갖춘 54개 중에서도 넘어간 것은 7개뿐이다.",
            },
            {
              label: "갖춘 것 중 넘어간 비율",
              expression: "7개 ÷ 54개",
              result: "약 13%",
              reason: "넘겨 본 적이 없는 대기 시스템은 사고 날 처음 넘겨야 해서 대부분 쓰이지 못했다.",
            },
            {
              label: "1등급 평균과 목표",
              expression: "10.8일 = 259시간, 259시간 ÷ 3시간",
              result: "약 86배",
              reason: "가장 중요한 1등급 40개 가운데 DR을 갖춘 것은 13개(32.5%)였고, 평균 10.8일이 걸렸다.",
            },
          ]}
          conclusion="18칸 중 16칸이 빈 작업이 불을 냈고, 늦어진 물 결정이 약 3시간을 썼고, 넘겨 본 적 없는 DR이 54개 중 47개에서 쓰이지 않았다. 709개 전체 복구는 95일 뒤에 끝났다."
          caveats={[
            "발화 시각은 처음 보도에서 오후 8시 20분께, 감사원 결과 보도에서 8시 16분께로 다르다. 여기서는 감사원 쪽을 쓴다.",
            "초기 집계는 647개 중 이중화 47개(7.2%)였다. 집계 시점과 분모가 달라 감사원 수치만 쓴다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            백업은 있었지만 자리가 문제였다. 감사원에 따르면 백업 데이터 690개 가운데 237개가 원본과 같은 전산실에 있었고, 349개 시스템은 저장장치와 백업 설비가 같은 전산실에 있었다. 불 하나가 원본과 사본을 함께 태운 것이다.
          </p>
          <p className="leading-7">
            공무원 업무용 저장소 G드라이브는 백업이 아예 없어 복구하지 못했는데, 행정안전부는 대용량 저성능 저장소라 외부 백업이 어려웠다고 설명했다. 판교에서 본 공통 원인이 여기서는 같은 방의 원본과 백업으로 되풀이됐다.
          </p>
          <p className="leading-7">
            작업 하나를 끝까지 따라가 보니 빈칸은 작업 대본의 16칸, 늦어진 물 결정, 넘겨 본 적 없는 DR의 세 곳에 있었다. 작업 순서와 DR은 문서와 설비로 있었지만 지켜지거나 쓰이지 않았다. 이 판단의 근거가 된 통계와 고시와 감사 결과는 원문에서 뭐라고 말할까?
          </p>
        </div>
      </section>
    </>
  );
}
