import ShortExplainer from "@/components/viz/ShortExplainer";
import { MOH_OVERVIEW, MOH_BOX, MOH_ROLE, MOH_NAMES, MOH_DOM, MOH_DOC, MOH_REPEAT, MOH_RECORD, MOH_QUIZ } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ParetoSelectionViz } from "../hyperparameter-tuning/viz/ModernHpoViz";
import CandidateScreenViz from "./viz/CandidateScreenViz";
import ToleranceCycleViz from "./viz/ToleranceCycleViz";
import UnitSumViz from "./viz/UnitSumViz";
export default function Article() { return <div className="space-y-16"><section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 정확도·속도·메모리 사이에서 남기는 선택 이유</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_OVERVIEW} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>손실이 가장 낮은 모델이 너무 느리거나 장치에 아예 들어가지 않을 수 있고, 반대로 빠르지만 오차가 큰 모델도 있다. 서로 다른 숫자를 한 점수로 더하기 전에, 어떤 후보를 쓸 수 있고 무엇을 더 무겁게 볼지부터 정해야 한다.</p><p>네 후보를 실제 한도로 거른 다음 모든 면에서 뒤지는 후보를 빼 보자. 마지막에 남는 두 후보 가운데 무엇을 고를지는 사용 목적에 따라 따로 정해진다.</p></div><p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>메모리 한도가 16GB라면 18GB인 D는 손실이 가장 낮아도 제외될까?</li><li>A=(0.20,10,4)는 B=(0.22,12,5)를 모든 축에서 지배할까?</li><li>A는 손실과 메모리가 더 좋은 C=(0.18,15,3)도 지배할까?</li></ol><p>답은 <strong>예, 예, 아니요</strong>다. 필수 한도를 먼저 걸고, 남은 후보의 Pareto 관계와 실제 사용 목적은 따로 놓고 골라야 한다.</p><p>아래 그림은 이 순서를 일반적인 일곱 후보로 보여 준다. 그림의 A~G는 이 글의 A~D 후보와 다른 별개의 예시다.</p><ParetoSelectionViz /><ContentBoundary article="multi-objective-hpo" /></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 필수 한도 다음에, 서로 나은 점이 있는 후보</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_BOX} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>모든 후보를 같은 조건으로 측정하고 필수 한도를 어긴 후보부터 뺀다. 그다음 어떤 후보에 견줘 모든 목표가 나쁘거나 같으면서 하나는 더 나쁜 후보를 제외하고, 남은 후보를 반복 측정과 미리 정한 선택 기준으로 검토한다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>단위와 측정 조건을 고정한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>필수 자원·운영 한도를 적용한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>모든 면에서 뒤지는 후보를 제외한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>남은 상충 관계에서 선택 이유를 남긴다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. D는 메모리에서 탈락, A와 C는 남는다</h2><CandidateScreenViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>후보의 값은 손실·지연·메모리 순서로 적는다. A는(0.20,10ms,4GB), B는(0.22,12ms,5GB), C는(0.18,15ms,3GB), D는(0.16,9ms,18GB)라고 하자. 셋 다 작을수록 좋고 측정 조건은 같다. (가정)</p><p>
            메모리 16GB 이하와 지연 100ms 이하를 필수로 정하면 D는 메모리 때문에 빠진다. A는 B보다 세 값이 모두 작다. C는 A보다 손실과 메모리가 좋지만
            지연이 길어서 A와 C가 함께 남는다. (가정)
          </p></div></section>

<section id="inside-objectives" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 목표값, 허용 여부, 선호는 서로 다른 칸</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_ROLE} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>측정값마다 단위와 방향을 적는다. 이번 예의 손실·지연·메모리는 모두 작게 만들지만 처리량처럼 클수록 좋은 지표도 있으니, 비교하기 전에 방향부터 맞춘다.</p><p>16GB라는 한도와 메모리를 적게 쓰길 바라는 선호는 역할이 다르다. 한도는 그 후보를 쓸 수 있는지를 정하고, 목표값은 쓸 수 있는 후보끼리의 차이를 보여 준다. 다른 축의 숫자가 좋다고 필수 위반을 상쇄해 주지 않는다.</p></div></section>

<section id="why-separate" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 0.18 + 15 + 3, 단위가 순위를 바꾸는 합</h2><UnitSumViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            손실, 밀리초, 기가바이트를 근거 없이 더하면 단위만 바꿔도 순위가 달라질 수 있다. 지연 15ms를 0.015초로 적기만 해도 실제 모델은 그대로인데 합산 숫자는 크게
            바뀐다. (가정)
          </p><p>가중 합을 쓰려면 단위와 척도, 무엇을 얼마와 맞바꿀 수 있는지에 대한 근거부터 정해야 한다. 그 전까지 목표를 나란히 보관해 두면 한 축이 좋아지는 대신 다른 축에서 무엇을 내놓는지 확인할 수 있다.</p></div></section>

<section id="pareto-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 목표, 지배, 남은 경계의 이름</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_NAMES} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>작게 또는 크게 만들려는 평가량이 objective다. 모든 목표에서 나쁘지 않으면서 적어도 하나에서 더 좋은 관계를 dominance, 다른 후보에 지배되지 않는 후보들의 집합을 Pareto frontier라고 부른다.</p></div><TermBreakdown title="역할을 알고 나서 붙이는 이름" items={[{"term": "Hard constraint", "description": "위반하면 사용할 수 없는 사전 조건이다.", "boundary": "이번 16GB와 100ms 조건은 선호 가중치가 아니다."}, {"term": "Trade-off", "description": "한 목표를 개선하는 대신 다른 목표를 악화시키는 상충 관계다.", "boundary": "A와 C처럼 둘 다 남는 이유이며 자동 우승자를 뜻하지 않는다."}, {"term": "선택 기록","description": "측정 조건과 최종 선택의 기준·결과를 연결한 기록이다.", "boundary": "후보 경계와 제품의 선택 정책을 따로 보존한다."}]} /></section>

<section id="dominance" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. A와 B를 축마다 비교</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_DOM} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            A와 B를 견주면 0.20≤0.22, 10≤12, 4≤5가 모두 성립하고 엄격히 작은 축도 있으니 A가 B를 지배한다. A와 C에서는 10≤15는 맞아도 0.20≤0.18이
            거짓이라 A가 C를 지배하지 않는다. (가정)
          </p><p>
            C 역시 15≤10을 만족하지 않으니 A를 지배하지 않는다. 값이 완전히 같은 두 후보는 엄격히 작은 축이 없어 서로를 지배하지 않는다. 아래 식은 오차 허용폭을 넣지 않은
            표준 정의다.
          </p></div><ExplainedFormula
          question="Minimize 목표에서 configuration a가 b를 지배한다는 말은 무슨 뜻일까?"
          idea={
            <p>
              a는 모든 목표에서 b보다 크지 않고 적어도 한 목표에서는 엄격히 작아야 한다. 한 축이라도 나쁘면 둘은 trade-off 관계다.
            </p>
          }
          formula={String.raw`a\prec b\iff(\forall k, f_k(a)\le f_k(b))\land(\exists j,f_j(a)<f_j(b))`}
          annotatedFormula={String.raw`\begin{aligned}g_k&=\underbrace{\mathbf1[f_k(a)\le f_k(b)]}_{\text{k축에서 나쁘지 않음}}\\s_k&=\underbrace{\mathbf1[f_k(a)<f_k(b)]}_{\text{k축에서 엄격히 작음}}\\G&=\underbrace{\prod_kg_k}_{\text{모든 축을 AND로 결합}}\\S&=\underbrace{\sum_ks_k}_{\text{엄격히 작은 축의 수}}\\a\prec b&\iff\underbrace{(G=1)\land(S\ge1)}_{\text{dominance 판정}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}g_k=\underbrace{\mathbf1[f_k(a)\le f_k(b)]}_{\text{k축에서 나쁘지 않음}}\\[9pt]s_k=\underbrace{\mathbf1[f_k(a)<f_k(b)]}_{\text{k축에서 엄격히 작음}}\\[9pt]G=\underbrace{\prod_kg_k}_{\text{모든 축을 AND로 결합}}\\[9pt]S=\underbrace{\sum_ks_k}_{\text{엄격히 작은 축의 수}}\\[9pt]a\prec b\\[8pt]\iff\underbrace{(G=1)\land(S\ge1)}_{\text{dominance 판정}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`f_k(a)\le f_k(b)`,
              annotation: [
                "같은 방향인 두 후보의 k번째 값을 비교해",
                "a가 더 크지 않은지 판정",
              ],
            },
            {
              expression: String.raw`\prod_kg_k(a,b)`,
              annotation: [
                "모든 binary gates를 곱해",
                "모든 objectives 통과를 AND로 결합",
              ],
            },
            {
              expression: String.raw`\sum_js_j(a,b)\ge1`,
              annotation: [
                "엄격히 작은 목표 수를 더해",
                "하나 이상 개선됐는지 확인",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`f_k`,
              name: "Objective k",
              description: "같은 fixture에서 측정한 minimize 방향 목표다.",
            },
            {
              symbol: String.raw`a\prec b`,
              name: "a dominates b",
              description: "b가 별도의 trade-off를 내놓지 못하는 관계다.",
            },
          ]}
          assumptions={[
            "모든 objective의 방향과 단위가 적혀 있다.",
            "Hard constraint를 먼저 통과한 후보끼리 견준다.",
            "같은 hardware·batch·measurement protocol을 쓴다.","이 식은 허용폭을 넣지 않은 표준 Pareto 지배다. 측정 불확실성과 작은 차이의 실용적 의미는 따로 검토한다.",
          ]}
          interpretation="A(.20 loss,10ms,4GB)는 B(.22,12ms,5GB)를 지배한다. C(.18,15ms,3GB)는 더 정확하지만 느려서 A와 서로 지배하지 않는다."
        /></section>

<section id="paper-multiobjective-optuna" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 공식 문서의 all과 any 검사</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_DOC} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            Optuna 4.5.0의 best_trials 문서는 다른 실행에 지배되지 않은 실행을 돌려준다고 설명한다. 값을 최소화 방향으로 맞춰 놓고, 모든 축의 이하 조건과 적어도 한
            축의 미만 조건을 함께 요구한다.
          </p></div><div id="source-pareto-all-any" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 4.5.0 — Study.best_trials" citeKey={1} href="https://optuna.readthedocs.io/en/v4.5.0/reference/generated/optuna.study.Study.html#optuna.study.Study.best_trials"><q><code>all(v0 &lt;= v1) for v0, v1 in zip(t0.values, t1.values)</code><br /><code>any(v0 &lt; v1) for v0, v1 in zip(t0.values, t1.values)</code></q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>t0에 A, t1에 B를 넣으면 이하 비교 셋과 미만 비교 셋이 모두 참이고, A와 C에서는 이하 비교 하나가 거짓이라 A가 C를 지배하지 않는다. 위의 두 줄은 실제 코드처럼 돌릴 식을 새로 쓴 것이 아니라 문서에 실린 정의 표기 두 부분의 원문 발췌다.</p></div></div><div id="source-pareto-directions" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 4.5.0 — Multi-objective optimization tutorial" citeKey={1} href="https://optuna.readthedocs.io/en/v4.5.0/tutorial/20_recipes/002_multi_objective.html"><q><code>study = optuna.create_study(directions=["minimize", "maximize"])</code></q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>공식 예제는 FLOPS, 정확도 순서로 값을 돌려주므로 첫째는 최소, 둘째는 최대다. 우리 사례의 손실·지연·메모리는 모두 최소화해야 해서, 이 원문 줄을 그대로 쓰면 목표의 개수와 방향부터 다른 문제가 된다.</p></div></div></section>

<section id="uncertainty" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 열 번 중 여섯 번은 관측 0.6</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_REPEAT} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            A와 B를 같은 절차로 열 번 반복해 재었더니 A가 지배한 것은 여섯 번뿐이었다고 하자. 지배 여부를 1 또는 0으로 적어 더하면 6, 반복 수로 나누면 0.6이다. 한 번의 작은
            차이만으로 후보를 영영 버릴 근거가 충분한지는 다시 확인한다. (가정)
          </p><p>
            학습 seed에서 오는 변동과 시스템 부하에서 오는 변동은 원인이 다르다. 같은 입력·장치·배치·계측 경계를 고정하고 어느 조건을 반복했는지 적어 둔다. 열 번에서 얻은 비율이 앞으로도 정확히
            60%라는 뜻은 아니다.
          </p></div><ExplainedFormula
          question="반복 측정에서 a가 b를 안정적으로 지배하는 비율은 어떻게 볼까?"
          idea={
            <p>
              repeat마다 앞서 정의한 표준 dominance가 성립하면 1을 적고, 전체 repeat의 평균을 낸다.
            </p>
          }
          formula={String.raw`\widehat\pi_{a\prec b}=R^{-1}\sum_{r=1}^{R}\mathbf1[a\prec_r b]`}
          annotatedFormula={String.raw`\begin{aligned}d_r&=\underbrace{\mathbf1[a\prec_r b]}_{\text{repeat r의 dominance}}\\N_d&=\underbrace{\sum_{r=1}^{R}d_r}_{\text{dominance 유지 횟수}}\\\widehat\pi_d&=\underbrace{\frac{N_d}{R}}_{\text{전체 repeat 중 유지 비율}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\mathbf1[a\prec_r b]`,
              annotation: [
                "repeat별 multi-objective 결과를 dominance rule로 검사해",
                "binary outcome 생성",
              ],
            },
            {
              expression: String.raw`\sum_rd_r`,
              annotation: ["repeat별 dominance 사건을 더해", "유지 횟수 계산"],
            },
            {
              expression: String.raw`N_{a\prec b}/R`,
              annotation: [
                "유지 횟수를 전체 repeats로 나눠",
                "stability proportion 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "R",
              name: "Repeated evaluations",
              description: "Seed 또는 measurement round 수다.",
            },
            {
              symbol: String.raw`d_r`,
              name: "Repeat dominance",
              description: "r번째 측정에서 dominance가 성립했는지 나타낸다.",
            },
            {
              symbol: String.raw`\widehat\pi`,
              name: "Dominance stability",
              description: "측정 반복에서 관계가 유지된 비율이다.",
            },
          ]}
          assumptions={[
            "Repeat마다 같은 evaluation protocol을 쓴다.",
            "Seed variation과 systems noise는 구분해 기록한다.",
            "작은 R에서 나온 비율을 확정된 probability처럼 해석하지 않는다.","R>0이고 반복마다 같은 지배 규칙을 쓴다. 반복들이 독립인지는 이 기술 비율만으로 판단하지 않는다.",
          ]}
          interpretation="10회 중 6회만 A가 B를 지배한다면 frontier에서 B를 바로 지우기보다 두 후보의 uncertainty와 slice trade-off를 더 확인한다."
        /></section>

<section id="tolerance-boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 허용폭을 넣은 비교에서 생기는 순환</h2><ToleranceCycleViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            작은 차이를 눈감는 실용적 비교는 표준 지배와 섞지 않는다. 예를 들어 모든 축에서 a≤b+1이고, 적어도 한 축에서 a가 b보다 1을 초과해 작으면 좋다고 부르는 별도 규칙을 생각해
            보자. (가정)
          </p><p>
            같은 단위의 세 목표에 X=(0,1,2), Y=(2,0,1), Z=(1,2,0)을 놓으면, 이 완화 규칙에서는 X가 Y보다 좋고 Y가 Z보다 좋으며 Z가 다시 X보다 좋다.
            비교마다 나쁜 축은 1까지 허용되고 좋은 축은 2만큼 좋아지기 때문이다. 그렇다고 세 후보를 모두 지워 버리면 안 된다. (가정)
          </p><p>허용폭에 관한 판단은 반복 분포와 후보 쌍의 근거를 들어 따로 보고한다. 표준 지배식처럼 순서 관계가 선다고 가정하지 않고, 어떤 근사 경계를 쓰는지 별도 규칙으로 명시한다.</p></div></section>

<section id="selection-receipt" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. A냐 C냐, 고른 이유는 따로</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_RECORD} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            제품 정책을 미리 “80ms 안에서 손실이 가장 작은 후보”로 정했다고 하자. A와 C가 모두 통과하므로 0.18인 C를 고른다. 빠른 응답이 우선인 정책이었다면 선택이
            달라질 수 있다. 경계가 제품의 선호까지 대신 정해 주지는 않는다. (가정)
          </p><p>기록에는 목표의 방향·단위·필수 한도, 측정 장치와 입력, 반복 결과, 정확한 경계의 버전, 최종 선택 기준, 되돌릴 후보를 남긴다. 선택에 쓴 자료와 독립 평가의 역할도 구별한다.</p></div></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. 우열과 선택, 나누어 보았을까?</h2><div className="not-prose my-8"><ShortExplainer spec={MOH_QUIZ} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>A가 B를 지배해도 C까지 지배하지 못하게 만드는 축은 무엇일까? (답: 7절)</p><p>
            허용폭 1의 비교에서 X→Y→Z→X가 되면 세 후보를 전부 지워도 될까? (답: 10절)
          </p><p>80ms 안에서 손실이 가장 작은 후보를 고르는 사전 정책이라면 A와 C 가운데 어느 쪽일까? (답: 11절)</p></div></section></div>; }
