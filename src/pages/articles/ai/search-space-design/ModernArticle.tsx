import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { SearchSpaceDesignViz } from "../hyperparameter-tuning/viz/ModernHpoViz";
import ScaleShareViz from "./viz/ScaleShareViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SSD_OVERVIEW, SSD_INSIDE, SSD_WHY, SSD_TERMS, SSD_SCALE, SSD_GATE, SSD_PAPER, SSD_VERSION, SSD_BOUND } from "./viz/sectionHeads.shorts";
export default function Article() { return <div className="space-y-16"><section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 범위가 같아도 무엇을 자주 뽑느냐는 다르다</h2><ShortExplainer spec={SSD_OVERVIEW} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>"학습률을 작은 수부터 큰 수까지 시험하겠다"는 말만으로는 실험이 정해지지 않는다. 큰 값 근처만 잔뜩 시험할 수도 있고, 자릿수마다 비슷한 횟수로 시험할 수도 있다.</p><p>그래서 양수 하나를 뽑는 규칙부터 시작한다. 거기에 학습 방법에 따라 생기는 선택 항목과 메모리 조건을 붙여 가면, 실제로 돌릴 수 있는 후보를 제안하는 과정이 된다.</p></div><p className="font-semibold">어떤 설정을 뽑을 수 있는지 세 가지 질문으로 확인해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>1e−5와 1e−1 사이를 로그 좌표에서 재면 중간값이 1e−3일까?</li><li>예상 메모리가 18GB인 후보는 20GB 상한을 넘기지 않고, 22GB인 후보는 떨어질까?</li><li>SGD에서만 쓰는 momentum을 모든 optimizer 분기에 0으로 채워 넣어도 조건부 공간과 같은 뜻일까?</li></ol><p>답은 <strong>예, 예, 아니요</strong>다. 값의 좌표, 켜진 분기, 자원 제약을 함께 적어 두어야 실제로 제안된 후보가 어떤 분포에서 나왔는지 읽을 수 있다.</p><ContentBoundary article="search-space-design" /></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 값의 모양, 뽑는 비중, 필요한 항목</h2><SearchSpaceDesignViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>정수인지 실수인지 선택 항목인지부터 정한다. 그다음 범위 안에서 어느 쪽을 얼마나 뽑을지 정하고, 상위 선택에 따라 필요한 하위 값만 만든 뒤, 서로 맞는 조합인지와 자원 한도를 검사한다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>값의 종류와 단위를 정한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>어느 크기를 얼마나 자주 뽑을지 정한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>선택한 방법에 필요한 항목만 만든다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>조합과 예상 자원을 검사한다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 같은 가운데가 0.001과 0.050005로 갈린다</h2><ScaleShareViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            학습률 범위를 0.00001부터 0.1까지로 놓자. 두 끝을 그냥 평균 내면 0.050005다. 그런데 10배씩 커지는 구간 네 개를 똑같은 비중으로 보고 가운데를
            고르면 0.001이 된다. 두 값 모두 범위 안에 있지만 시험을 나눠 주는 방식이 다르다. (가정)
          </p><p>
            같은 규칙으로 만든 후보 P는 SGD에 momentum 0.9를 쓰고 예상 메모리가 18GB다. 후보 Q의 예상은 22GB다. 허용 상한이 20GB라면 P는 사전 검사를
            통과하고 Q는 빠진다. 이 예상값은 실제로 잰 값이 아니다. (가정)
          </p></div></section>

<section id="inside-space" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 숫자 하나에도 형태, 범위, 비중, 조건</h2><ShortExplainer spec={SSD_INSIDE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>학습률은 양의 실수, 깊이는 정수, 학습 방법은 정해진 목록 가운데 하나라고 적는다. 깊이를 실수로 뽑아 그냥 반올림하면 끝값이 뽑힐 확률이 달라질 수 있어서 정수를 만드는 규칙을 따로 둔다.</p><p>
            SGD를 골랐을 때만 momentum을 만들기로 했다면 다른 분기에는 그 항목이 아예 없다. 없는 값을 0으로 채우면 momentum을 실제로 0으로 고른 경우와 구별하기
            어려워진다. (가정)
          </p></div></section>

<section id="why-scale" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 조합을 마구 늘리면 같은 예산이 다른 곳으로 간다</h2><ShortExplainer spec={SSD_WHY} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            그냥 균등하게 뽑으면 0.01~0.1 구간의 길이가 0.00001~0.0001 구간보다 1,000배 길어서, 큰 값 쪽에 그만큼 더 많은 추첨 몫이 돌아간다. 곱셈 비율로
            비교하고 싶었던 것이라면 이 차이가 의도한 것인지 확인해야 한다. (가정)
          </p><p>쓰이지 않는 선택 항목까지 모든 분기에 붙이면, 실제 실행은 똑같은데 설정 기록만 다른 후보가 생긴다. 범위를 넓히거나 무효 조합을 늘리면 좋은 후보에 돌아갈 몫도 달라진다. 범위를 넓게 잡았다고 좋은 탐색이 보장되지는 않는다.</p></div></section>

<section id="space-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 형태, 좌표, 존재 조건에 이름 붙이기</h2><ShortExplainer spec={SSD_TERMS} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>값이 정수인지 실수인지 목록인지가 type이다. 곱셈 비율을 고르게 보려고 로그 좌표를 쓰면 log scale이고, 상위 선택에 따라 하위 값을 여는 규칙이 conditional space다.</p></div><TermBreakdown title="역할부터 알고 이름 붙이기" items={[{"term": "Log-uniform", "description": "로그 좌표에서 길이가 같은 구간에 같은 확률을 주는 분포.", "boundary": "로그 축을 쓰는 탐색기라고 해서 모두 균등하게 뽑는 것은 아니다."}, {"term": "Hard constraint", "description": "반드시 지켜야 하는 조합·자원 규칙.", "boundary": "예상 메모리로 통과하는 것과 실제 실행 중에 한도를 지키는 것은 다른 일이다."}, {"term": "Search-space revision", "description": "값의 형태·범위·분기·제약을 고정한 개정 번호.", "boundary": "범위를 바꾸면 이전 후보들이 어떤 분포에서 나왔는지도 함께 적는다."}]} /></section>

<section id="scale" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. 로그 좌표의 가운데를 원래 크기로 되돌리기</h2><ShortExplainer spec={SSD_SCALE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            10을 밑으로 잡으면 두 끝의 좌표는 −5와 −1이다. 상대 위치 u=0.5를 넣으면 −5+0.5×4=−3이고, 원래 단위로 되돌린 값은 10⁻³=0.001이다. 자연로그와 exp를
            써도 같은 값이 나온다. (가정)
          </p><p>
            네 자릿수 구간은 로그 길이가 모두 같아서 균등하게 뽑으면 각각 25%다. 다만 범위가 양수이고 로그 좌표에서 균등하게 뽑는다는 가정에 기댄 계산이다. 0과 음수에는 같은 로그 변환을
            그대로 쓸 수 없다.
          </p></div><ExplainedFormula
          question="a와 b 사이의 자릿수마다 같은 추첨 몫을 주려면 어떻게 할까?"
          idea={
            <p>
              0과 1 사이에서 위치를 뽑아 log a와 log b 사이로 옮긴 다음, exp로 원래
              단위에 되돌린다.
            </p>
          }
          formula={String.raw`u\sim U(0,1),\quad \lambda=\exp(\log a+u(\log b-\log a))`}
          annotatedFormula={String.raw`\begin{aligned}u&\sim\underbrace{\operatorname{Uniform}(0,1)}_{\text{log interval 안의 위치를 고르게 선택}}\\z&=\underbrace{\log a+u(\log b-\log a)}_{\substack{\text{unit interval을}\text{log a부터 log b까지 이동·확대}}}\\\lambda&=\underbrace{\exp(z)}_{\text{log 좌표를 원래 parameter 단위로 복원}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}u\sim\underbrace{\operatorname{Uniform}(0,1)}_{\substack{\text{log interval 안의}\\[2pt]\text{위치를 고르게 선택}}}\\[9pt]z=\underbrace{\log a+u(\log b-\log a)}_{\substack{\text{unit interval을}\\[2pt]\text{log a부터 log b까지 이동·확대}}}\\[9pt]\lambda=\underbrace{\exp(z)}_{\substack{\text{log 좌표를 원래}\\[2pt]\text{parameter 단위로 복원}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{Uniform}(0,1)`,
              annotation: ["0과 1 사이의 위치를", "같은 확률로 선택"],
            },
            {
              expression: String.raw`\log a+u(\log b-\log a)`,
              annotation: [
                "log 범위의 폭을 u만큼 이동해",
                "두 bounds 사이 log 좌표 생성",
              ],
            },
            {
              expression: String.raw`\exp(z)`,
              annotation: [
                "log 좌표에 지수함수를 적용해",
                "원래 크기의 parameter로 복원",
              ],
            },
          ]}
          terms={[
            {
              symbol: "a, b",
              name: "Positive bounds",
              description: "0보다 큰 lower·upper bound.",
            },
            {
              symbol: "u",
              name: "Uniform position",
              description: "log 구간 안에서의 상대 위치.",
            },
            {
              symbol: "z",
              name: "Log coordinate",
              description: "추첨에 쓰는 log 공간의 값.",
            },
            {
              symbol: String.raw`\lambda`,
              name: "Sampled parameter",
              description: "원래 단위로 되돌린 configuration 값.",
            },
          ]}
          assumptions={[
            "0<a<b이고 log 좌표에서 균등하게 뽑는 sampler를 가정한다. log=True를 쓴 적응형 제안이 모두 균등한 것은 아니다.",
            "multiplicative scale이 domain에 자연스럽게 맞는다.",
            "framework의 끝점 처리와 양자화 방식은 version과 함께 적는다.",
          ]}
          interpretation="a=1e-5, b=1e-1이면 1e-5~1e-4와 1e-2~1e-1은 log 길이가 같으므로 똑같이 25% 확률을 갖는다."
        /></section>

<section id="conditional-space" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 켜진 분기와 예상 메모리를 둘 다 통과해야 한다</h2><ShortExplainer spec={SSD_GATE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            P는 SGD에 필요한 momentum이 있으니 분기 검사가 1이고, 18≤20이므로 자원 검사도 1이다. 둘을 곱하면 1이 남는다. Q는 분기 구성이 맞더라도 22≤20이 거짓이라서
            1×0=0이 되어 빠진다. (가정)
          </p><p>AdamW를 고르는 분기라면 이 예에서는 beta 값처럼 그 방법이 실제로 쓰는 항목만 만든다. 라이브러리가 받는 인자 전체와 이번 탐색에서 바꾸는 인자는 다를 수 있으니 실제 실행 설정도 따로 보관한다.</p></div><ExplainedFormula
          question="분기 조건과 메모리 한도를 모두 만족하는 후보 집합은 어떻게 만들까?"
          idea={
            <p>
              전체 configuration 가운데 parent-child 의미가 맞고 예상
              자원이 hard bound 이하인 후보만 feasible set에 남긴다.
            </p>
          }
          formula={String.raw`\Lambda_{\rm feasible}=\{\lambda\in\Lambda:c_{\rm branch}(\lambda)=1,\ \widehat m(\lambda)\le M_{\max}\}`}
          annotatedFormula={String.raw`\begin{aligned}b_\lambda&=\underbrace{\mathbf1[c_\lambda=1]}_{\text{branch 의미 통과}}\\r_\lambda&=\underbrace{\mathbf1[\widehat m_\lambda\le M_{\max}]}_{\text{memory 한도 통과}}\\q_\lambda&=\underbrace{b_\lambda r_\lambda}_{\text{두 gate를 AND로 결합}}\\\Lambda_F&=\underbrace{\{\lambda:q_\lambda=1\}}_{\text{예상 제약을 통과한 후보 집합}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\mathbf1[c_{\rm branch}(\lambda)=1]`,
              annotation: [
                "configuration의 branch 의미를 검사해",
                "유효하면 binary gate 1 생성",
              ],
            },
            {
              expression: String.raw`\mathbf1[\widehat m(\lambda)\le M_{\max}]`,
              annotation: [
                "resource estimate를 hard limit과 비교해",
                "예상 자원 gate 생성",
              ],
            },
            {
              expression: String.raw`b(\lambda)r(\lambda)`,
              annotation: [
                "두 binary gates를 곱해",
                "모든 조건을 통과한 경우만 1 유지",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`c_{\rm branch}`,
              name: "Branch rule",
              description: "parent-child parameter 조합이 의미상 유효한지 가린다.",
            },
            {
              symbol: String.raw`\widehat m`,
              name: "Resource estimate",
              description: "configuration의 예상 peak memory.",
            },
            {
              symbol: String.raw`M_{\max}`,
              name: "Hard memory limit",
              description: "headroom까지 넣어 미리 정한 허용 상한.",
            },
            {
              symbol: String.raw`\Lambda_{\rm feasible}`,
              name: "Feasible space",
              description: "모든 hard gate를 통과한 후보 집합.",
            },
          ]}
          assumptions={[
            "estimator와 실제 peak 사이의 오차를 감안한 headroom이 있다.",
            "hard constraint와 선호 objective를 구분한다.",
            "constraint revision은 study history에 적는다.","예상값이 통과했다고 실제 peak가 한도 안이라는 증명은 아니다. 런타임 제약도 따로 검사한다.",
          ]}
          interpretation="예상 22GB인 후보에 20GB 상한을 걸면 제안 전에 빠진다. 예상은 18GB였는데 실제로 OOM이 났다면 그 attempt는 FAIL 증거다."
        /></section>

<section id="paper-optuna-space" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 공식 예제의 범위와 로그 옵션 가려 읽기</h2><ShortExplainer spec={SSD_PAPER} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            Optuna 4.5.0의 Pythonic Search Space 예제는 실수 범위와 log 옵션을 호출 하나에 함께 적는다. 아래는 공식 원문 한 줄인데, 상한이 이 글의 0.1과
            달리 0.01이다.
          </p></div><div id="source-space-log" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 4.5.0 — Pythonic Search Space, floating point parameter (log)" citeKey={1} href="https://optuna.readthedocs.io/en/v4.5.0/tutorial/10_key_features/002_configurations.html"><q><code>learning_rate = trial.suggest_float("learning_rate", 1e-5, 1e-2, log=True)</code></q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            원문의 범위에는 자릿수 구간이 세 개 있어서, 균등 로그 추첨이라면 구간마다 1/3이다. 이 글의 네 구간 사례를 넣으려면 high를 1e-1로 바꾼 별도 설정이 필요하고 그때는 각
            1/4이 된다. 공식 예제와 고친 설정을 같은 원문이라며 섞지 않는다. (가정)
          </p></div></div><div id="source-space-random" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 4.5.0 — RandomSampler" citeKey={1} href="https://optuna.readthedocs.io/en/v4.5.0/reference/samplers/generated/optuna.samplers.RandomSampler.html"><q>Sampler using random sampling.</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            25% 계산을 재현하려면 RandomSampler처럼 무작위로 뽑는 방법까지 지정해야 한다. TPE는 앞 관측에 따라 같은 로그 공간 안에서도 제안 비중을 바꾸므로 log=True
            하나로 25%가 보장되지 않는다.
          </p></div></div></section>

<section id="versioning" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 코드의 분기는 필요한 항목만 만든다</h2><ShortExplainer spec={SSD_VERSION} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 공식 예제는 SVC를 고른 가지에서만 svc_c를 제안한다. SGD일 때만 momentum을 여는 앞 사례는 이 조건부 구조를 가져다 쓴 별도의 설계다.</p></div><div id="source-space-branch" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 4.5.0 — Pythonic Search Space, Branches" citeKey={1} href="https://optuna.readthedocs.io/en/v4.5.0/tutorial/10_key_features/002_configurations.html"><q><code>if classifier_name == "SVC":<br />&nbsp;&nbsp;&nbsp;&nbsp;svc_c = trial.suggest_float("svc_c", 1e-10, 1e10, log=True)</code></q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>classifier_name이 SVC면 이 호출을 지나고 RandomForest면 지나지 않는다. 우리 P의 SGD 선택도 같은 방식으로 momentum 항목을 열고 다른 분기에서는 만들지 않는다. 분기 이름과 수치는 서로 다른 사례이며, 원문 코드를 고쳐서 인용한 것이 아니다.</p></div></div><div id="paper-optuna-design" className="mt-8 scroll-mt-20"><CitationBlock source="Optuna 2019 — Abstract" citeKey={1} href="https://arxiv.org/abs/1907.10902"><q>define-by-run</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>실행 코드의 조건에 따라 탐색 공간을 정의하는 설계를 말한다. 상한 값이 자꾸 뽑혀 공간을 넓히고 싶다면 실패 분포와 작은 사전 실험을 먼저 확인하고, 새 개정 번호·범위·제안 방법을 남긴다.</p></div></div></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 사전 검사와 실제 실행의 어긋남도 결과다</h2><ShortExplainer spec={SSD_BOUND} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            P의 예상이 18GB였는데 실제로 21GB를 썼다면, 예측 오차 때문에 실행이 실패할 수 있다. 이 실행은 지우지도, 아무 나쁜 성능 점수로 바꾸지도 말고 실제 측정값과 실패 상태를
            남긴다. 여유분과 실행 중 제한도 따로 설계한다. (가정)
          </p><p>무효 후보를 버리고 다시 뽑으면 최종 분포는 "제약을 통과했다"는 조건이 붙은 분포가 된다. 분기마다 탈락률이 다르면 분기 비중도 달라질 수 있으니 원래의 추첨 비중과 실제로 평가한 후보의 비중을 구별한다.</p></div></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. 좌표, 추첨법, 실행 가능성을 가려냈을까</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>1e-5~1e-1에서 로그 좌표의 가운데를 고르면 학습률은 얼마가 될까? (답: 7절)</p><p>
            log=True를 쓴 TPE도 네 자릿수 구간을 늘 25%씩 제안할까? (답: 9절)
          </p><p>
            예상 18GB로 통과했는데 실제 21GB에서 실패한 후보는 어떻게 적을까? (답: 11절)
          </p></div></section></div>; }
