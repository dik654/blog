import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { AIOPS_LIMITS_SHORT, AIOPS_QUIZ_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(하루 20건, 12건 발언, 50회)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 자동화 범위를 정하는 두 질문: 되돌릴 수 있는가, 누구 책임인가</h2>
        <div className="mb-6">
          <ShortExplainer spec={AIOPS_LIMITS_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            공개 사례들이 마지막 클릭을 사람에게 남긴 자리를 모아 보면, 기준은 AI가 할 수 있느냐가 아니라 되돌릴 수 있는 일인지와 그 일이 누구의 책임인지였다(해석).
          </p>
          <p className="leading-7">
            되돌리기 어려운 일은 사람이 누른다. 우아한형제들은 이슈 초안만 에이전트에게 맡겼고, Google은 닫힌 조치 집합 위에 사람의 확인을 두었다. 토스는 새 모델을 찾아 시뮬레이션, 검증, 벤치마크하는 일까지 에이전트에게 맡기되 배포 여부는 사람이 승인만 하게 했다[발표].
          </p>
          <p className="leading-7">
            책임의 자리도 같은 방식으로 정한다. 누가 가장 빨리 고칠지 미리 알 수 없어서 토스뱅크 DevOps팀은 날짜로 돌리는 장애 당번을 두지 않았고, 장애에는 아는 사람이 붙으며 요청 대응에만 요일별 당번을 둔다[발표].
          </p>
          <p className="leading-7">
            같은 팀은 대신 해 주기보다 스스로 하게 만드는 쪽을 택해, 배포에서 상태 확인이 실패하면 플랫폼팀이 대신 들여다보는 대신 배포 스크립트가 원인을 드러내게 고쳤다[발표]. AI 분석도 2절의 둘째 칸처럼 서비스 주인에게 가야 하는 이유가 여기 있다.
          </p>
          <p className="leading-7">
            그래서 AI가 들어와도 마지막 클릭의 위치는 사람용 자동화에서 정한 자리와 거의 같다(해석). 승인과 권한 경계를 에이전트 쪽에서 설계하는 방법은{" "}
            <Link to="/cs/ai/agent-approval-and-sandbox#why-two">에이전트 승인과 샌드박스</Link>와{" "}
            <Link to="/cs/ai/agent-control-boundaries#blast-radius">에이전트 통제 경계</Link>에서 다룬다.
          </p>
        </div>

        <ProgressiveDetail
          title="로그에 든 문자열이 에이전트를 조종할 수 있을까?"
          preview="로그와 에러 메시지는 외부 사용자가 일부를 정할 수 있는 입력이다. 유출 방향과 주입 방향을 따로 막는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한 연구는 공격자가 텔레메트리에 문구를 심어 장애 대응 에이전트가 악성 패키지 설치 같은 해로운 조치를 하도록 유도하는 공격을 보이고, 에이전트에 넣기 전에 텔레메트리를 정화하는 방어를 제안했다. 다만 확인한 것은 그 논문의 초록뿐이다.
            </p>
            <p className="leading-7">
              스택트레이스나 SQL 원문에는 바깥에서 들어온 문자열이 섞일 수 있다. 8절의 민감값 치환은 내부 구조가 밖으로 새는 쪽을 막고 정화는 밖의 지시가 안으로 들어오는 쪽을 막으므로, 둘 다 필요하다(해석).
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="분석 도구가 외부 LLM 하나에 묶여 있으면 무엇이 위험할까?"
          preview="공급사의 결제·정책 변경도 우리 장애 대응 능력의 장애가 된다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              토스증권은 상용 LLM 공급사가 선불제로 바꾸자 충전 문제로 오래 쓰지 못했고, 그때는 기도하는 것 말고 할 수 있는 게 없었다고 말했다. 이 경험 뒤 내재화를 필수로 판단했다[발표].
            </p>
            <p className="leading-7">
              장애 분석 도구가 외부 API 하나에 묶여 있으면 같은 일이 장애 대응 중에 일어난다(해석). 카카오가 대체 LLM 체인을 롤에 넣은 이유도 같다. 자체 서빙 역시 장애 시각에 몰리는 요청을 받아야 하는데, 토스는 대기열이 안전선을 넘으면 429를 돌려주고 클라이언트가 물러났다 다시 시도하게 한다[발표].
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있다. 3절의 80% 적중, 12건 발언, 11건 적중은 가정이다. 국내에서 장애 분석 AI의 오탐률을 숫자로 공개한 곳은 찾지 못했고, 공개된 것은 시간 지표나 형식 안정성뿐이다.
          </p>
          <p className="leading-7">
            6절의 시간 비교는 도입 전 26건과 도입 뒤 20건이라는 서로 다른 사건을 놓은 것이고 정확도는 담겨 있지 않다. [발표] 표시 숫자는 발표 영상의 자동 자막에서 옮겼으므로 숫자나 이름이 잘못 들렸을 수 있다. 1절과 8절의 사고 목록 역시 한 사람의 120일 기록이라는 한계를 안고 있다.
          </p>
          <p className="leading-7">
            벤더 글의 효과 수치도 조심해야 한다. 해결 시간을 최대 95% 줄였다는 식의 숫자는 측정 조건이 공개되지 않아 근거로 쓰지 않았고, 같은 벤더 글에서도 실패 과정과 구조 변경만 옮겼다.
          </p>
          <p className="leading-7">
            고르는 기준은 첫 장면으로 돌아간다. 칸마다 AI가 틀리면 무엇이 같이 틀리는지 묻고, 주인을 먼저 붙인 뒤 비교는 구조로 강제하며, 확신이 없으면 침묵시키고 조치는 좁은 명령과 사람의 확인 뒤에 둔다. 서버 쪽 지표를 처음부터 읽는 법은{" "}
            <Link to="/cs/ai/llm-serving-ops#observability-aiops">LLM 서빙 운영</Link>과{" "}
            <Link to="/cs/ai/vllm-paged-attention#prefix-caching">vLLM prefix caching</Link>에서 볼 수 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className="mb-6">
          <ShortExplainer spec={AIOPS_QUIZ_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 임계를 낮춰 하루 20건 가운데 18건에 말하게 했더니 틀린 요약이 3건이 됐다. 말한 것의 적중률과 사람 몫은 어떻게 바뀌고, 담당자들은 요약을 어떻게 대하게 될까? (답: 3절, 7절)
          </p>
          <p className="leading-7">
            평가셋을 만들 때 장애 뒤에 쓰인 포스트모템까지 조사 자료에 넣었다면, 그 평가로 정한 임계는 실제 새벽 알림에서 어느 쪽으로 틀릴까? (답: 8절)
          </p>
          <p className="leading-7">
            6절의 롤백을 사람 확인 없이 자동 실행하도록 바꾸면, 그 서비스에 설정 반영이 도는 중인 날 무엇이 막아 줄 수 있고 무엇은 막지 못할까? (답: 6절, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
