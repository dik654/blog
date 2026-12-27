import ShortExplainer from "@/components/viz/ShortExplainer";
import { AHS_OVERVIEW, AHS_BOX, AHS_ROWS, AHS_FAIL, AHS_TERMS, AHS_TPE, AHS_EI, AHS_OPT, AHS_GUARD, AHS_QUIZ } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { AdaptiveSearchViz } from "../hyperparameter-tuning/viz/ModernHpoViz";
import LossSplitRatioViz from "./viz/LossSplitRatioViz";
import TrialHistoryViz from "./viz/TrialHistoryViz";
export default function Article() { return <div className="space-y-16"><section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 앞서 해 본 결과로 다음 시도 고르기</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_OVERVIEW} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>학습 설정을 바꿔 가며 여러 번 실행한다면 앞의 결과를 버리고 매번 무작위로만 고를 이유가 없다. 어떤 설정에서 좋은 결과가 나왔는지 적어 두면 다음에 살펴볼 곳이 훨씬 구체적으로 좁혀진다.</p><p>
            네 번의 완료 결과를 두 무리로 나누고 아직 실행하지 않은 두 후보를 견줘 보면, 다음 시도를 고르는 점수와 실제 모델 성능이 어떻게 다른지가 드러난다.
          </p></div></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 이력에서 후보로, 결과는 다시 이력으로</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_BOX} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 조건에서 얻은 설정과 결과를 모아 두고, 좋은 결과 근처와 나머지 결과 근처를 견줘 다음 후보를 제안한다. 제안받은 설정은 실제로 학습하고 평가한 뒤 성공·중단·실패 상태까지 붙여 이력에 더한다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>비교 가능한 실행 결과를 모은다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>좋았던 설정과 나머지를 나눈다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>다음에 볼 설정을 제안한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>실제 실행 결과와 상태를 되돌린다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 손실 네 개를 나눈 뒤 두 후보 비교</h2><LossSplitRatioViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 자료와 같은 학습량에서 네 설정의 손실이 0.40·0.25·0.20·0.35였다고 하자. 손실은 작을수록 좋으니 경계 0.30보다 작은 0.25와 0.20을 좋은 관측 두 개로 묶고, 남은 두 개는 나머지 무리가 된다. (가정)</p><p>이 무리에서 설정의 분포를 추정했더니 후보 P의 두 밀도 값이 0.30과 0.05, Q의 값이 0.20과 0.10이었다고 가정을 하나 더 둔다. 비율은 P가 6, Q가 2여서 이 규칙은 P를 먼저 살펴본다. 밀도 값은 네 손실만으로 나오지 않으며 설정의 위치와 추정 방법까지 있어야 정해지는 가정이다. (가정)</p></div></section>

<section id="inside-history" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 설정·점수와 함께 남기는 실행 상태</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_ROWS} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>이력의 한 행에는 설정, 관측 점수, 학습량, 실행 상태가 있어야 한다. 마지막 손실이 비어 있더라도 중간에 잘려 멈췄는지, 자원이 모자라 실패했는지, 아직 실행 중인지는 가려 적는다.</p><p>
            비교 자료나 학습량이 달랐다면 점수 차이가 설정에서 왔는지 실험 조건에서 왔는지 떼어 내기 어렵다. 그래서 네 완료 결과는 같은 평가 조건에서 나왔다고 고정하고, 제안하는 시점에
            무엇을 알고 있었는지도 함께 적는다.
          </p></div></section>

<section id="why-state" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 실패한 실행에 가짜 점수를 붙이지 않는 이유</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_FAIL} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>메모리가 부족해 끝난 실행에는 최종 성능이 아예 관측되지 않았을 수 있다. 여기에 임의의 큰 손실을 채워 넣으면 자원 실패와 성능이 한 숫자에 섞인다. 원래 상태와 원인은 그대로 두고, 탐색기가 그 상태를 어떻게 쓸지는 따로 정한다.</p><p>실행 중인 후보의 미래 결과도 지금의 이력에는 넣을 수 없다. 여러 작업자가 같은 시점의 정보로 움직이면 비슷한 후보를 동시에 고를 수 있으므로, 완료 순서와 동시 실행 상태가 제안 경로를 바꾼다.</p></div></section>

<section id="search-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 관측 이력, 근사 모델, 다음 실행 가치의 이름</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_TERMS} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>지금까지 관측한 기록을 history, 설정과 결과의 관계를 근사한 내부 모델을 surrogate라고 부른다. 다음 후보를 평가할 가치를 매기는 규칙은 acquisition이다.</p></div><TermBreakdown title="역할을 알고 나서 붙이는 이름" items={[{"term": "Proposal", "description": "실제로 실행할 다음 설정의 제안이다.", "boundary": "제안 점수가 실제 평가 결과는 아니다."}, {"term": "TPE", "description": "Tree-structured Parzen Estimator로 좋은 결과와 나머지 결과에서 설정의 분포를 따로 추정하는 방법이다.", "boundary": "자료와 추정 모형에 의존하는 제안 방법이며 인과적 중요도 분석이 아니다."}, {"term": "Trial state", "description": "완료·중단·실패·실행 중 같은 실행 상태를 가리킨다.", "boundary": "Optuna의 실행 중 상태 이름은 RUNNING이고, 아직 시작하지 않은 대기 상태는 WAITING이다."}, {"term": "Study", "description": "하나의 탐색 작업과 관측 이력을 한데 묶는다.", "boundary": "상태와 제안 규칙은 사용한 버전에서 확인한다."}, {"term": "Trial", "description": "설정 하나를 실제로 평가하는 실행이다.", "boundary": "상태와 제안 규칙은 사용한 버전에서 확인한다."}, {"term": "Sampler", "description": "이력을 읽고 다음 설정을 제안한다.", "boundary": "상태와 제안 규칙은 사용한 버전에서 확인한다."}, {"term": "Pruner", "description": "중간 관측에 따라 조기 중단을 제안한다.", "boundary": "상태와 제안 규칙은 사용한 버전에서 확인한다."}, {"term": "Storage", "description": "여러 작업자가 공유할 이력을 보관한다.", "boundary": "상태와 제안 규칙은 사용한 버전에서 확인한다."}]} /><AdaptiveSearchViz /></section>

<section id="proposal-loop" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. 네 완료 관측을 읽은 시점의 제안 추적</h2><TrialHistoryViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>이번 단순 계산에서는 네 완료 관측만으로 두 분포를 만들었다고 둔다. 다섯 번째가 조기 중단되고 여섯 번째가 실패했으며 일곱 번째가 실행 중이어도 상태는 모두 보존한다. 중단된 중간값을 실제 탐색기가 쓰는지는 그 버전의 정책에 달렸다.</p><p>지금 두 후보의 제안 값은 P가 6, Q가 2이므로 P를 먼저 실행한다. 그래도 실제로는 P가 더 나쁠 수 있어서 새 결과를 받아야 이력이 갱신된다. 식의 argmax는 이상화한 규칙일 뿐, 구현이 가능한 모든 설정 가운데 전역 최댓값을 정확히 찾는다는 약속은 아니다.</p></div><ExplainedFormula
          question="과거 관측은 다음 configuration으로 어떻게 이어질까?"
          idea={
            <p>
              비교 가능한 trial 행을 history로 묶고, 현재 surrogate가 계산한 acquisition이 큰 feasible configuration을 고른다.
            </p>
          }
          formula={String.raw`\mathcal H_t=\{(\lambda_i,y_i,s_i)\}_{i=1}^t,\quad \lambda_{t+1}=\arg\max_{\lambda\in\Lambda_{\rm feasible}}a_t(\lambda\mid\mathcal H_t)`}
          annotatedFormula={String.raw`\begin{aligned}h_i&=\underbrace{(\lambda_i,y_i,s_i)}_{\text{trial 한 행}}\\\mathcal H_t&=\underbrace{\{h_1,\ldots,h_t\}}_{\text{제안 시점 history}}\\a_\lambda&=\underbrace{\operatorname{value}(\lambda\mid\mathcal H_t)}_{\text{다음 실행 가치}}\\\lambda_{t+1}&=\underbrace{\arg\max_{\lambda\in\Lambda_F}a_\lambda}_{\text{feasible 최고 후보 선택}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\{(\lambda_i,y_i,s_i)\}_{i=1}^{t}`,
              annotation: [
                "각 trial의 설정·관측·상태를 모아",
                "제안 시점의 evidence table 생성",
              ],
            },
            {
              expression: String.raw`\operatorname{value}(\lambda\mid\mathcal H_t)`,
              annotation: [
                "후보와 지금까지의 history를 결합해",
                "다음 실행의 활용·탐색 가치 계산",
              ],
            },
            {
              expression: String.raw`\arg\max_{\lambda\in\Lambda_{\rm feasible}}a_t(\lambda)`,
              annotation: [
                "constraint를 통과한 후보만 비교해",
                "다음 configuration 반환",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\mathcal H_t`,
              name: "Observed history",
              description: "t개 관측이 기록된 뒤 다음 후보를 제안할 때 보이는 이력이다.",
            },
            {
              symbol: String.raw`s_i`,
              name: "Trial state",
              description: "완료·중단·실패·실행 중 상태다.",
            },
            {
              symbol: String.raw`a_t`,
              name: "Acquisition",
              description: "다음 실행의 가치를 매기는 sampler 규칙이다.",
            },
            {
              symbol: String.raw`\Lambda_{\rm feasible}`,
              name: "Feasible space",
              description:
                "Type·branch·resource constraint를 통과한 후보를 모은 공간이다.",
            },
          ]}
          assumptions={[
            "각 score는 같은 validation fixture와 resource에서 비교할 수 있어야 한다.",
            "Parallel worker는 pending 결과를 보지 못한 채 여러 후보를 제안할 수 있다.",
            "Retry는 새 attempt로 남겨 failure history를 보존한다.","argmax는 이상화된 선택 규칙이다. 실제 sampler는 유한한 후보를 견주거나 확률적으로 제안할 수 있다.","실행할 수 없는 하드 제약은 제안 공간과 실행 전 검사로 따로 건다.",
          ]}
          interpretation="완료 관측 4개를 본 상태에서 P의 비율 6과 Q의 비율 2를 견줘 P를 먼저 평가한다. 이 가정의 선택이 P의 실제 손실을 알아냈다는 뜻은 아니다."
        /></section>

<section id="tpe" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 좋은 관측의 밀도 ÷ 나머지 밀도</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_TPE} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>최소화 문제에서는 손실이 y*=0.30보다 작은 설정으로 l을, 나머지로 g를 만든다. 후보 P의 l/g=0.30/0.05=6은 Q의 0.20/0.10=2보다 크다. 좋은 무리에서 흔한지만 보지 않고 다른 무리에서 얼마나 흔한지도 함께 따지는 셈이다. (가정)</p><p>이 예의 l과 g는 연속 설정 공간의 밀도라서, 한 점의 밀도 0.30을 성공 확률 30%로 읽으면 안 된다. 비율은 분모 g가 양수인 곳에서만 계산하고, 관측이 적을 때의 추정 불안정성과 밀도 추정의 보정 방법도 함께 따진다.</p></div><ExplainedFormula
          question="TPE의 density ratio가 다음 후보를 고르는 데 쓰이는 까닭은?"
          idea={
            <p>
              관측 score를 quantile로 나눈 다음, good trial의 configuration
              density와 나머지 density를 따로 추정한다. Good에서는 흔하고
              other에서는 드문 위치일수록 비율이 커진다.
            </p>
          }
          formula={String.raw`\ell(\lambda)=p(\lambda\mid y<y^*),\quad g(\lambda)=p(\lambda\mid y\ge y^*),\quad \rho(\lambda)=\ell(\lambda)/g(\lambda)`}
          annotatedFormula={String.raw`\begin{aligned}G_i&=\underbrace{\mathbf1[y_i<y^*]}_{\text{good 관측 표시}}\\\ell_\lambda&=\underbrace{p(\lambda\mid G_i=1)}_{\text{good의 후보 밀도}}\\g_\lambda&=\underbrace{p(\lambda\mid G_i=0)}_{\text{other의 후보 밀도}}\\\rho_\lambda&=\underbrace{\frac{\ell_\lambda}{g_\lambda}}_{\text{good 대 other 비율}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\{i:y_i<y^*\}`,
              annotation: [
                "score threshold로 관측을 나눠",
                "good cohort의 index를 생성",
              ],
            },
            {
              expression: String.raw`p(\lambda\mid i\in\mathcal G)`,
              annotation: [
                "good cohort만 조건으로 걸어",
                "후보 configuration의 local density 추정",
              ],
            },
            {
              expression: String.raw`\ell(\lambda)/g(\lambda)`,
              annotation: [
                "good density를 other density로 나눠",
                "양쪽에서 모두 흔한 영역의 점수를 낮춤",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`y^*`,
              name: "Quantile threshold",
              description:
                "Good과 other observation을 가르는 score 경계다.",
            },
            {
              symbol: String.raw`\ell`,
              name: "Good density",
              description: "좋은 cohort에서 configuration이 나타날 밀도다.",
            },
            {
              symbol: "g",
              name: "Other density",
              description:
                "나머지 cohort에서 configuration이 나타날 밀도다.",
            },
            {
              symbol: String.raw`\rho`,
              name: "Density ratio",
              description: "두 밀도를 견준 proposal preference다.",
            },
          ]}
          assumptions={[
            "Minimization 표기이며 maximization에서는 good의 부등호 방향이 바뀐다.",
            "초기 관측이 적거나 noisy하면 density가 불안정하다.","비율을 계산하는 곳에서는 g(λ)>0이라고 가정한다. 연속 밀도 값은 한 점의 성공 확률이 아니다.",
            "실제 구현에는 prior·candidate count·multivariate option이 더 있다.",
          ]}
          interpretation="가정한 P의 l=0.30, g=0.05는 비율 6이고 Q의 l=0.20, g=0.10은 비율 2다. P를 먼저 시험하지만 이 비율만으로는 어느 후보의 실제 손실도 알 수 없다."
        /></section>

<section id="paper-tpe" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 원문의 개선 기대값 식에 비율 6과 2 넣기</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_EI} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Bergstra 등의 2011 논문은 §4 식 (2)에서 손실 경계로 나눈 두 설정 분포를 정의한다. 이어지는 §4.1은 이 분포 모형 아래에서 개선 기대값을 비교하면 l/g가 큰 후보를 선호하게 되는 이유를 유도한다.</p></div><div id="source-tpe-ei" className="mt-8 scroll-mt-20"><CitationBlock source="Algorithms for Hyper-Parameter Optimization §4.1, PDF p.4" citeKey={1} href="https://papers.nips.cc/paper_files/paper/2011/file/86e8f7ab32cfd12577bc2619bc635690-Paper.pdf"><q>EI ∝ (γ + (g(x)/l(x))(1 − γ))⁻¹</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>이 사례에 맞춰 좋은 무리의 비중을 γ=0.5로 놓자. P는 1/(0.5+0.5/6)=12/7≈1.7143, Q는 1/(0.5+0.5/2)=4/3≈1.3333이어서 P가 크다. 공통 비례상수를 뺀 비교용 값이라 손실이 1.7143 줄어든다는 뜻은 아니며, 실제 개선은 실행해 봐야 안다. (가정)</p></div></div></section>

<section id="paper-optuna" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 공식 구현의 초기 관측과 제약 처리</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_OPT} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Optuna 4.5.0 TPESampler 공식 문서는 l(x)/g(x)를 크게 만드는 후보를 고른다고 설명한다. 그런데 같은 버전의 기본 n_startup_trials는 10이어서, 완료 관측 네 개만 놓은 위 계산을 기본 설정의 실제 실행 결과라고 부르면 안 된다. 위 숫자는 TPE의 비교 원리를 보여 주는 가정이다.</p><p>Study는 탐색 작업과 이력을 묶고 Trial은 실행 한 건을 가리키며, 다음 제안은 Sampler가 맡는다. 조기 중단을 제안하는 Pruner와 이력을 공유하는 Storage도 각자 다른 역할이다. 원 Optuna 논문의 define-by-run 설계와 현재 버전의 세부 기본값은 구별해서 읽는다.</p></div><div id="source-optuna-ratio" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 4.5.0 — TPESampler" citeKey={1} href="https://optuna.readthedocs.io/en/v4.5.0/reference/samplers/generated/optuna.samplers.TPESampler.html"><q>maximizes the ratio l(x)/g(x)</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>P의 비율 6과 Q의 비율 2를 견주는 부분이 이 공식 역할에 대응한다. 라이브러리의 실제 출력까지 재현하려면 검색 공간·초기 관측·seed·후보 샘플 수·동시 실행 조건을 함께 고정해야 한다.</p></div></div><div id="paper-optuna-design" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 2019 — Abstract" citeKey={1} href="https://arxiv.org/abs/1907.10902"><q>define-by-run</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>define-by-run은 실행 코드에서 조건에 따라 탐색 공간을 정의하는 설계다. 위의 두 후보와 가정한 밀도 계산이 모든 조건부 공간이나 현재 기본값을 대표한다는 뜻은 아니다.</p></div></div></section>

<section id="parallel-boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 제안의 제약과 실행 가능성은 따로 검사</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_GUARD} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>4.5.0의 constant_liar 옵션은 실행 중인 후보 근처를 피하도록 벌점을 준다. 그렇다고 완료 결과를 미리 아는 것은 아니며, 작업이 끝나는 순서가 바뀌면 제안도 달라질 수 있다. 재시도는 새 실행으로 남겨 원래의 실패 이력을 보존한다.</p><p>constraints_func는 성공한 trial 뒤에 제약값을 평가하는 API라서, 이것만으로는 불가능한 자원 요청이 실행 전에 막힌다고 보장할 수 없다. 타입·분기·자원처럼 반드시 지켜야 할 조건은 제안 공간과 실행 전 검사에도 둔다.</p><p>네 관측으로 만든 밀도가 안정적이라는 보장은 없다. 탐색에서 가장 좋았던 점수에는 선택 효과까지 끼어 있으므로 최종 후보를 정한 뒤 따로 평가해야 한다. 비교 조건과 이력 보존은 탐색을 해석하는 출발점이지 최적 설정의 증명이 아니다.</p></div><span id="boundary" className="scroll-mt-20" /><ContentBoundary article="adaptive-hyperparameter-search" /></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. 제안 값과 실제 성능, 구분할 수 있을까?</h2><div className="not-prose my-8"><ShortExplainer spec={AHS_QUIZ} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>P의 두 밀도가 0.30·0.05이고 Q가 0.20·0.10이면 먼저 시험할 후보는 어느 쪽일까? (답: 8절)</p><p>완료 관측 네 개로 만든 예를 Optuna 4.5.0 기본 설정의 실제 TPE 출력이라고 불러도 될까? (답: 10절)</p><p>constraints_func를 지정했다면 실행할 수 없는 설정이 늘 사전에 차단된다고 보장할 수 있을까? (답: 11절)</p></div></section></div>; }
