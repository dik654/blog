import { CitationBlock } from "@/components/ui/citation";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TemplateFillViz from "../prompt-few-shot/viz/TemplateFillViz";
import ExampleSelectionViz from "../prompt-few-shot/viz/ExampleSelectionViz";
import OrderSensitivityViz from "../prompt-few-shot/viz/OrderSensitivityViz";
import { FS_ROLES_SHORT } from "../prompt-few-shot/viz/roles.shorts";
import { FS_ICL_SHORT } from "../prompt-few-shot/viz/icl.shorts";
import { FS_COST_SHORT } from "../prompt-few-shot/viz/cost.shorts";

export default function FewShot() {
  return (
    <>
      <section id="prompt-roles" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          고정 규칙은 system prompt, 이번 입력은 user prompt
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={FS_ROLES_SHORT} /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            System prompt는 role=system 메시지에 담겨 대화 내내 유지되는 standing
            instruction(상시 지시)이다. 화면에는 보이지 않지만 request마다 다시
            전송되므로, persona나 출력 형식처럼 세션 전체에 적용할 규칙을 한 번만 적어
            두면 이후 turn에서 되풀이할 필요가 없다.
          </p>
          <p>
            User prompt는 role=user 메시지이고, 그 turn에서 실제로 처리할 질문이나
            데이터를 담는다. system 쪽이 고정 규칙이라면 이쪽은 request마다 바뀌는
            가변 입력이다. few-shot demonstration은 보통 이 user turn 앞뒤에 예시
            대화쌍으로 끼워 넣는다.
          </p>
        </div>
      </section>

      <section id="prompt-template" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">빈칸을 채워 완성하는 prompt template</h2>
        <div className="not-prose my-8"><TemplateFillViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            Prompt template은 <code>{"{{query}}"}</code>·<code>{"{{examples}}"}</code>처럼
            이름 붙은 자리표시자를 가진 고정 문자열이다. 요청마다 그 자리에 실제
            사용자 입력과 고른 demonstration을 채워 넣는 변수 치환을 거쳐야 최종
            prompt 문자열이 완성된다.
          </p>
          <p>
            치환이 따로 있으니 instruction 뼈대는 그대로 두고 example 개수나 순서만
            바꿔 A/B 비교를 할 수 있다. 가령 <code>{"{{examples}}"}</code> 자리에 예시
            3개를 더 이어 붙이면, template 코드를 고치지 않고도 few-shot 조건이
            1개에서 4개로 늘어난다.
          </p>
        </div>
      </section>

      <section id="few-shot" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Few-shot에서 개수보다 중요한 것: 경계 coverage와 순서
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={FS_ICL_SHORT} /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            <strong>In-context learning(ICL)</strong>은 model weight를 update하지 않고,
            지금 request에 담긴 instruction과 demonstration을 조건으로 completion
            behavior가 달라지게 쓰는 방식이다.
          </p>
          <p>
            Instruction만 주면 zero-shot이고 입력·출력 example을 함께 주면
            few-shot이다. Context가 끝나면 demonstration도 사라지기 때문에 영구적으로
            학습한 것과 같다고 보면 안 된다.
          </p>
          <p>
            Few-shot은 label의 뜻이나 output format을 설명만으로 전하기 어려울 때
            쓸모가 있다. 다만 example을 많이 넣는다고 성능이 한 방향으로 좋아지지는
            않는다.
          </p>
          <p>
            운영 distribution을 대표하는 사례, 서로 헷갈리는 decision boundary(갈림
            경계), minority class와 abstention(답하지 않기)까지 담고, 실제 request와
            같은 serialization(직렬화 형식)을 써야 한다.
          </p>
        </div>

        <TermBreakdown
          title="예시를 넣기 전에 따로 볼 세 가지"
          description="예시의 모양, 고르는 데 따른 민감도, 반복 비용을 알고 나서 request 하나로 조합한다."
          items={[
            {
              term: "Demonstration",
              description: "지금 context 안에 넣는 입력→출력 견본이다. model weight는 바꾸지 않는다.",
              example: "'broken'→negative, 'thanks'→positive처럼 실제 serialization 그대로의 예시다.",
              boundary: "Context가 끝나면 사라진다. 영구 학습도, 새 지식 저장도 아니다.",
            },
            {
              term: "Selection · order sensitivity",
              description: "어떤 예시를 골라 어느 순서로 놓느냐에 따라 prediction이 달라지는 현상이다.",
              example: "같은 세 예시의 permutation 6개에서 class별 accuracy와 prediction variance를 비교한다.",
              boundary: "한 ordering의 최고 점수만 보고 task rule을 배웠다고 결론 내리지 않는다.",
            },
            {
              term: "Context budget",
              description: "request마다 demonstration token을 다시 prefill(입력 처리)하는 반복 비용이다.",
              example: "예시 1,200 token을 10만 요청에 넣는다면 품질과 함께 TTFT·비용·cache reuse를 비교한다.",
              boundary: "요청량이 많고 오래 유지할 behavior라면 fine-tuning이나 별도 classifier가 나을 수 있다.",
            },
          ]}
        />

        <ContentBoundary article="prompt-few-shot" />

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <div id="paper-gpt3-few-shot" className="not-prose scroll-mt-24">
            <CitationBlock source="Language Models are Few-Shot Learners" citeKey={4} href="https://arxiv.org/abs/2005.14165">
              GPT-3 논문은 gradient update 없이 text instruction과 demonstration만으로
              여러 task를 푸는 zero·one·few-shot evaluation을 대규모로 보였다. 해당
              model family와 dataset에서 얻은 결과이며, ICL이 영구 학습이라거나 모든
              task에서 fine-tuning보다 낫다는 뜻은 아니다.
            </CitationBlock>
          </div>
        </div>
      </section>

      <section id="example-selection" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          예시는 무작위로 뽑을까, 닮은 것을 고를까
        </h2>
        <div className="not-prose my-8"><ExampleSelectionViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            Demonstration을 고르는 길은 크게 둘이다. 무작위 선택은 고정해 둔 example
            집합에서 매번 같은 것을 다시 쓰니 가장 싸고 재현하기 쉽지만, 지금 입력과
            상관없는 예시가 섞여 있어도 그대로 나간다.
          </p>
          <p>
            유사도 기반 선택은 지금 query를 embedding(뜻을 담은 숫자 벡터)으로 바꾼
            뒤, 후보 pool에서 가장 가까운 k개를 검색해 그때그때 다른 demonstration을
            넣는다.
          </p>
          <p>
            이를테면 pool 500개에서 top-5를 request마다 조회하면 관련성은 오르는 대신
            embedding 계산과 검색 시간이 request 지연에 더해진다.
          </p>
          <p>
            이때 후보 pool이 평가에 쓸 held-out set(따로 떼어 둔 평가 묶음)과 겹치면
            train/eval leakage(평가 문항이 새어 드는 것)가 생긴다. 그러니 고를 때 쓰는
            pool과 평가에 쓰는 pool은 미리 갈라 두어야 한다.
          </p>
        </div>
      </section>

      <section id="example-order" data-teach-level="failure" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">순서와 label 비율을 흔들어 보기</h2>
        <div className="not-prose my-8"><OrderSensitivityViz /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            Few-shot prediction은 마지막 example, label frequency, prompt format에
            민감할 수 있다. 그래서 zero-shot baseline부터 저장해 두고, example subset과
            순서를 여러 번 바꿔 가며 class별 accuracy와 prediction variance를 잰다.
          </p>
          <p>
            만약 한 ordering에서만 좋아진다면 task rule을 배운 것이 아니라
            recency(마지막 예시 쪽으로 끌림)나 label prior(예시 label 비율 쪽으로
            끌림)에 기대고 있을 수 있다.
          </p>
          <div id="paper-calibrate-before-use" className="not-prose scroll-mt-24">
            <CitationBlock source="Calibrate Before Use" citeKey={5} href="https://arxiv.org/abs/2102.09690">
              이 논문은 few-shot text classification이 prompt format·example·ordering에
              민감하다는 문제를 다루면서, content-free input(내용 없는 입력)으로 output
              bias를 바로잡는 contextual calibration을 제안했다. 그 GPT-3 시점의
              classification 설정에 대한 것이며, 모든 generative task의 example
              selection 문제를 푼 것은 아니다.
            </CitationBlock>
          </div>
        </div>
      </section>

      <section id="example-cost" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          요청마다 되풀이되는 비용, 그리고 다른 방법
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={FS_COST_SHORT} /></div>
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p>
            Few-shot은 바로 고치기 쉬운 대신 request마다 example token과 prefill cost가
            되풀이된다. 같은 behavior를 많은 요청량으로 오래 유지해야 하고 example이
            자꾸 늘어난다면 fine-tuning이나 별도 classifier와 비교해 본다.
          </p>
          <p>
            이때 prompt에서 다듬은 examples와 failure case는 학습 데이터와 evaluation
            set의 출발점이 될 수 있다. 다만 train/eval leakage가 없도록 둘을 갈라
            두어야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
