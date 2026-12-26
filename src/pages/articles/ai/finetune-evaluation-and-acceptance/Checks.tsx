import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CodeBlock from "./viz/CodeBlock";
import { EVAL_LEAK_SHORT } from "./viz/leak.shorts";
import { EVAL_FORGET_SHORT, EVAL_JUDGE_SHORT, EVAL_REGRESSION_SHORT, EVAL_SERVING_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const LM_EVAL = `# 같은 일반 능력 과제를 기반 모델과 어댑터를 얹은 모델에 한 번씩 돌린다
lm_eval --model hf \\
    --model_args pretrained=<기반 모델 ID> \\
    --tasks <일반 능력 과제 이름> --batch_size 8 \\
    --output_path results/base --log_samples

lm_eval --model hf \\
    --model_args pretrained=<기반 모델 ID>,peft=<어댑터 폴더> \\
    --tasks <일반 능력 과제 이름> --batch_size 8 \\
    --output_path results/tuned --log_samples`;

/** 본문 대응: regression(6절) → forgetting(7절) → leakage(8절) → judge(9절) → serving(10절). */
export default function Checks() {
  return (
    <>
      <section id="regression" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 예전에 고친 실패가 다시 틀리지 않는지</h2>
        <ShortExplainer spec={EVAL_REGRESSION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            전체 점수가 올라도 특정 범주는 떨어질 수 있고, 평균을 높이면서 예전에 힘들여 고친 실패 사례를 다시 틀리는 모델은 배포할 수 없다. 이를 막는 것이 회귀 묶음이다. 개발하는 동안 &quot;이 질문은 이렇게 틀렸다&quot;고 기록해 둔 사례를 정답과 함께 모아 고정해 둔 것이라 평가셋과는 목적이 다르다.
          </p>
          <p className="leading-7">
            합격 기준에 &quot;40건 중 38건 이상&quot;이라고 적은 까닭은 40건짜리 묶음에서 한두 건은 문장 표현 차이로 흔들릴 수 있어서이고, 이 허용치도 학습 전에 정해 둔다. 범주별로 따로 점수를 내는 일은 <Link to="/cs/ai/evaluation-datasets-and-pipelines#slice-analysis">평가 자료와 파이프라인 글의 조각별 평가</Link>와 같은 원리라서, 예컨대 조문 인용 질문과 답 없음 질문을 나눠 보면 평균에 가려진 하락이 드러난다.
          </p>
        </div>
      </section>

      <section id="forgetting" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 내 과제가 아닌 일을 얼마나 잊었는지</h2>
        <ShortExplainer spec={EVAL_FORGET_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            LoRA는 전체 미세조정보다 덜 잊는다고 알려져 있지만 잊지 않는 것은 아니어서, 맞춘 모델이 원래 하던 일도 아직 하는지 확인해야 한다. 점검할 것은 일반 지식 문답 일부, 내 과제가 아닌 지시 100건(요약, 번역, 코드), 다른 언어, 거절해야 할 요청에 대한 거절이다.
          </p>
          <p className="leading-7">
            공개 평가 모음을 쓴다면 EleutherAI의 lm-evaluation-harness가 어댑터를 붙인 모델을 바로 잴 수 있다. 저장소 README(2026-12-25 확인)에는 model_args에 peft=를 주는 예가 있고 --tasks, --batch_size, --output_path, --limit, --log_samples 옵션이 적혀 있다. 같은 과제를 기반 모델과 어댑터 모델에 한 번씩 돌려 문항별 결과를 비교하는 식으로 쓴다.
          </p>
        </div>
        <CodeBlock caption="기반 모델과 어댑터 모델에 같은 과제를 돌리는 명령 (lm-evaluation-harness README의 옵션 형식, 과제 이름과 모델은 자리표시, 실행하지 않음)">{LM_EVAL}</CodeBlock>
        <div className={PROSE}>
          <p className="leading-7">
            하락의 크기는 5절의 짝 비교로 잰다. 100건짜리 일반 묶음에서 기반 모델이 맞히고 맞춘 모델이 틀린 문항이 14개, 반대가 6개라면 8문항 하락이고 엇갈린 20문항에서 14 대 6의 양측 확률이 0.115다. 5% 선은 넘지 못했지만 8점 하락을 그냥 넘길 수도 없으니, 이럴 때는 기준에 적은 &quot;하락 5점 이내&quot;가 먼저 걸리고 학습률이나 에폭을 줄여 다시 돌려 본다.
          </p>
        </div>
      </section>

      <section id="leakage" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 평가 문항이 학습으로 새는 길</h2>
        <ShortExplainer spec={EVAL_LEAK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            평가셋 점수가 좋아도 그 문항이 학습에 섞여 있었다면 아무 뜻이 없다. 새는 길은 대개 넷이다. 질문을 만든 뒤에 나눠 같은 조문의 질문이 양쪽에 갈리는 경우, 큰 모델로 학습 질문을 합성할 때 평가 문서까지 보여 준 경우, 평가셋을 보면서 프롬프트와 설정을 계속 고쳐 평가셋에 맞춰진 경우, 공개된 평가 자료가 기반 모델의 사전학습에 이미 들어 있는 경우다.
          </p>
          <p className="leading-7">
            앞의 둘은 순서로 막는다. 문서 단위로 먼저 나누고 나서 각자의 쪽에서만 질문을 만들면 같은 문서에서 나온 질문이 갈릴 일이 없다. 이는 <Link to="/cs/ai/domain-data-governance#group-time-split">도메인 데이터 경계 글의 묶음·시간 분할</Link>과 같은 이야기다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            문서를 나눠도 다른 문서에 같은 규정이 반복되면 질문이 비슷해지니 겹침을 따로 잰다. 손으로 따라갈 수 있는 가장 단순한 예는 단어 집합의 겹침이다. 평가 질문 &quot;제12조 제2항의 신고 기한은 며칠인가요&quot;와 학습 질문 &quot;제12조 제2항의 신고 기한은 언제까지인가요&quot;는 다섯 단어 가운데 네 개를 공유하고 합집합이 여섯 단어라 겹침이 4 ÷ 6 = 0.67이다. 기준을 0.5로 잡았으면 이 쌍은 걸리므로 학습 쪽 질문을 뺀다.
          </p>
          <p className="leading-7">
            실제로는 단어 대신 글자 묶음을 쪼개고 최소 해시로 빠르게 비교하는 방식을 쓰며, 그 원리와 도구는 <Link to="/cs/ai/llm-dataset-engineering-and-cleaning#dedup-contamination">데이터셋 엔지니어링 글의 중복과 오염 탐지</Link>에 있다. 세 번째 길은 평가셋을 건드리는 횟수로 막는다. 학습 중에 쓴 검증 100건은 이미 체크포인트를 고르는 데 쓰였으니 최종 판정은 한 번도 보지 않은 평가셋으로 하고, 판정 뒤에는 그 평가셋도 소진된 것으로 보아 새로 만든다.
          </p>
          <p className="leading-7">
            네 번째 길은 자료에서 막기 어려우므로 문항을 직접 쓰는 것이 가장 확실하다. 공개 자료로 만든 질문이면 기반 모델이 이미 본 것일 수 있다는 점을 평가 결과 옆에 적어 둔다.
          </p>
        </div>
      </section>

      <section id="judge" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 채점 모델이 교사를 닮았을 때</h2>
        <ShortExplainer spec={EVAL_JUDGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            정답이 하나로 정해지지 않는 생성 과제는 모델이 심판을 맡기도 하는데, 학습 자료를 만든 교사 모델이 심판이면 곤란해진다. 학생이 교사의 말투를 닮을수록 점수가 올라 실력이 아니라 닮은 정도를 재게 되기 때문이다. 그래서 심판은 교사와 다른 모델로 하고, 채점 기준표를 주고, 사람이 채점한 50~100건과 얼마나 맞는지 먼저 확인한다.
          </p>
          <p className="leading-7">
            그 확인에도 오차가 있다. 심판과 사람이 50건 중 41건에서 일치했다면 일치율이 82%인데, 1.96 × √(0.82 × 0.18 ÷ 50) = 0.106이므로 82 ± 10.6%다. 50건으로는 심판을 믿어도 되는지 말하기에 폭이 넓으니 의심스러운 범주는 사람이 직접 채점한 건수를 늘린다. 심판의 편향과 기준표 설계는 <Link to="/cs/ai/llm-as-a-judge">LLM-as-a-judge 글</Link>이 맡는다.
          </p>
          <p className="leading-7">
            사람 평가를 할 때는 두 답을 나란히 놓되 어느 모델의 답인지 가리고 순서도 섞어서 고르게 한다. 기준표는 서너 항목으로 줄이고, 평가자 둘 이상이 같은 문항 일부를 겹쳐 보게 해 둘의 일치도를 잰다.
          </p>
        </div>
      </section>

      <section id="serving" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 서빙할 모양으로 다시 재야 하는 이유</h2>
        <ShortExplainer spec={EVAL_SERVING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 직후의 어댑터로 잰 점수가 서빙에서 그대로 나온다는 보장은 없다. 병합, 양자화, 서빙 쪽 채팅 템플릿과 생성 설정이 모두 결과를 바꿀 수 있으니 병합 전, 병합 후, 양자화 후 세 지점에서 같은 평가셋을 같은 방식으로 다시 돌려 점수가 합격선 위에 있는지 확인한다. 내보내는 절차는 <Link to="/cs/ai/adapter-export-and-serving">내보내기 글</Link>이 다룬다.
          </p>
          <p className="leading-7">
            이렇게 하면 합격 판정이 학습 직후의 모델이 아니라 실제로 나갈 모델에 붙는다. 합격 기준 문서의 마지막 줄에 서빙 경로의 이름을 적어 두면 어느 파일을 잰 점수인지 헷갈리지 않는다.
          </p>
        </div>
      </section>
    </>
  );
}
