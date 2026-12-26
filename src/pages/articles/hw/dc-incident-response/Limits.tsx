import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(18칸 중 2칸, 14분, 709·54·7)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 끊지 못한 불과 원인을 모르는 불이 남긴 경계</h2>
        <div className="mb-6">
          <ShortExplainer spec={LIMITS} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            대전 화재는 수사로 원인이 밝혀졌지만 모든 사고가 그렇지는 않다. 2021년 3월 10일 OVHcloud 스트라스부르 SBG2 화재는 프랑스 산업사고조사기관 BEA-RI가 공식 보고서를 냈는데도 발화 원인을 확정하지 않았다.
          </p>
          <p className="leading-7">
            보고서에 따르면 불은 UPS 한 대와 거기 연결된 배터리, 서로 다른 두 방에서 거의 동시에 난 것으로 돼 있고, 그 UPS 뒷면 센서에는 밤 11시 15분께와 0시 30분 조금 뒤에 이상한 습도 상승이 기록됐다. 보고서는 습기가 내부 단락을 일으킬 수 있지만 그것만으로 원인을 정할 수는 없다고 썼다.
          </p>
          <p className="leading-7">
            원인 후보로는 근처 냉각 설비에서 온 습기, 그날 아침의 정비 작업, 정상 범위 밖 운전이 함께 올랐고 판단은 사법 감정으로 미뤄졌다. 그 UPS는 며칠 전부터 원인 모를 바이패스 전환을 되풀이해 정비를 받았고, 그날 아침에도 작업이 있었다.
          </p>
          <p className="leading-7">
            그런데 OVH는 고장 순간의 UPS 운전 기록을 갖고 있지 않았다. 같은 이상이 며칠째 반복되는데 기록이 남지 않으면, 사고 뒤에도 무엇이 먼저였는지 알 수 없다. 반복되는 이상은 고치고 끝낼 일이 아니라 기록을 남기고 원인을 따로 캘 일이다(해석).
          </p>
          <p className="leading-7">
            끄는 쪽에서도 길이 막혔는데, BEA-RI 기록으로 소방은 0시 59분에 도착해 전기가 살아 있는 아크를 보고 물줄기를 펴 둔 채 차단을 기다렸다. 구내 변전소는 고객 소유라 배전사업자가 손댈 수 없었고, 결국 상위 변전소에서 원격으로 끊어 1시 50분에 효력이 났다.
          </p>
          <p className="leading-7">
            소방 보고서를 인용한 The Register는 전원 차단을 3시 29분께로 적었다. 두 시각은 서로 다른 지점의 차단일 수 있어, 인용할 때는 출처를 함께 적는다. BEA-RI는 OVH에 소방과 함께 전원 차단을 포함한 비상 절차를 만들고 훈련으로 실행하라고 권고했다.
          </p>
          <p className="leading-7">
            건물에는 에너지실의 자동 소화설비가 없었다. BEA-RI는 배터리실만 보호해서는 불을 막지 못했다며, 배터리를 충전하는 전기 설비가 있는 방까지 같은 방화 기준을 적용하라고 규제 당국에 권고했다. 7절의 격실 규정과 같은 방향이다.
          </p>
        </div>

        <ProgressiveDetail
          title="리튬 배터리 불에는 왜 가스 대신 물을 쓸까?"
          preview="가스는 산소를 줄여 불꽃을 누르지만 열을 빼지 못한다. 물은 열을 빼지만 전기가 살아 있으면 쓸 수 없다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              열폭주는 셀 하나가 스스로 데워지며 이웃 셀까지 번지는 현상으로, 분당 20°C 넘게 오르고 300°C를 넘는다. 청정 가스는 불꽃을 잠시 누를 수 있어도 열을 빼지 못해 다시 붙는다. 판교에서도 가스 소화가 작동했고 소방이 약 1시간 가스로 진압하다 물로 갔다.
            </p>
            <p className="leading-7">
              물을 쓰려면 먼저 전기를 끊어야 한다. 판교에서는 오후 4시 52분께 소방이 전체 전력 차단을 요청했는데, 차단 뒤에도 UPS가 약 30분 전원을 공급했다. 그래서 고시는 UPS와 배터리 연결을 따로 끊는 장치를 요구하고, 카카오는 배터리실에 스프링클러를 더했다.
            </p>
            <p className="leading-7">
              가스 소화 절차 자체도 사람을 위한 순서다. 한 대학 서버실 안내에 따르면 감지기 두 개가 따로 신호해야 방출하고, 방출 전 60초 카운트다운 동안 사람이 나간다. 문 옆 버튼을 3초 넘게 누르면 60초 미룰 수 있지만 최후 수단이다.
            </p>
            <p className="leading-7">
              Uptime 2026 보고서에서 소화설비가 원인인 장애 비중은 한 해 사이 6%p 늘었다. 오방출과, 배터리 화재에 대비해 고감도 감지기와 스프링클러를 늘리면서 생긴 예방적 정지 때문이다. 안전 장치가 새 장애 원인이 되는 맞바꿈이다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="배터리실 규정의 숫자는 어디까지 고시에 있을까?"
          preview="고시에는 20kWh 격실 기준과 10초 감시 주기가 있고, 이격 거리와 5MWh는 전기설비규정에 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              「집적정보통신시설 보호지침」 별표는 배터리 관리 시스템의 계측 주기를 10초 이내로 두고, 2N 이상 예비 전력이면 주 설비와 예비 설비를 내화구조 격벽으로 나눈 공간에 두게 한다. 같은 방의 두 벌은 한 벌이기 때문이다.
            </p>
            <p className="leading-7">
              보도에 자주 나온 내화 격벽 한 구획당 5MWh는 고시에 없다. 한국전기설비규정 512.1.5의 전용건물 기준이고, 일반 건물의 부속 공간이면 512.1.6이 랙당 50kWh 이하, 건물 안 총 600kWh 이하로 따로 묶는다. 이 규정은 20kWh를 넘는 리튬계 저장장치에 적용된다.
            </p>
            <p className="leading-7">
              전기설비규정 수치는 2026년 1월 5일 시행판 기준이다. 고시가 준용할 당시의 판과 수치가 같은지는 판별로 대조하지 않았으니, 설계에 쓸 때는 적용 시점의 판을 확인한다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="작업마다 같은 심사를 받을까?"
          preview="반복 작업은 미리 승인하고, 위험한 작업만 위원회 심사를 받고, 급한 작업은 먼저 하고 나중에 검토한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              변경은 세 갈래로 나눈다. 필터 교체처럼 위험이 낮고 반복되는 표준 변경은 미리 승인하고, 배터리 장치 정비처럼 미리 승인된 절차가 없는 일반 변경은 변경 심의 기구가 위험을 평가해 승인한다. 이 분류는 ITIL을 따른 것이다.
            </p>
            <p className="leading-7">
              긴급 변경은 긴 심사의 위험이 빠른 처리의 위험보다 클 때 먼저 하고, NIST SP 800-128은 이런 계획 외 변경도 끝난 뒤 가능한 한 빨리 심의 기구가 검토하게 한다. Uptime은 심사의 깊이를 위험 평가 결과에 맞추라고 쓴다. 모든 작업을 같은 깊이로 심사하면 아무것도 깊이 보지 못한다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있다. 3절의 18칸과 36개 서명은 경찰 발표의 작업 순서를 이 글이 나눈 것이고, 실제 문서의 칸 수는 공개되지 않았다. 감사원 수치의 출처는 원문 보고서가 아니라 서로 일치하는 두 언론 보도다.
          </p>
          <p className="leading-7">
            교대 형태와 도급 구조는 채용 공고 한 건과 현직자 한 사람의 진술, 영상에 기댄다. 공식 기준과 통계가 없어서이며, 한 센터의 사정을 업계 전체로 넓히면 안 된다. Uptime 통계도 운영자 조사 응답이라 우리 센터의 확률이 아니다.
          </p>
          <p className="leading-7">
            서류와 실제의 거리도 남는다. 국정자원은 화재 한 달 전인 2025년 9월 3일 정보보호 관리체계(ISMS) 인증을 받았고, 심사 항목에는 재해복구 시험과 백업 관리가 들어 있었다. 기준을 문서로 충족한 것과 작업 칸을 실제로 채운 것은 별개다(해석).
          </p>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아간다. 문서가 있는지가 아니라 지난 분기에 실제로 그 순서를 밟아 봤는지 묻는다. 작업 대본은 칸마다 예상 결과와 다른 사람의 확인을, 비상 순서는 소방과 함께 짠 차단 범위를, DR은 실제 절체 기록을 요구한다.
          </p>
          <p className="leading-7">
            어디까지 끊을지 미리 그리는 법은{" "}
            <Link to="/cs/gpu/dc-power-intake-path#limits">데이터센터 전기 인입 경로</Link>에, 사고를 등급과 책임자가 있는 대응 기록으로 올리는 법은{" "}
            <Link to="/cs/isms-aml/isms-incident-response#triage-containment">ISMS 사고 대응</Link>에, 백업 사본이 원본과 함께 죽지 않게 두는 법은{" "}
            <Link to="/cs/isms-aml/isms-backup-recovery#bia-rpo-rto">ISMS 백업과 복구</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 작업에서 칸마다 예상 결과로 전압 0V를 적게 했다면, 그날 작업은 몇 번째 칸에서 처음 멈췄을까? 충전량 칸이 없었다면 어디서 멈췄을까? (답: 3절, 8절)
          </p>
          <p className="leading-7">
            판교의 야간 근무자가 둘이었지만 둘 다 현장 확인에 내려갔다면 14분은 줄었을까? 상황실에 남은 사람이 해야 할 일은 무엇일까? (답: 4절, 8절)
          </p>
          <p className="leading-7">
            DR을 갖춘 54개 시스템이 모두 분기마다 실제 절체 훈련을 해 왔다면 6절의 계산에서 어느 숫자가 바뀌고, 백업이 같은 방에 있던 문제는 그대로 남을까? (답: 6절, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
