import TermBreakdown from "@/components/articles/term-breakdown";
import FailureLayerViz from "./viz/FailureLayerViz";
import PairedTraceViz from "./viz/PairedTraceViz";
import PhrasingRobustnessViz from "./viz/PhrasingRobustnessViz";
import { PromptRegressionViz } from "./viz/PromptContractViz";

export default function AntiPatterns() {
  return (
    <>
      <section id="anti-patterns" data-teach-level="failure" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          안티패턴은 문장 취향이 아니라 다시 만들어 볼 수 있는 실패 유형
        </h2>
        <div className="not-prose my-8"><FailureLayerViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            긴 prompt가 늘 나쁜 것은 아니다. 문제는 objective가 모호하거나 우선순위가
            충돌할 때, 같은 규칙이 표현만 바꿔 되풀이될 때, evidence와 instruction이
            섞이고 완료·거부 조건이 빠졌을 때 생긴다.
          </p>
          <p>
            “전문가처럼 행동하라” 같은 role 문장도 관점을 좁힐 수는 있지만, model에
            없는 지식이나 permission을 만들어 주지는 못한다.
          </p>
          <p>
            부정형 지시를 모두 없애라는 규칙도 지나치다. 보안·정책 경계에는 분명한
            금지가 필요한데, 다만 금지 뒤에 허용되는 대안과 typed refusal(정해진
            형식의 거절)을 함께 적어야 다음 행동이 분명해진다.
          </p>
          <p>
            이를테면 PII를 출력하지 말라는 규칙에는, aggregate만 반환하고 원문이
            필요하면 승인을 요청하라는 안내를 붙인다.
          </p>
        </div>

        <TermBreakdown
          title="실패를 말투가 아니라 고칠 계층으로 나누기"
          description="분류가 끝나야 prompt를 고칠지, evidence·decoder·runtime을 고칠지 정할 수 있다."
          items={[
            {
              term: "Instruction failure",
              description: "목표·우선순위·완료 조건이 모호하거나 서로 부딪치는 상태다.",
              example: "'짧고 빠짐없이 자세히'처럼 한꺼번에 만족할 기준이 없는 요청이 그렇다.",
              boundary: "필요한 사실 자체가 없으면 instruction을 길게 써도 풀리지 않는다.",
            },
            {
              term: "Evidence failure",
              description: "판정에 필요한 source가 request에 없거나 어디까지 믿을지 표시되지 않은 상태다.",
              example: "최신 주문 상태가 필요한데 주문 API 결과도 없이 답을 요구한다.",
              boundary: "이때 필요한 것은 RAG·tool·database lookup이다. role prompt는 지식을 만들지 못한다.",
            },
            {
              term: "Enforcement failure",
              description: "형식·권한·외부 effect를 자연어 instruction만으로 막으려는 상태다.",
              example: "'고객 정보를 보내지 마'라고 써 놓고 send tool에는 실제 authorization을 두지 않는다.",
              boundary: "형식은 schema가, 권한과 egress는 runtime policy가 강제해야 한다.",
            },
          ]}
        />

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <h3>원인이 있는 계층을 고친다</h3>
          <p>
            Vague instruction이라면 objective와 completion criteria를 고친다. 근거가
            모자라면 RAG나 tool을 붙이고, syntax 실패에는 schema와 constrained
            decoding을 적용한다. 권한 오류나 data exfiltration(자료 유출) 위험은
            prompt 문장을 늘리지 말고 runtime policy에서 막아야 한다.
          </p>
          <p>
            원인이 다른데 prompt만 자꾸 늘리면, 불필요한 문장이 문맥을 채우는 context
            pollution과 규칙끼리의 충돌이 늘어난다.
          </p>
        </div>
      </section>

      <section id="prompt-sensitivity" data-teach-level="failure" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">뜻은 같은데 표현을 바꾸면?</h2>
        <div className="not-prose my-8"><PhrasingRobustnessViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            뜻이 같은 지시를 다른 문장으로 바꿔 썼을 뿐인데 완료율이나 형식 준수율이
            달라지는데, 이것을 prompt sensitivity라 부른다. 가령 “표를 만들어라”와
            “표 형식으로 정리해라”가 같은 model에서 성공률 92%와 71%로 갈릴 수 있다.
            이 두 값은 설명용 예이고 측정값이 아니다.
          </p>
          <p>
            이 흔들림을 줄이는 것이 prompt robustness라는 설계 목표다. 표현만 바꾼
            문장 서너 개로 evaluation set을 만들어 평균과 최저 성공률을 함께 보고하는
            길이 있고, 여러 표현의 출력을 실제로 ensemble해 다수결로 답을 고르는 길도
            있다.
          </p>
          <p>
            한 표현에서만 잘 나온 결과를 그 prompt의 성능이라고 보고하면 robustness를
            검증한 셈이 아니다. 그러니 다음 절의 paired regression에는 표현을 바꾼
            variant도 함께 넣어야 한다.
          </p>
        </div>
      </section>

      <section id="prompt-versioning" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Prompt와 model 구성을 한데 버전 관리하기</h2>
        <div className="not-prose my-8"><PairedTraceViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            Failure trace는 versioned eval case로 저장해 두고, prompt 한 요소만 바꿔
            paired comparison(같은 case로 짝지은 비교)을 한다. Trace에는 prompt hash와
            함께 model snapshot, system message, chat template, tool schema,
            temperature·top-p·max token까지 적는다.
          </p>
        </div>
        <div className="not-prose my-8"><PromptRegressionViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            새 model로 옮길 때는 같은 regression suite와 production canary를 통과한
            뒤에 traffic을 늘린다. 미리 정해 둔 허용 기준선이 guardrail인데,
            quality·constraint violation·p95 latency·token cost 중 하나라도 이를
            넘으면 이전 구성으로 되돌리는 rollback을 한다.
          </p>
          <p>
            여기까지 하면 prompt engineering은 input contract와 evaluator를 함께
            돌보는 engineering loop가 된다. 모델과 말씨를 맞추는 개인 기술에 머물지
            않는 것이다.
          </p>
          <p>
            좋은 demo 한 번은 아이디어를 보여 줄 뿐이고, 다 됐는지는 실패 case가 섞인
            반복 가능한 evaluation이 판정해야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
