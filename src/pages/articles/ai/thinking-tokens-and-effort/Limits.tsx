import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { WHEN_NOT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: { label: string; href: string; note: string }[] = [
  { label: "Claude Platform Docs · Effort", href: "https://platform.claude.com/docs/en/build-with-claude/effort", note: "다섯 단계, 모델별 기본값, 행동 신호이며 상한이 아님, 답·도구 호출까지 영향, 단계 변경과 캐시" },
  { label: "Claude Platform Docs · Adaptive thinking", href: "https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive", note: "요청마다 생각 여부 결정, 시험 값 0~6과 90~163토큰, 사용량의 thinking_tokens" },
  { label: "Claude Platform Docs · Thinking pricing", href: "https://platform.claude.com/docs/en/build-with-claude/thinking/pricing", note: "생각은 출력 토큰으로 청구, 표시와 무관, 이전 턴 생각은 입력으로 청구, 계산 예" },
  { label: "Claude Platform Docs · Task budgets", href: "https://platform.claude.com/docs/en/build-with-claude/task-budgets", note: "베타, 권고이며 상한 아님, 최소 20,000토큰(3권 글의 몫이라 본문은 한 문장)" },
  { label: "OpenAI · Reasoning models", href: "https://developers.openai.com/api/docs/guides/reasoning", note: "effort 값과 모델별 기본값, 추론 토큰 청구와 맥락 차지, 25,000토큰 권고, reasoning_tokens 칸" },
  { label: "Google AI Studio · Thinking", href: "https://aistudio.google.com/docs/thinking", note: "thinking_level 모델별 표, 생각 토큰 전체 청구, 출력 상한에 생각 포함" },
  { label: "arXiv 2507.14417 (초록)", href: "https://arxiv.org/abs/2507.14417", note: "길게 생각할수록 정확도가 떨어지는 과제 구성" },
  { label: "arXiv 2506.09250 (초록)", href: "https://arxiv.org/abs/2506.09250", note: "추론 모델이 복잡도 문턱에서 붕괴한다는 주장에 대한 반박" },
  { label: "arXiv 2504.09858 (초록)", href: "https://arxiv.org/abs/2504.09858", note: "생각 단계를 건너뛰는 방식과 같은 토큰 예산 비교" },
];

/** 본문 대응: when-not(7절) → sources(8절) → prediction-questions(9절). */
export default function Limits() {
  return (
    <>
      <section id="when-not" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 길게 생각한다고 늘 맞지는 않는다</h2>
        <ShortExplainer spec={WHEN_NOT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            생각을 늘리면 오른다는 믿음에는 반례가 몇 가지 있어서 조건을 붙여 읽어야 한다. 한 연구는 방해 요소가 섞인 단순 세기, 가짜 상관이 있는 회귀, 제약을 계속 추적해야 하는 논리 문제에서 생각이 길어질수록 정확도가 오히려 내려가는 사례를 구성했다(초록만 읽음, 저자 평가).
          </p>
          <p className="leading-7">
            공급자 문서도 같은 방향으로 말한다. Anthropic은 구조화된 출력처럼 지능이 덜 필요한 과제에서 max가 과잉 사고로 이어질 수 있다고 적고, Google은 xhigh가 간단한 질문에서 출력 상한을 다 써 버릴 수 있다며 상한을 넉넉히 두고 평가한 뒤 기준을 넘는 가장 낮은 단계를 고르라고 한다.
          </p>
          <p className="leading-7">
            반대편에는 "추론 모델은 퍼즐 난도가 문턱을 넘으면 붕괴한다"는 2025년 6월의 보고가 있었다. 곧이어 나온 반박은 그 결과가 출력 토큰 상한에 걸린 답, 상한을 못 넘는 풀이를 실패로 채점한 방식, 수학적으로 풀 수 없는 문제를 실패로 센 설계에서 나왔다고 지적했고, 이동 목록 대신 풀이 함수를 요구하자 정확도가 높게 나왔다고 보고했다(두 논문 모두 초록만 읽음). 실험 설계가 결론을 만든 사례로 읽는 것이 안전하다.
          </p>
          <p className="leading-7">
            생각을 아예 건너뛰는 쪽도 조건부로 이긴다. 한 연구는 증류된 추론 모델에서 풀이 단계를 건너뛰고 같은 토큰 예산을 쓰면, 예산이 작을수록 건너뛴 쪽이 앞선다고 보고했다(한 수학 벤치마크의 700토큰 예산에서 51.3 대 28.9, 저자 평가). 모델과 벤치마크가 한 가지씩이라 일반화하기는 이르지만, 낮은 단계가 늘 손해는 아니라는 근거다.
          </p>
          <p className="leading-7">
            그래서 설정은 문서가 아니라 자기 요청으로 정한다. 같은 100문항을 단계마다 돌려 정확도와 생각 토큰의 중앙값, 99번째 백분위, 지연을 표로 만들고, 정확도가 기준을 넘는 가장 낮은 단계를 고른다. 모델을 바꾸면 같은 이름의 단계도 생각의 양이 달라진다고 문서가 반복해서 경고하므로 표를 다시 만들어야 한다.
          </p>
          <p className="leading-7">
            값을 단가가 아니라 한 과제를 푸는 데 드는 총량으로 비교하는 법은 다음 글 <Link to="/cs/ai/cost-per-solved-task">과제 하나의 값</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            공급자 문서 여섯 건은 2026-12-25에 직접 열어 읽었다. 단계 이름과 기본값은 문서가 모델별로 적고 자주 바뀌므로 쓰는 날의 문서를 다시 봐야 한다. 쉬운 질문 90퍼센트, 하루 100만 건, 출력 100만 토큰당 10달러는 설명을 위한 가정이다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            논문 세 편은 초록만 읽었고 방법·평가 절은 열지 못했으며, 문서 읽기도 요약 도구를 거쳤다. 단계별로 정확도와 생각 토큰이 어떻게 변하는지 보여 주는 공급자의 공식 곡선은 찾지 못했고, 비공개 모델의 내부 방식은 문서가 밝힌 범위 밖이라 쓰지 않았다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="생각을 학습하는 방법, 숨은 생각의 내용 해석, 에이전트 루프 전체의 생각 예산은 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              생각을 강화학습으로 길게 만드는 훈련 방법과 생각 글이 실제 계산 과정을 얼마나 반영하는가의 문제는 다루지 않았다. 에이전트 루프 전체의 생각 예산은 3권에서 따로 다룬다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            입력 2,000, 생각 3,000, 답 500토큰이고 출력 단가가 20달러(100만 토큰당)일 때 생각을 1,000토큰으로 줄이면 출력비는 얼마일까? (답: 1,500 × 20 ÷ 1,000,000 = 0.03달러, 2절)
          </p>
          <p className="leading-7">
            쉬운 질문이 50퍼센트이면 요청별 평균 생각 토큰은 얼마일까? (답: 0.5 × 6 + 0.5 × 163 = 84.5토큰, 3절)
          </p>
          <p className="leading-7">
            max_tokens를 생각보다 작게 잡으면 어떻게 될까? (답: 생각하다 끊겨 답이 비거나 잘리고, 만든 생각 토큰은 청구된다, 5절)
          </p>
          <p className="leading-7">
            대화 중간에 요청 전체의 노력 단계를 바꾸면 무엇이 깨질 수 있을까? (답: 캐시된 앞부분, 6절)
          </p>
          <p className="leading-7">
            낮은 단계가 높은 단계보다 정확도가 높은 경우가 있다는 근거를 하나 대 보자. (답: 방해 요소가 섞인 과제에서 길수록 정확도가 내려간 구성, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
