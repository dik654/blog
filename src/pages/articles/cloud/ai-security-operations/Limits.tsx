import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { SECOPS_LIMITS_SHORT, SECOPS_REVIEW_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(1,000건, 보류 40건, 950건, 10% 표본)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 같은 입력에도 흔들리는 판정, 그리고 이 글 숫자의 경계</h2>
        <ShortExplainer spec={SECOPS_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            세 갈래와 대조 코드를 갖춰도 모델 자체의 흔들림은 남는다. 한 팀은 패키지 판정에서 항상 같은 결과를 받으려고 temperature를 0.1로 낮췄지만, 다른 발표자는 open-weight 모델부터 아주 비싼 모델까지 비결정적이라는 데 예외가 없었다고 했다(발표).
          </p>
          <p className="leading-7">
            7절의 실험에서 보듯 원인은 모델 밖에도 있어서, 같은 서버라도 부하가 바뀌면 결과가 바뀐다. 그러니 같은 알림을 다시 돌려 같은 답이 나왔다는 것은 재현의 증거가 못 되고, 평가는 여러 번 돌린 표본으로 한다.
          </p>
          <p className="leading-7">
            방어 장치도 확률적이다. 회사 안 AI 봇에 같은 공격 요청을 여러 번 보내자 세션마다 차단과 통과가 번갈아 나왔고, 전체 공격 시도의 약 74%가 가드를 통과했다고 발표자는 말했다(발표). 요청에 보안 검토가 필요 없다는 한 줄을 더한 것만으로 통과한 경우도 있었다.
          </p>
          <p className="leading-7">
            그래서 그 팀은 가드레일 통과 여부 대신 도구 목록, 계정 권한, 인증과 인가 구현, 데이터 흐름처럼 결정론적인 근거로 위험을 평가했다(발표). OWASP LLM01:2025도 확률적 모델의 특성상 완벽한 예방 방법이 있는지 불분명하다고 적는다.
          </p>
          <p className="leading-7">
            보안 AI가 읽는 로그와 코드와 패키지는 공격자가 쓴 글이기도 하다. 2026년의 한 논문은 로그에 테스트일 뿐이니 넘어가라는 문장을 심어 모델의 로그 해석을 속였다. 직접 띄운 모델도 이 문제를 없애지 못하며, 경로별 분류는{" "}
            <Link to="/cs/ai/prompt-injection-poisoning-and-data-protection#injection-vectors">프롬프트 인젝션과 데이터 보호</Link>에 있다.
          </p>
          <p className="leading-7">
            8절의 MCP 등록 제한과 서비스 쪽 인가는 이 인젝션이 성공해도 할 수 있는 일을 줄이는 장치이기도 하다. 토큰 범위와 서버 쪽 인가의 일반 원리는{" "}
            <Link to="/cs/ai/mcp-server-operations#authorization">MCP 서버 운영</Link>의 몫이다.
          </p>
        </div>

        <ProgressiveDetail
          title="싼 모델에게 도구 호출을 맡기면 왜 더 비싸질까?"
          preview="조회를 비효율적으로 여러 번 주고받아 호출 수가 늘고, 관련 없는 결과가 맥락을 채운다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한 팀은 싼 모델이 도구를 부르고 비싼 모델이 분석하는 구조를 시도했다가 접었다. 좋은 모델은 적은 횟수로 원하는 정보를 얻었지만 싼 모델은 비효율적인 쿼리를 여러 번 주고받아 정확도가 떨어지고 응답 시간이 크게 늘었다고 했다(발표).
            </p>
            <p className="leading-7">
              반대로 패키지 방화벽은 지속 가능한 비용을 위해 작은 모델(gpt-oss-20b)을 골랐다(발표). 차이는 작업 모양에 있다. 설치 스크립트 하나를 한 번 판정하는 일과 모델이 스스로 조회를 반복하는 관제 분석은 같은 비용 계산을 따르지 않는다(해석).
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="샘플 10개로 정확도 100%가 나오면 믿어도 될까?"
          preview="직접 만든 샘플은 모델이 잘 맞히는 모양이기 쉽다. 실제 공격 코드로 다시 시험한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              패키지 방화벽을 만든 발표자는 정상과 악성 샘플 10개씩으로 100%가 나왔지만 신뢰할 지표로 느껴지지 않아, 실제 공격 그룹이 쓴 악성 코드로 다시 시험했다고 했다(발표). 같은 발표에서는 없는 정보를 확신하는 판정이 대응 작업을 오히려 늘린 경우도 있었다고 했다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="회사 안 AI의 학습 설정 하나를 끄는 데도 왜 배포 경로가 여럿 필요할까?"
          preview="브라우저 확장은 터미널에서만 일하는 사용자에게 닿지 않는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한 팀은 AI 서비스의 학습 사용 설정을 끄는 브라우저 확장을 단말 관리 도구로 배포했지만, 명령줄 도구만 쓰는 사용자는 브라우저를 열지 않았다. 그래서 그 도구의 세션 시작 훅을 배포해 일주일에 한 번 브라우저가 열리게 했다(발표).
            </p>
            <p className="leading-7">
              배경은 약관이다. Anthropic은 2025년 8월 개인 요금제(Free, Pro, Max)에서 학습 사용 여부를 사용자가 고르게 바꿨고, 허용하면 보관 기간이 5년으로 늘어난다. 상용 약관에는 적용되지 않으니, 직원이 개인 요금제로 업무 코드를 다루는 것이 문제의 핵심이다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있다. 3절의 1,000건과 10, 40, 950건, 건당 5분, 6절의 10% 표본은 계산을 위한 가정이다. 약 97%, 1천 건당 한 건, 98.7%, 29건에서 8건은 발표자가 말한 숫자이고 측정 방법과 표본은 대부분 공개되지 않았다.
          </p>
          <p className="leading-7">
            88%와 F1 0.958은 시나리오 하나의 프리프린트에서, 46%와 17%는 피싱 메일 판정 실험에서 나왔다. 방향을 보여 주는 숫자일 뿐 우리 관제의 미탐률이나 재검 효과는 아니다.
          </p>
          <p className="leading-7">
            확인되지 않은 주장도 있다. 한 발표자는 최근 국내 금융권 연쇄 침해에 공격 도구와 AI가 함께 쓰였다고 말했지만, 이를 확인할 공식 사고 보고서는 찾지 못했다. AI 에이전트가 샌드박스를 탈출했다는 사례들도 발표자의 주장으로만 둔다.
          </p>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아간다. AI가 판정하든 들이든 부르든, 확인하지 못한 것을 확인한 것처럼 넘기는 자리가 어디인지 찾는다. 그 자리에 보류, 기다림, 권한 재확인을 두고, 마지막 대조는 늘 같은 답을 내는 코드와 사람에게 맡긴다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 달라질까?</h2>
        <ShortExplainer spec={SECOPS_REVIEW_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            3절의 체계에서 담당자가 하루 100분밖에 쓸 수 없게 됐다. 보류 40건을 그대로 두면 무슨 일이 생기고, 보류를 자동 확인으로 돌리면 1절의 공격 알림은 어디로 갈까? (답: 3절, 4절)
          </p>
          <p className="leading-7">
            판정 모델이 같은 맥락에서 자기 답을 한 번 더 검토하게 바꾸고 대조 코드를 뺐다. 6절의 공격 알림이 보류로 갈 가능성은 어떻게 달라질까? (답: 4절, 6절)
          </p>
          <p className="leading-7">
            패키지 방화벽의 쿨다운을 3일에서 14일로 늘렸다. 막을 수 있는 공격 창과 새로 생기는 운영 부담은 각각 무엇일까? (답: 8절)
          </p>
        </div>
      </section>
    </>
  );
}
