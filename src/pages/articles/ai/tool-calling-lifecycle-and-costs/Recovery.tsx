import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { ERROR_SHORT } from "./viz/contract.shorts";
import { COST_SHORT, DESCRIPTION_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(error-handling-and-retry) → 5(description-prompt) → 6(context-cost). 숫자는 머리 주석의 공유 숫자(가정)와 Claude 공식 문서의 토큰 표(2026-12-24 확인). */
export default function Recovery() {
  return (
    <>
      <section id="error-handling-and-retry" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 실패는 예외가 아니라 다음 행동이 적힌 결과다</h2>
        <ShortExplainer spec={ERROR_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구가 실패했을 때 앱이 예외를 던지고 멈추면 모델은 무슨 일이 있었는지 알 길이 없다. Claude 공식 문서가 권하는 방식은 실패해도 결과 블록을 만들어 돌려주되 오류 표시(is_error)를 켜는 것이다. 호출이 유효하지 않을 때도 마찬가지이며, 그러면 모델이 인자를 고쳐 다시 부를 수 있다(2026-12-24 확인). 3절의 세 번째 틀린 호출은 이렇게 한 번의 왕복으로 복구된다.
          </p>
          <p className="leading-7">
            오류 글에는 무엇이 틀렸는지뿐 아니라 다음에 무엇을 하면 되는지도 적어야 한다. 문서는 단순히 실패했다고만 쓰지 말고 무엇이 잘못됐고 무엇을 시도해야 하는지를 쓰라고 하며, 한도 초과라면 몇 초 뒤에 다시 하라는 식의 문장을 예로 든다. Anthropic의 도구 설계 글도 알아보기 어려운 오류 코드나 스택 추적 대신, 무엇이 잘못됐고 올바른 입력이 어떤 모양인지 보여 주라고 권한다.
          </p>
          <p className="leading-7">
            실패는 성격이 셋으로 나뉘고 알릴 말도 각각 다르다. 호출이 잘못됐으면 어느 칸이 왜 틀렸는지와 올바른 값의 예를, 실행이 실패했으면 무엇이 없거나 막혔는지와 대안을, 권한이나 시간 제한에 걸렸으면 기다려도 풀리지 않는다는 사실을 적는다. 권한 거부를 일시적 실패처럼 써서 모델이 같은 호출을 되풀이하게 만드는 것이 가장 흔한 실수다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            다시 호출해도 안전한지는 도구 종류에 달렸다. 읽기는 몇 번을 해도 같고 테스트 실행도 대개 그렇다. 반면 edit_file처럼 상태를 바꾸는 도구는 실행은 끝났는데 응답이 끊긴 경우에 다시 부르면 두 번 적용될 수 있으니, 먼저 파일의 현재 모습을 읽어 이미 반영됐는지 확인해야 한다. 오류 결과를 받은 모델이 도구를 또 부를 수 있어서 한 작업의 재시도 횟수에는 상한을 두라고 문서도 안내한다.
          </p>
          <p className="leading-7">
            일시적 실패에는 기다리는 간격을 둘 수 있다. 재시도 4회에서 0.5초로 시작해 매번 두 배로 늘리고 2초에서 멈추면 대기는 0.5초, 1초, 2초, 2초이고 합은 5.5초다(가정). 간격에 상한이 없으면 대기가 끝없이 늘어나고, 횟수 상한이 없으면 실패한 도구를 계속 두드리게 된다. 두 상한이 모두 있어야 사용자가 기다리는 시간도 정해진다.
          </p>
          <p className="leading-7">
            서버 도구는 방식이 다르다. 문서에 따르면 서버 도구의 오류는 내가 오류 표시를 보내는 것이 아니라 API가 결과 블록 안에 담아 돌려주고, 대개 모델이 다른 방법을 찾거나 사용자에게 설명한다. 이로써 호출의 모양, 값, 실행 실패가 어디서 처리되는지는 모두 나왔고, 남은 틀린 호출은 도구 선택이다.
          </p>
        </div>
      </section>

      <section id="description-prompt" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 도구 설명도 프롬프트다: 묶는 단위와 응답 길이가 성능을 좌우한다</h2>
        <ShortExplainer spec={DESCRIPTION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구 선택은 설명을 읽은 모델의 판단이니 설명이 곧 프롬프트다. Anthropic의 도구 설계 글은 도구를 새로 온 동료에게 설명하듯 쓰라고 권한다. 쓰는 말의 뜻, 입력 형식, 다른 도구와의 관계를 풀어 쓰고, 매개변수 이름은 user가 아니라 user_id처럼 모호하지 않게 지으라는 것이다. 같은 글은 설명을 조금 고친 것만으로 평가 성능이 크게 달라질 수 있다고 하지만 구체적 수치는 밝히지 않았다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            그 글이 드는 첫 원칙은 도구를 작업 단위로 묶으라는 것이다. 목록을 가져오는 도구와 일정을 만드는 도구를 따로 두기보다, 빈 시간을 찾아 일정까지 잡는 도구 하나가 모델의 왕복과 실수를 줄인다. 도구마다 목적이 겹치지 않게 하라는 말도 같은 맥락이다.</p>
          <p className="leading-7">
            OpenAI 가이드는 느슨한 기준을 셋 제시한다. 항상 이어서 부르는 함수는 합치고, 코드가 이미 아는 인자는 모델에게 채우게 하지 말고, 한 턴에 열어 두는 함수는 20개 미만으로 두라는 것이다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            이 사례에 대입해 보자. search_code가 파일 이름만 돌려주면 읽기 호출이 한 번 더 필요하니, 일치한 줄과 앞뒤 몇 줄을 함께 돌려주는 편이 한 번의 왕복을 아낀다. 파일 쓰기 도구(write_file)를 따로 더하지 않고 edit_file 하나만 두되 설명에 새 파일은 만들지 않는다고 못 박으면, 모델이 헷갈릴 선택지도 늘지 않는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            설명의 반대편에는 응답이 있다. 도구가 돌려주는 글은 다음 요청에 들어가 입력 토큰이 되므로 길수록 비용과 지연이 는다. 같은 글은 응답 형식을 간결과 상세 중에서 고르게 한 예에서 상세가 206 token, 간결이 72 token으로 약 3분의 1이었다고 제시한다(제공사가 제시한 값). 검색이나 읽기에는 범위와 쪽 나누기와 길이 상한을 두고, 잘랐다면 범위를 좁히는 방법을 알려 주라고도 한다.
          </p>
          <p className="leading-7">
            의미 없는 내부 식별자보다 사람이 읽는 이름을 돌려줘야 모델이 덜 헷갈린다는 점도 같은 글이 짚는다. 정리하면 설명에는 언제 쓰고 쓰지 않는지를, 응답은 짧고 의미 있게, 오류에는 다음 행동을 적는 것이 도구를 프롬프트처럼 다루는 일의 전부다. 다만 설명을 길게 쓸수록 정의가 매 요청에 실려 입력이 커지므로, 다음 절에서 그 값을 센다.
          </p>
          <p className="leading-7">
            최종 답을 정해진 모양으로 받고 싶을 때는 이 절의 도구 설계가 아니라 <Link to="/cs/ai/prompt-structured-output#overview">구조화 출력</Link>의 영역이다. 둘 다 모양을 정한다는 점은 같고, 하나는 도구 입력의 모양이고 다른 하나는 모델 답의 모양이라는 차이만 기억하면 된다.
          </p>
        </div>
      </section>

      <section id="context-cost" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 도구 정의는 요청마다 입력 토큰을 차지한다</h2>
        <ShortExplainer spec={COST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구 정의는 한 번 등록하면 끝나는 것이 아니라 요청마다 다시 실린다. Claude 공식 문서는 도구 사용 요청의 입력에 도구 이름·설명·스키마, 요청과 응답에 오가는 도구 호출 블록, 요청에 담기는 결과 블록이 모두 포함된다고 설명한다. 여기에 더해 도구를 쓰면 API가 도구 사용을 안내하는 시스템 프롬프트를 자동으로 붙이는데, 그 토큰 수는 모델마다 다르다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            문서의 표를 보면 이 안내는 모델에 따라 약 285에서 675 token까지 차이 나고, 도구 선택이 any나 tool일 때는 더 커진다. 이 글은 표에 적힌 한 모델(문서 표기 Claude Sonnet 5)의 값인 354 token을 예로 쓰며, 같은 모델에서 도구 선택을 강제하면 474 token으로 늘어난다. 다른 모델은 값이 다르니 쓰는 모델의 표를 봐야 한다.
          </p>
          <p className="leading-7">
            사례로 세어 보자. 도구 정의 하나가 150토큰이라고 가정하면 넷은 600토큰이다. 안내 354토큰을 더하면 도구 관련 입력은 요청마다 954토큰이다. 여섯 번 요청하면 도구 정의에 3,600토큰, 안내에 2,124토큰이 들어 합계는 5,724토큰이다. 질문, 대화 이력, 도구 결과, 출력, 서버 도구 사용료는 이 값에 들어 있지 않으니, 전체가 아닌 부분합이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">단계</th>
                <th className="py-2 pr-3">계산</th>
                <th className="py-2">token(가정)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">정의 넷</td><td className="py-2 pr-3">도구당 150, 넷</td><td className="py-2">600</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">안내 더하기</td><td className="py-2 pr-3">600에 354</td><td className="py-2">954</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">요청 6번</td><td className="py-2 pr-3">954를 여섯 번</td><td className="py-2">5,724</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">설명 40씩 늘림</td><td className="py-2 pr-3">요청당 1,114, 여섯 번</td><td className="py-2">6,684</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            8절에서 설명을 길게 쓰라고 했으니 그 값도 세어 보자. 설명을 도구마다 40 token씩 늘리면 요청당 160 token이, 6번이면 960 token이 늘어난다. 틀린 호출이 한 번 나오면 정의 전체를 다시 싣는 요청이 한 번 더 생긴다. 설명을 늘리지 않았다면 그 요청은 954 token이라 7번 요청이 6,678 token이 되고, 늘린 쪽의 6,684 token과 6 token밖에 차이 나지 않는다. 설명을 늘려 틀린 호출을 한 번 막으면 본전이고 두 번 막으면 이득이라는 계산이다(가정 사례의 산수이고 실측이 아니며, 정의 입력만 센 값이다).
          </p>
          <p className="leading-7">
            OpenAI 문서도 함수 정의가 시스템 메시지에 들어가 컨텍스트 한도에 포함되고 입력 토큰으로 과금된다고 말한다. 비용을 줄이려면 처음 싣는 함수를 제한하고 설명을 줄이거나 도구 검색을 쓰라고 안내한다(2026-12-24 확인). 정의 수를 줄이려는 방향과 8절의 설명을 늘리려는 방향이 부딪치는 자리에서는, 자주 안 쓰는 정의를 필요할 때만 불러오는 방법과 앞부분 캐시로 반복 입력 값을 줄이는 방법이 뒤 장에서 나온다.
          </p>
        </div>
        <ProgressiveDetail
          title="도구 선택을 바꾸면 캐시가 깨질까?"
          preview="Claude 문서에 따르면 도구 선택 설정을 요청 사이에 바꾸면 캐시된 메시지가 무효가 되지만, 도구 정의와 시스템 프롬프트는 캐시에 남는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              앞부분을 캐시해 비용을 줄이는 방식은 뒤 장에서 자세히 다룬다. 여기서는 한 가지만 기억하면 된다. 요청마다 도구 선택 설정을 바꾸면 캐시 이점이 줄 수 있으니, 설정은 가능하면 한 작업 안에서 고정하는 편이 좋다(2026-12-24 확인).
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
