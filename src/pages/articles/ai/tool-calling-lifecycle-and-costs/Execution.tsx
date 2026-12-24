import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CodeViewButton } from "@/components/code";
import { PARALLEL_SHORT, PLACES_SHORT } from "./viz/contract.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(selection-and-routing) → 2(argument-generation-and-invocation) → 3(tool-use-loop). 제품 동작 문장은 2026-12-24에 공식 문서로 확인한 것. */
export default function Execution({ onOpenCode }: { onOpenCode: (key: "editTool" | "result") => void }) {
  return (
    <>
      <section id="selection-and-routing" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 도구는 세 자리 중 한 곳에서 실행됩니다</h2>
        <ShortExplainer spec={PLACES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모델이 내는 것은 어느 도구를 어떤 값으로 부르겠다는 제안일 뿐이고, 실행은 그 도구가 어디에 속하는지에 따라 세 자리 가운데 한 곳에서 일어납니다. 첫째는 내가 이름과 스키마를 정한 도구로, 호출이 오면 내 앱의 코드가 실행합니다. 이 글의 네 도구가 여기에 속합니다.
          </p>
          <p className="leading-7">
            둘째는 스키마를 제공사가 정한 도구입니다. Claude 공식 문서는 bash와 텍스트 편집기를 이 부류로 두고, 제공사가 스키마를 공개하고 모델을 그 형식에 맞춰 훈련했지만 실행은 여전히 내 앱이 한다고 설명합니다(2026-12-24 확인). 직접 정의하는 수고를 덜 뿐이고 실행 책임은 그대로 내 쪽에 남습니다.
          </p>
          <p className="leading-7">
            셋째는 서버 도구입니다. 웹 검색, 웹 가져오기, 코드 실행, 도구 검색처럼 제공사 인프라에서 실행되고 결과가 같은 응답에 실려 오므로 내 앱은 실행 코드를 쓰지 않습니다. OpenAI의 함수 호출 문서도 같은 구분을 둡니다. JSON 스키마로 정의한 함수는 내 코드가 실행하고, 플랫폼이 제공하는 내장 도구는 플랫폼이 실행합니다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            이 구분이 중요한 까닭은 검사 자리가 갈리기 때문입니다. 내 앱이 실행하는 도구는 호출을 실행하기 직전에 경로와 권한을 내가 검사해야 하고, 서버 도구는 그 검사를 제공사 환경의 규칙에 맡깁니다. 한 응답에 내 도구 호출과 아직 결과가 없는 서버 도구 호출이 같이 오면, 내 도구의 결과만 담아 답하고 서버 쪽은 다음 응답에서 이어진다는 규칙도 있습니다.
          </p>
          <p className="leading-7">
            도구 선택은 모델이 설명을 읽고 고르지만, 개발자가 선택의 폭을 좁힐 수도 있습니다. tool_choice로 알아서 고르게(auto), 반드시 하나는 부르게(any), 특정 도구를 부르게(tool), 부르지 못하게(none) 정할 수 있고, 도구를 강제하는 값은 모델에 따라 지원하지 않는 경우가 문서에 적혀 있습니다. 기본은 auto이고 이 글의 사례도 auto입니다.
          </p>
          <p className="leading-7">
            내 앱이 호출을 받으면 이름으로 실행할 함수를 찾는 일(라우팅)이 남습니다. 이름이 정의에 없으면 실행하지 말고 오류 결과로 돌려주면 됩니다. 이름과 입력의 모양이 맞는지는 다음 절의 strict가 서버에서 먼저 막아 주지만, 값이 옳은지는 여전히 내 몫입니다.
          </p>
          <p className="leading-7">
            권한 승인과 샌드박스는 별도 주제라 <Link to="/cs/ai/agent-approval-and-sandbox#overview">승인과 샌드박스 글</Link>로 넘기고, 도구 시스템을 실제 구현으로 본 사례는 <Link to="/cs/ai/claw-tool-system#overview">claw 도구 시스템</Link>과 <Link to="/cs/ai/claw-file-ops#overview">파일 연산</Link> 글에 있습니다.
          </p>
        </div>
      </section>

      <section id="argument-generation-and-invocation" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. strict는 입력의 모양을 고정하지만 값이 옳다는 뜻은 아닙니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            strict를 켜지 않으면 모델이 정수 자리에 문자열 "2"를 넣거나 필수 칸을 빠뜨릴 수 있고, 내 함수는 그 호출을 받아 실행 중에 깨집니다. Claude 공식 문서는 정의에 strict를 true로 두면 호출의 입력이 스키마를 따르고 이름도 항상 유효하다고 설명합니다. 이 보장은 응답의 종료 사유가 도구 호출일 때 성립합니다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            그래서 3절의 첫 번째 틀린 호출, 새 글 칸이 없는 edit_file 호출은 strict와 필수 칸 지정만으로 사라집니다. 서버가 스키마를 강제하므로 필수 칸이 빠진 호출 자체가 나오지 않기 때문입니다. 반대로 두 번째와 세 번째 틀린 호출은 strict를 켜도 그대로 남습니다.
          </p>
          <p className="leading-7">
            이유는 strict가 검사하는 대상이 형식이기 때문입니다. path 칸이 문자열이어야 한다는 규칙은 지키지만, 그 문자열이 저장소에 있는 파일인지, 사용자가 고치라고 한 파일인지는 스키마가 모릅니다. cart.py는 문자열이므로 완벽하게 유효한 값이고, 틀린 것은 그 값이 가리키는 대상입니다. 값을 막으려면 내 앱이 실행 직전에 경로가 저장소 안에 있는지, 허용된 범위인지, 실제로 있는 파일인지를 확인해야 합니다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            strict에는 쓰는 쪽의 조건도 있습니다. OpenAI 문서는 모든 객체에 추가 속성을 금지하고 모든 필드를 필수로 적게 하며, 선택 칸은 필수 목록에 두되 형식에 null을 허용하게 쓰라고 요구합니다. 조건을 지키지 않은 스키마는 요청이 거절됩니다. </p>
          <p className="leading-7">
            문서는 strict를 항상 켜라고 권하지만 미세 조정 모델은 한 턴에 함수를 여럿 부르면 그 호출들에서 strict가 꺼진다고 적고 있어, 병렬 호출과 함께 쓸 때는 확인이 필요합니다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            Claude 쪽에서는 호출이 스키마와 맞지 않거나 요청에 없는 도구 이름을 가리키면, 응답에 도구 호출이 기대보다 적게 담기거나 드물게 schema_enforcement_failed로 끝날 수 있다고 문서가 설명합니다. 그런 응답은 버리고 그 안의 호출은 실행하지 말라는 것이 문서의 안내입니다. 모양을 서버가 맞춰 주더라도 맞춘 결과를 받았는지는 내가 확인해야 합니다.
          </p>
          <p className="leading-7">
            필수 칸이 비어 있는 질문에는 또 다른 함정이 있습니다. 문서는 사용자 요청에 필수 값이 없을 때 모델에 따라 값을 되묻기도 하지만 그럴듯한 값을 추측해 채울 수도 있다고 하며, 이 동작이 보장되지는 않는다고 적습니다. 값을 스스로 지어내지 못하게 하려면 설명에 값을 모르면 사용자에게 묻도록 쓰는 방법이 있습니다.
          </p>
          <p className="leading-7">
            strict는 도구 입력의 모양을 다루고, 모델의 최종 답을 정해진 JSON 모양으로 받는 문제는 구조화 출력이 다룹니다. 둘의 차이와 쓰임은 <Link to="/cs/ai/prompt-structured-output#overview">구조화 출력 글</Link>에 있고, Claude 문서도 도구 입력은 strict, 고정된 JSON 응답은 구조화 출력으로 가르라고 안내합니다. 이 절의 결론은 모양은 서버가, 값은 내 앱이 맡는다는 분업입니다.
          </p>
        </div>
      </section>

      <section id="tool-use-loop" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 읽기 둘이 한 응답에 오면 결과도 한 메시지로 돌려줍니다</h2>
        <ShortExplainer spec={PARALLEL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            구현 파일과 테스트 파일은 서로의 내용을 몰라도 읽을 수 있으므로, 모델은 읽기 호출 둘을 한 응답에 함께 냅니다. Claude 공식 문서에 따르면 응답에는 도구 호출 블록이 여럿 들어 있을 수 있고, 실행 순서는 API가 정하지 않으므로 동시에 돌리든 차례로 돌리든 내 선택입니다(2026-12-24 확인). 읽기 80ms가 둘이면 차례로 160ms, 함께 돌리면 80ms입니다(가정, 모델 처리와 전송 시간은 뺀 값).
          </p>
          <p className="leading-7">
            같이 돌려도 되는 것은 서로 영향을 주지 않는 호출뿐입니다. 읽기끼리는 안전하지만 edit_file 둘이 같은 파일을 건드린다면 순서가 결과를 바꾸므로 차례로 돌려야 합니다. 문서도 독립된 읽기 전용 작업은 병렬이 안전하고, 부수효과나 공유 상태나 순서 조건이 있는 도구는 차례로 돌리는 편이 낫다고 나눕니다.
          </p>
          <p className="leading-7">
            결과를 돌려주는 규칙은 엄격합니다. 호출 블록마다 결과 블록을 하나씩, 모두 다음 사용자 메시지 하나에 담고, 어떤 글보다 결과 블록이 앞에 와야 합니다. 어느 호출이 실패했더라도 그 호출의 결과 블록은 빠지면 안 됩니다. 결과가 빠지거나 순서가 어긋나면 API는 호출 ID에 결과가 이어지지 않았다는 오류로 요청을 거절합니다.
          </p>
        </div>
        <CodeViewButton label="결과를 호출 ID로 묶는 9줄 보기" onClick={() => onOpenCode("result")} />
        <div className={PROSE}>
          <p className="leading-7">
            결과는 도착한 순서가 아니라 호출 ID로 짝을 짓습니다. 읽기 ②가 먼저 끝났어도 결과 블록에는 ②의 호출 ID를 붙이면 되고, 메시지 안의 배치는 호출 순서와 달라도 됩니다. OpenAI도 같은 구조로, 함수 호출마다 call_id가 있고 그 ID를 결과 출력에 그대로 돌려줘야 모델이 둘을 잇는다고 안내합니다.
          </p>
          <p className="leading-7">
            병렬이 오히려 불편할 때도 있습니다. 호출 하나의 결과를 보고 다음 호출을 정해야 하는 흐름이라면 병렬이 쓸모없고, 도구 사이에 순서 의존이 있으면 한 번에 하나만 부르게 해야 합니다. </p>
          <p className="leading-7">
            Claude에서는 도구 선택 설정 안의 disable_parallel_tool_use를 켜면 응답당 호출이 하나로 줄고, OpenAI에서는 parallel_tool_calls를 끄면 영 또는 하나로 줄어듭니다. 반대로 모델이 병렬을 덜 쓰는 것 같다면 시스템 프롬프트에서 독립된 호출은 한꺼번에 내라고 안내하는 방법을 Claude 문서가 소개합니다.
          </p>
          <p className="leading-7">
            결국 이 사례의 읽기 둘은 병렬로 묶고, 읽은 결과를 보아야 정해지는 edit_file은 다음 응답으로 미룹니다. 병렬은 한 번의 왕복 안에서 시간을 줄이는 방법이고, 왕복 자체를 줄이는 것은 아닙니다. 이제 한 호출이 실패했을 때 그 결과를 어떻게 돌려줄지가 남습니다.
          </p>
        </div>
      </section>
    </>
  );
}
