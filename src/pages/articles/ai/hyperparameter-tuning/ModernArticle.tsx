import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { TuningContractViz } from "./viz/ModernHpoViz";
import BudgetSelectionViz from "./viz/BudgetSelectionViz";
import HitProbabilityViz from "./viz/HitProbabilityViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HPO_OVERVIEW, HPO_CASE, HPO_STUDY, HPO_FAIR, HPO_TERMS, HPO_PAPER, HPO_OUTER, HPO_BOUND } from "./viz/sectionHeads.shorts";
export default function Article() { return <div className="space-y-16"><section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 같은 시험으로 고르고 새 시험으로 확인한다</h2><ShortExplainer spec={HPO_OVERVIEW} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>학습률이나 모델의 깊이를 바꾸면 결과도 달라진다. 여러 설정을 돌려 놓고 가장 좋았던 숫자 하나만 남기면, 몇 번을 시도해서 어떤 조건으로 고른 값인지 알 길이 없어진다.</p><p>설정 세 개를 같은 조건에 세워 놓고 하나를 골라 보자. 고를 때 보는 시험과 다 고른 뒤 성능을 보고할 시험은 따로 두고, 탐색에 든 비용도 빠짐없이 합친다.</p></div></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 조건, 시험, 선택, 그리고 따로 하는 평가</h2><TuningContractViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>비교할 자료와 계산법, 후보 하나에 줄 학습량과 멈추는 조건부터 못 박는다. 그 틀 안에서 여러 설정을 돌려 점수를 모은 다음 가장 좋은 후보를 고르고, 고른 절차를 그대로 굳혀 선택 때 쓰지 않은 자료로 평가한다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>자료·평가법·학습량을 고정한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>후보들을 실행하며 누적 비용을 센다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>선택용 점수로 한 후보를 고른다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>닫아 둔 자료로 최종 절차를 평가한다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. B를 골라도 보고할 숫자는 따로 있다</h2><ShortExplainer spec={HPO_CASE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            학습률만 다른 A·B·C를 같은 자료 분할, 같은 계산법으로 평가한다고 해 보자. 후보마다 2,000번 갱신하고 seed를 정하는 방식도 같다. 비용은 하나에 10 GPU분씩이고, 선택용
            손실은 0.24·0.20·0.22로 작을수록 좋다. (가정)
          </p><p>
            탐색 예산 30 GPU분을 다 쓰고 나면 B가 뽑힌다. 그 뒤에 따로 잡아 둔 자원으로, 굳힌 B 절차를 독립 자료에서 평가해 손실 0.23이 나왔다고 하자. 고를 때 본 0.20과
            마지막 시험의 0.23은 둘 다 남긴다. (가정)
          </p></div></section>

<section id="inside-study" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 설정, 실행, 선택 결과는 따로 적는다</h2><ShortExplainer spec={HPO_STUDY} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>설정에는 학습률과 고정 조건을 적고, 실제로 돌린 실행마다 고유 번호를 붙인다. 실행 기록에는 쓴 자료와 마친 갱신 수, 실패 여부, 점수, 비용이 들어가는데, 실패했거나 다시 돌린 기록도 지우지 않는다.</p><p>
            B를 골랐다는 결정에는 A·B·C 가운데 어떤 점수표를 보고 정했는지 이어 두고, 마지막 평가 기록은 그 뒤에 붙인다. 이 줄이 끊기지 않아야 0.23이 어느 설정, 어느 선택 과정에서 나온 값인지
            말할 수 있다.
          </p></div></section>

<section id="why-contract" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 오래 학습한 덕이 설정 덕으로 보이지 않게</h2><ShortExplainer spec={HPO_FAIR} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            A는 2,000번, B는 20,000번 갱신했다면 점수 차이에는 학습률의 차이와 학습량의 차이가 뒤섞인다. 여기서는 학습률 하나만 바꿔 비교하는 것이므로 후보마다 갱신 수를 똑같이 고정한다.
            (가정)
          </p><p>갱신 수가 같다고 계산 비용이나 처리 토큰까지 늘 같은 것은 아니다. 배치 크기마저 바꾸는 실험이라면 무엇을 똑같이 맞춰 비교할지 목적에 맞춰 다시 정해야 하고, seed를 여러 개 쓴다면 개수와 모으는 규칙도 미리 고정한다.</p></div></section>

<section id="tuning-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 설정 묶음, 실행, 선택용 평가에 이름 붙이기</h2><ShortExplainer spec={HPO_TERMS} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>시험하기 전에 정해 두는 학습률 같은 값이 hyperparameter이고, 그 값들의 한 벌이 configuration이다. 학습하는 동안 자료를 보며 바뀌는 모델 가중치는 parameter라고 부른다.</p></div><TermBreakdown title="역할부터 알고 이름 붙이기" items={[{"term": "Trial", "description": "한 설정을 정해진 자료·학습량·seed 정책으로 평가하는 실행.", "boundary": "실패와 재시도는 따로 실행 이력에 남긴다."}, {"term": "Study", "description": "같은 목적, 같은 공간 개정에서 모은 실행과 선택의 이력.", "boundary": "점수 계산법이나 범위를 바꾸면 개정했다고 적어 둔다."}, {"term": "Validation", "description": "여러 후보 가운데 무엇을 고를지 가리는 평가.", "boundary": "여러 번 고르며 쓴 최저 점수를 독립 평가처럼 읽지 않는다."}, {"term": "Outer evaluation", "description": "선택이 끝날 때까지 손대지 않은 자료에서, 굳힌 절차를 평가한다.", "boundary": "결과를 보고 다시 바꾸면 그 자료도 선택에 쓴 셈이 된다."}]} /></section>

<section id="selection-contract" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. 10씩 더해 30을 확인하고 B를 고른다</h2><BudgetSelectionViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            세 실행의 비용을 더하면 10+10+10=30 GPU분이다. 후보 하나하나가 30보다 작은지만 검사해서는 전체 예산을 지킬 수 없는데, 같은 비용의 넷째 후보를 붙이면
            합이 40이 되기 때문이다. 실패한 실행이 자원을 썼다면 그 비용까지 합친다. (가정)
          </p><p>
            유효한 점수를 실제로 얻은 A·B·C만 놓고 보면 0.20인 B가 가장 작다. 시험해 보지 않은 모든 설정까지 통틀어 최선이라는 증명은 아니다. 동점일 때의 처리도 미리 정한 규칙을
            따른다.
          </p></div><ExplainedFormula
          question="여러 configuration 가운데 무엇을 고르고, 최종 위험은 어디에서 잴까?"
          idea={
            <p>
              같은 계약으로 돌린 후보 가운데 validation risk가 가장 작은 설정을
              고른다. 그 설정으로 굳힌 절차는 선택에 쓰지 않은 outer
              data에서 다시 평가한다.
            </p>
          }
          formula={String.raw`\widehat\lambda=\arg\min_{\lambda\in\mathcal S_T}\widehat R_{\rm val}(A_\lambda),\quad \widehat R_{\rm final}=\widehat R_{\rm outer}(A_{\widehat\lambda})`}
          annotatedFormula={String.raw`\begin{aligned}C_T&=\underbrace{\sum_{i\in\mathcal A_T}c_i}_{\text{시도 전체의 누적 비용}}\\C_T&\le\underbrace{T}_{\text{전체 탐색 예산}}\\v_\lambda&=\underbrace{\widehat R_{\rm val}(A_\lambda)}_{\text{같은 선택용 평가}}\\\widehat\lambda&=\underbrace{\arg\min_{\lambda\in\mathcal S_T}v_\lambda}_{\text{유효하게 평가한 후보 중 선택}}\\\widehat R_{\rm final}&=\underbrace{\widehat R_{\rm outer}(A_{\widehat\lambda})}_{\text{선택에 쓰지 않은 자료로 평가}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}C_T=\underbrace{\sum_{i\in\mathcal A_T}c_i}_{\text{시도 전체의 누적 비용}}\\[9pt]C_T\le\underbrace{T}_{\text{전체 탐색 예산}}\\[9pt]v_\lambda=\underbrace{\widehat R_{\rm val}(A_\lambda)}_{\text{같은 선택용 평가}}\\[9pt]\widehat\lambda=\underbrace{\arg\min_{\lambda\in\mathcal S_T}v_\lambda}_{\substack{\text{유효하게 평가한}\\[2pt]\text{후보 중 선택}}}\\[9pt]\widehat R_{\rm final}=\underbrace{\widehat R_{\rm outer}(A_{\widehat\lambda})}_{\substack{\text{선택에 쓰지 않은}\\[2pt]\text{자료로 평가}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\sum_{i\in\mathcal A_T}c_i\le T`,
              annotation: [
                "실패를 포함한 시도의 누적 비용을 비교해",
                "총 예산을 지킨 실제 평가 집합을 기록",
              ],
            },
            {
              expression: String.raw`\arg\min_{\lambda\in\mathcal S_T}\widehat R_{\rm val}(A_\lambda)`,
              annotation: [
                "같은 validation risk들을 비교해",
                "선택할 configuration을 반환",
              ],
            },
            {
              expression: String.raw`\widehat R_{\rm outer}(A_{\widehat\lambda})`,
              annotation: [
                "선택된 설정을 고정하고",
                "사용하지 않은 data에서 final risk 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\lambda`,
              name: "Configuration",
              description: "trial 하나를 정하는 hyperparameter 묶음.",
            },
            {
              symbol: String.raw`\mathcal S_T`,
              name: "Evaluated set",
              description: "예산 T 안에서 실제로 관측한 후보 집합.",
            },
            {
              symbol: String.raw`A_\lambda`,
              name: "Configured procedure",
              description:
                "설정만 다르고 split·metric·resource는 같은 학습 절차.",
            },
            {
              symbol: String.raw`\widehat R_{\rm outer}`,
              name: "Outer risk",
              description: "선택에 쓰지 않은 evaluation data에서 잰 risk.",
            },
          ]}
          assumptions={[
            "모든 trial이 같은 fold manifest·metric code·resource 단위를 쓴다.",
            "후보 수가 늘수록 가장 좋은 validation 점수가 우연히 낙관적으로 나올 여지도 커진다.",
            "outer score를 본 뒤에 바꾸면 새 독립 평가가 필요하다.","A_T는 비용을 쓴 전체 실행이고, S_T는 그중 같은 계약의 유효 점수가 있는 후보 집합이다. 재시도 비용도 합산한다.","GPU분처럼 더할 수 있는 자원을 예산 T로 쓴다. 벽시계 한도와 후보별 학습량은 따로 거는 제약이다.",
          ]}
          interpretation="A/B/C를 10 GPU분씩 들여 유효하게 평가하면 누적은 30이고 S_T={A,B,C}다. 손실 0.24·0.20·0.22에서 B를 고른 다음, 따로 잰 독립 평가 0.23을 보고한다."
        /></section>

<section id="trial-budget" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 좋은 영역을 놓칠 확률로 횟수 따져 보기</h2><HitProbabilityViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            무작위로 한 번 뽑을 때 목표를 만족하는 영역에 들어갈 확률을 0.05라고 하자. 한 번 놓칠 확률은 0.95다. 같은 분포에서 서로 독립으로 세 번 뽑으면 셋 다 놓칠 확률은
            0.95³이고, 한 번이라도 맞힐 확률은 1−0.95³=0.142625가 된다. (가정)
          </p><p>
            같은 가정에서 20회면 약 64.15%, 60회면 약 95.39%다. 좋은 영역이 실제로 얼마나 큰지 안다는 뜻은 아니다. 앞 결과를 보고 다음 후보를 바꾸는 탐색에는 고정된
            0.05와 독립이라는 가정을 그대로 가져다 쓸 수 없다.
          </p></div><ExplainedFormula
          question="trial 한 번이 좋은 영역을 만날 확률이 p라면, N번 가운데 한 번 이상 성공할 확률은 얼마일까?"
          idea={
            <p>
              한 번 놓칠 확률부터 구하고, 서로 독립인 N번이 모두 놓칠 확률을 만든 다음 전체 확률 1에서 뺀다.
            </p>
          }
          formula={String.raw`P(\text{hit})=1-(1-p)^N`}
          annotatedFormula={String.raw`\begin{aligned}q&=\underbrace{1-p}_{\text{한 번의 miss 확률}}\\q_N&=\underbrace{q^N}_{\text{N회 모두 miss}}\\P_{\rm hit}&=\underbrace{1-q_N}_{\text{전부 실패한 경우 제거}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`1-p`,
              annotation: [
                "전체 probability mass에서 유망 영역을 빼",
                "한 번의 miss probability 계산",
              ],
            },
            {
              expression: String.raw`q^N`,
              annotation: [
                "독립 miss probability를 N번 곱해",
                "모든 trial이 실패할 확률 계산",
              ],
            },
            {
              expression: String.raw`1-q_N`,
              annotation: [
                "전체 경우에서 모두 놓친 경우를 빼",
                "적어도 한 번 hit할 확률 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "p",
              name: "Promising-region mass",
              description:
                "sampling distribution에서 목표 이상 영역이 차지하는 확률.",
            },
            {
              symbol: "N",
              name: "Independent trials",
              description:
                "같은 분포에서 서로 독립으로 뽑은 후보 수.",
            },
            {
              symbol: String.raw`q_N`,
              name: "All-miss probability",
              description: "N번이 모두 유망 영역 밖에 떨어질 확률.",
            },
          ]}
          assumptions={[
            "추첨이 서로 독립이고 p가 고정돼 있다고 놓은 단순 모형이다.",
            "실제 p를 안다는 뜻이 아니라, 예산을 어림하기 위한 계산이다.",
            "무효한 설정은 feasible space에서 빼거나 실패 확률을 따로 적는다.",
          ]}
          interpretation="p=.05라면 N=20에서 hit 확률은 약 64%, N=60에서는 약 95%다. 탐색 알고리즘의 이름만 바꿔서는 작은 p를 메울 수 없다."
        /></section>

<section id="paper-random-search" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 논문의 선택도 실제로 시험한 후보 안에서</h2><ShortExplainer spec={HPO_PAPER} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            Bergstra·Bengio의 2012년 논문 282쪽 식(4)는 실제로 시험한 유한한 후보 집합 안에서 평가 함수가 가장 작은 설정을 택한다. 전 공간을 대상으로 한 이상적인 최적화와 실제 선택은
            근사 기호로 구별해 적는다.
          </p></div><div id="source-random-selection" className="mt-8 scroll-mt-20"><CitationBlock source="Random Search for Hyper-Parameter Optimization — p.282, equation (4)" citeKey={1} href="https://jmlr.org/papers/volume13/bergstra12a/bergstra12a.pdf"><q>argmin<sub>λ∈&#123;λ<sup>(1)</sup>…λ<sup>(S)</sup>&#125;</sub> Ψ(λ) ≡ λ̂</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            원문의 후보 집합에 A·B·C를 넣고 Ψ 값을 0.24·0.20·0.22로 두면 λ̂는 B다. 이 식은 관측하지 않은 설정의 점수를 알려 주지 않고, 평가값 0.20이
            앞으로의 실제 위험과 같다고 보장하지도 않는다. (가정)
          </p></div></div></section>

<section id="outer-evaluation" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 마지막 평가를 보고 바꾸면 선택이 다시 시작된다</h2><ShortExplainer spec={HPO_OUTER} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            B의 독립 평가 0.23을 보고 학습률을 다시 고르면 그 자료도 선택 과정에 들어온 것이 된다. 바꾼 이유와 새 공간 개정을 적고, 최종 성능을 확인할 새 독립 자료를 마련해야
            한다. 이미 본 결과를 없던 일처럼 감추지 않는다.
          </p><p>끝났다고 적는 기록에는 자료 분할·평가 코드·공간 버전·후보당 학습량·총 실행과 실패·종료 규칙·선택 설정·독립 결과를 함께 남기고, 마지막 재학습에 쓸 자료 범위와 seed 정책도 고정한다.</p></div><div id="source-random-evaluation" className="mt-8 scroll-mt-20"><CitationBlock source="Random Search for Hyper-Parameter Optimization — §2.2, p.285" citeKey={1} href="https://jmlr.org/papers/volume13/bergstra12a/bergstra12a.pdf"><q>Ψ<sup>(valid)</sup>(λ), Ψ<sup>(test)</sup>(λ)</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            논문은 validation의 성능 함수와 test의 성능 함수부터 따로 정의한다. 이 사례에서 0.20은 앞의 것, 닫아 둔 자료의 0.23은 뒤의 것에 해당한다. 논문은 뒤에서 점수가 비슷한 여러
            후보의 선택 불확실성을 가중 평균하는 방법까지 내놓지만 그것은 별개이며, 이 글이 B 하나만 보고하는 방식과 같다고 주장하지 않는다. (가정)
          </p></div></div></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 계약을 맞춰도 작은 시험의 불확실성은 남는다</h2><ShortExplainer spec={HPO_BOUND} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>후보를 많이 시험할수록 선택용 점수가 우연히 좋게 나오는 일도 늘어난다. 여러 seed에서의 흔들림과 평가 자료의 크기를 함께 살피고, 가장 낮은 숫자 하나만 보고 선택이 안정적이라고 단정하지 않는다.</p><p>몇몇 축만 성능을 크게 좌우한다면 격자보다 무작위 탐색이 그 축의 값을 훨씬 다양하게 훑는다. 원 논문의 분석과 실험은 이런 기준선이 쓸 만하다는 것을 보여 주지만, 모든 문제에서 늘 최선인 탐색기를 보장하지는 않는다.</p></div><ContentBoundary article="hyperparameter-tuning" /><p className="mt-6 text-base"><a href="/cs/ai/adaptive-hyperparameter-search" className="underline">앞 관측을 다음 제안에 쓰는 적응형 탐색</a>에서 그 이야기를 이어 간다.</p></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. 선택, 보고, 총비용을 가려낼 수 있을까</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            10 GPU분짜리 후보를 네 번 돌렸다. 하나하나의 비용이 30보다 작으니 전체 예산 30을 지킨 것일까? (답: 7절)
          </p><p>
            서로 독립인 추첨에서 좋은 영역에 들어갈 확률이 0.05일 때, 세 번 가운데 한 번 이상 들어갈 확률은 얼마일까? (답: 8절)
          </p><p>
            독립 평가 0.23을 보고 설정을 다시 바꿨다. 그 평가를 여전히 마지막 시험이라고 불러도 될까? (답: 10절)
          </p></div></section></div>; }
