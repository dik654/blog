import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ProgressCoordinateViz } from "../experiment-tracking/viz/ModernExperimentViz";
import AxisChoiceViz from "./viz/AxisChoiceViz";
import ToleranceWindowViz from "./viz/ToleranceWindowViz";
import RestartBranchViz from "./viz/RestartBranchViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LC_OVERVIEW, LC_CONTRACT, LC_CASE, LC_OBSERVE, LC_COORD, LC_WANDB, LC_RECEIPT } from "./viz/sectionHeads.shorts";
export default function Article() { return <div className="space-y-16"><section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 곡선 높이를 보기 전에 가로축부터 본다</h2><ShortExplainer spec={LC_OVERVIEW} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            두 학습 실행의 손실을 견주려고 그래프를 열었다고 해 보자. 둘 다 100번째 점이라고 해서 같은 양을 학습한 것은 아니다. 기록을 남긴 횟수, 실제로 모델을 바꾼 횟수, 처리한
            자료의 양은 서로 다를 수 있다.
          </p><p>
            두 실행을 100만토큰 근처에 맞춰 견주되, 실제 관측 위치가 목표에서 얼마나 떨어졌는지까지 남겨 더 낮은 손실을 같은 학습량에서의 성능인 것처럼 부풀리지 않으려 한다.
          </p></div></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 값에 진행 좌표를 붙이고 가까운 관측끼리 짝짓기</h2><ShortExplainer spec={LC_CONTRACT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>모델을 갱신한 횟수, 처리한 양, 흐른 시간을 따로 적는다. 평가값에는 그 좌표와 계산법을 붙인 다음, 정해 둔 목표량 근처의 관측을 고른다. 마지막으로 평가 자료와 모델 상태가 맞는지 확인한다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>진행 좌표를 따로 센다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>관측값과 평가 정의를 붙인다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>같은 목표량 근처를 고른다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>실제 위치 차이와 실행 근거를 보고한다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 100만토큰까지 갱신은 1000회와 250회</h2><ShortExplainer spec={LC_CASE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            A는 한 번 갱신할 때 1,000토큰, B는 4,000토큰을 처리한다고 하자. 100만 토큰에 닿으려면 각각 1,000회와 250회가 든다. 여기서 토큰은 정해 둔 규칙으로 센 실제
            학습 토큰이고, 갱신마다 그 양이 일정하다고 가정한다. (가정)
          </p><p>
            그런데 정확히 100만에서 적은 값은 없었다. A는 102만토큰·1,020회·120초에서 손실 0.42를, B는 98만토큰·245회·150초에서 0.39를 남겼다.
            목표에서 3만토큰까지는 차이를 허용하기로 미리 정해 두었다. 둘 다 2만씩 떨어져 있어 비교 후보는 되지만 똑같은 위치는 아니다. (가정)
          </p></div></section>

<section id="inside-observation" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 점 하나에도 진행, 평가, 실행의 정체를 붙인다</h2><ShortExplainer spec={LC_OBSERVE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>점마다 모델 상태의 식별자, 갱신 수, 처리 토큰, 흐른 시간을 적고, 평가 자료의 버전과 어떤 행을 넣었는지, 손실을 어떻게 평균했는지도 이어 둔다. loss라는 이름이 같다고 같은 계산이라고 넘겨짚지 않는다.</p><p>시간에는 학습만 셌는지, 평가와 저장·복구까지 넣었는지 적는다. 작은 묶음을 여러 번 누적한 뒤 한 번 갱신했다면 기록을 호출한 횟수, 작은 묶음의 수, 실제 갱신 수가 저마다 다르다.</p></div></section>

<section id="why-axes" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 갱신 번호나 진행률이 같아도 자원량은 다르다</h2><AxisChoiceViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            갱신 250회 시점에 A는 25만토큰, B는 100만토큰을 봤다. 같은 번호끼리 견주면 본 자료의 양이 4배 다른 효과가 섞여 든다. 가로축을 토큰으로 바꾸면 적어도 이 차이는
            드러난다. (가정)
          </p><p>
            전체 예산이 200만토큰과 2,000만토큰이라면 진행률 0.5는 각각 100만과 1,000만토큰이다. 진행률을 똑같이 그렸다고 같은 자원을 쓴 것이 아니므로 원래의 양과 예산을 함께
            남긴다. (가정)
          </p></div></section>

<section id="curve-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 값, 갱신 수, 처리량은 따로 부른다</h2><ProgressCoordinateViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>평가에서 얻은 수가 metric value이고, 실제로 가중치를 갱신한 횟수가 optimizer update다. 지금까지 써 버린 표본이나 토큰의 양은 processed units라고 한다.</p><p>기록 도구가 step이라 부르는 가로축은 사실 기록 호출(logging call) 횟수일 수 있다. 위 그림이 그 step을 갱신 수·처리 토큰·시간 세 값으로 갈라 적는 과정이었다.</p></div><TermBreakdown title="역할부터 알고 이름 붙이기" items={[{"term": "Wall time", "description": "정한 시작점부터 흐른 실제 시간.", "boundary": "장치·입출력·평가 시간이 다르면 학습 품질과 속도는 따로 읽는다."}, {"term": "Metric definition", "description": "자료 범위, 집계 방식과 방향을 고정한 평가 정의.", "boundary": "이름이 같은 점수라도 가중치나 분모가 다르면 비교 조건이 다르다."}, {"term": "Aligned observation", "description": "목표 자원량 근처에서 정한 규칙으로 고른 관측.", "boundary": "가깝다는 이유만으로 정확히 같은 양에서 쟀다고 쓰지 않는다."}, {"term": "Attempt", "description": "복구와 재시도를 구별하는 실제 실행 기록.", "boundary": "원래 곡선을 지우고 새 경로로 덮어쓰지 않는다."}]} /></section>

<section id="progress-coordinate" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. 모델 진척, 소비량, 시간의 세 좌표</h2><ShortExplainer spec={LC_COORD} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            두 실행의 목표 예산을 200만토큰으로 두자. A는 102만/200만=0.51, B는 98만/200만=0.49다. 진행률은 곡선을 읽을 때 돕는 값일 뿐 실제 토큰 수를
            대신하지 않는다. (가정)
          </p><p>
            A의 관측(1,020회, 102만토큰, 120초)에는 0.42를, B의 관측(245회, 98만토큰, 150초)에는 0.39를 붙인다. 손실 차이는 0.03이지만 시간과 위치의 차이도
            함께 남겨야 한다. (가정)
          </p></div><ExplainedFormula
          question="logger와 batch 설정이 달라도 metric 관측의 위치를 잃지 않으려면 무엇을 적어야 할까?"
          idea={
            <p>
              관측값에 진행 좌표 세 개와 metric definition ID를 묶는다.
              update는 학습 사건, processed units는 자원량, elapsed time은
              system 속도를 보여 준다.
            </p>
          }
          formula={String.raw`\begin{aligned}p_k&=n_k/n_{\rm budget}\\c_k&=(u_k,n_k,t_k)\\r_k&=(c_k,m_k,d_m)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}p_k&=\underbrace{n_k/n_{\rm budget}}_{\text{처리량을 budget 비율로 환산}}\\c_k&=\underbrace{(u_k,n_k,t_k)}_{\text{진행 좌표를 한 묶음으로}}\\r_k&=\underbrace{c_k\oplus(m_k,d_m)}_{\text{값과 정의를 함께 보존}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`n_k/n_{\rm budget}`,
              annotation: [
                "처리량을 전체 budget으로 나눠",
                "같은 단위의 기준 예산 대비 진행률 표시",
              ],
            },
            {
              expression: String.raw`(u_k,n_k,t_k)`,
              annotation: [
                "update·처리량·시간을 함께 묶어",
                "step이라는 모호한 단일 축을 제거",
              ],
            },
            {
              expression: String.raw`(m_k,d_m)`,
              annotation: [
                "값에 metric definition을 붙여",
                "동명이지만 reducer가 다른 관측을 구분",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`u_k`,
              name: "Optimizer update",
              description:
                "k번째 관측까지 끝낸 실제 parameter update 수.",
            },
            {
              symbol: String.raw`n_k`,
              name: "Processed units",
              description: "처리한 sample·token·frame의 누적량.",
            },
            {
              symbol: String.raw`t_k`,
              name: "Elapsed time",
              description: "고정한 시작점부터 흐른 wall-clock 시간.",
            },
            {
              symbol: String.raw`m_k,d_m`,
              name: "Metric · definition",
              description:
                "관측값과, dataset slice·reducer·direction을 고정한 정의 ID.",
            },
          ]}
          assumptions={[
            "하나로 이어지는 실행 경로 안에서는 관측 순서와 좌표의 뜻을 보존한다. 같은 update에 평가가 여러 번 있을 수 있다.",
            "budget과 processed units는 같은 단위를 쓴다.",
            "복구로 과거 상태에서 다시 출발하면 실행 분기와 소비한 자원을 따로 적고, 모델 진척과 실제 누적 소비량을 섞지 않는다.","n_budget>0이고, p를 0~1로 읽으려면 0≤n_k≤n_budget이어야 한다. 예산 초과는 감추지 않는다.",
          ]}
          interpretation="예산이 200만 토큰이라면 A의 102만은 진행률 0.51, B의 98만은 0.49다. A의 갱신 1020과 B의 245, 시간 120초와 150초, 손실 0.42와 0.39는 각자의 원래 좌표와 함께 보존한다."
        /></section>

<section id="comparison-boundary" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 가장 가까운 점을 골라도 허용폭은 따져야 한다</h2><ToleranceWindowViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            A에는 90만의 0.43과 102만의 0.42가, B에는 98만의 0.39와 110만의 0.38이 있다고 하자. 100만까지의 거리가 A에서 10만·2만, B에서
            2만·10만이므로 102만과 98만을 고른다. 둘 다 허용 3만 안이고 관측 차이는 0.03이다. (가정)
          </p><p>
            두 관측의 거리가 같으면 더 이른 점을 고르기로 미리 정해 둘 수 있다. 목표에서 10만 떨어진 점밖에 없다면, 가장 가까워도 이번 허용폭을 넘으니 비교를 보류한다. 선으로
            이어 읽은 보간값은 실제 평가 결과가 아니라 덧붙인 가정이다.
          </p><p>실행 중에 정한 하드 예산을 넘은 점은 거리를 계산하기 전에 뺀다. 목표 앞뒤를 모두 허용하는 사후 분석의 규칙과, 예산 안에서 낸 성능을 묻는 규칙은 서로 다르다.</p></div><ExplainedFormula
          question="run A와 B의 logging 간격이 다르면 어느 두 관측을 견주어야 할까?"
          idea={
            <p>
              비교하려는 token budget에 가장 가까운 관측을 run마다 따로 찾고, 골라낸 두 metric의 차이를 계산한다.
            </p>
          }
          formula={String.raw`k_j(n^*)=\arg\min_k|n_{j,k}-n^*|,\quad \Delta=m_{A,k_A}-m_{B,k_B}`}
          annotatedFormula={String.raw`\begin{aligned}e_{j,k}&=\underbrace{|n_{j,k}-n^*|}_{\text{관측 위치와 목표 budget의 거리}}\\k_j&=\underbrace{\arg\min_k e_{j,k}}_{\text{각 run에서 가장 가까운 관측을 선택}}\\\Delta&=\underbrace{m_{A,k_A}-m_{B,k_B}}_{\text{허용폭 안 관측의 차이 계산}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}e_{j,k}=\underbrace{|n_{j,k}-n^*|}_{\substack{\text{관측 위치와}\\[2pt]\text{목표 budget의 거리}}}\\[9pt]k_j=\underbrace{\arg\min_k e_{j,k}}_{\substack{\text{각 run에서 가장 가까운}\\[2pt]\text{관측을 선택}}}\\[9pt]\Delta=\underbrace{m_{A,k_A}-m_{B,k_B}}_{\text{허용폭 안 관측의 차이 계산}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`|n_{j,k}-n^*|`,
              annotation: [
                "관측 처리량에서 목표량을 빼고 절댓값을 취해",
                "앞뒤 어느 쪽이든 가까운 정도를 거리로 변환",
              ],
            },
            {
              expression: String.raw`\arg\min_k`,
              annotation: [
                "거리 후보 중 최솟값의 index를 골라",
                "logging 간격이 다른 관측을 목표 근처에 정렬",
              ],
            },
            {
              expression: String.raw`m_{A,k_A}-m_{B,k_B}`,
              annotation: [
                "정렬된 두 관측을 빼서",
                "잔여 자원 차이를 보고하며 관측값 차이 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`n^*`,
              name: "Target budget",
              description: "비교하려는 공통 processed-unit 위치.",
            },
            {
              symbol: String.raw`k_j`,
              name: "Aligned observation",
              description:
                "run j에서 target budget에 가장 가까운 관측의 index.",
            },
            {
              symbol: String.raw`\Delta`,
              name: "Aligned difference",
              description: "같은 자원 지점에 맞춘 metric 차이.",
            },
          ]}
          assumptions={[
            "두 run이 target budget 근처까지 실제로 학습됐다.",
            "관측 간격이 너무 벌어지면 비교를 보류하거나 보간 가정을 밝힌다. 보간값은 실제 측정값이 아니다.","거리가 같으면 이른 관측을 고른다는 규칙을 미리 정한다. 하드 자원 상한을 넘은 관측은 비교 집합에서 먼저 뺀다.",
            "evaluation dataset·checkpoint timing·metric reducer가 같다.",
          ]}
          interpretation="목표 100만에서 A 102만과 B 98만은 각각 2만 차이라 허용 3만 안이다. 관측 손실 차이는 0.42−0.39=0.03이고, 이것을 정확히 100만에서의 차이라고 단정하지 않는다."
        /></section>

<section id="standard-wandb-tracking" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 실제 API는 가로축의 이름을 받는다</h2><ShortExplainer spec={LC_WANDB} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            W&B SDK의 고정 버전 0.19.11에서 Run.define_metric은 다른 metric의 이름을 step_metric으로 받는다. 이 필드는 차트의 가로축을 정할 뿐
            토큰 수를 알아서 세어 주지는 않는다.
          </p></div><div id="source-wandb-axis" className="mt-8 scroll-mt-20"><CitationBlock source="wandb v0.19.11 — wandb/sdk/wandb_run.py:L2874–2875" citeKey={1} href="https://github.com/wandb/wandb/blob/2a058902a2425bf79e5add34b30d0e9ea5e39951/wandb/sdk/wandb_run.py#L2860-L2878"><q>step_metric: The name of another metric to serve as the X-axis<br />for this metric in automatically generated charts.</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            step_metric에 processed_tokens를 지정하고 같은 관측에 A의 1,020,000과 B의 980,000을 함께 적으면 loss는 그 토큰 좌표에 놓인다.
            optimizer update 1,020과 245를 가로축에 넣은 그림과는 다르다. 수집 코드가 실제로 센 값과 단위가 맞아야 한다. (가정)
          </p></div></div></section>

<section id="logging-receipt" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 가로축 설정과 평가의 근거를 함께 남긴다</h2><ShortExplainer spec={LC_RECEIPT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 버전의 step_sync는 새 호출에 좌표를 적지 않으면 마지막 값을 끼워 넣을 수 있다. 이전 좌표가 이번 평가의 정확한 위치라는 보장이 저절로 생기지 않으므로, 이 비교에서는 좌표와 손실을 같은 관측에 직접 적는다.</p><p>
            곡선의 점마다 그 점을 만든 모델 상태, 평가 자료, 계산법·배치 정책·장치 기록을 이어 둔다. B의 0.39가 A보다 낮아도 학습률·자료 순서·seed 같은 것이 달랐다면, 토큰 축을 맞춘
            것만으로 배치 크기의 인과 효과가 증명되지는 않는다.
          </p></div><div id="source-wandb-sync" className="mt-8 scroll-mt-20"><CitationBlock source="wandb v0.19.11 — Run.define_metric step_sync field" citeKey={1} href="https://github.com/wandb/wandb/blob/2a058902a2425bf79e5add34b30d0e9ea5e39951/wandb/sdk/wandb_run.py#L2860-L2878"><q><code>step_sync: bool | None = None,</code></q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            가로축 metric을 빠뜨렸을 때 이전 값을 다시 쓰게 하는 옵션의 입력이다. 여기서는 102만과 98만을 각각 직접 적어 남기며, 이 옵션이나 그래프 자체를 학습량의 원장으로
            삼지 않는다.
          </p></div></div></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 과거 상태에서 다시 시작했다면 새 경로로 남긴다</h2><RestartBranchViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>체크포인트가 과거 갱신 시점의 상태라면 복구한 뒤 모델의 진척 좌표가 이전 관측보다 뒤로 갈 수 있다. 새 실행이나 분기로 이어 붙이고, 이미 써 버린 토큰과 시간은 따로 남긴다. 같은 자료를 다시 처리한 비용을 지우거나 원래 관측을 덮어쓰지 않는다.</p><p>하나의 실행 경로에서도 같은 갱신에 평가를 여러 번 할 수 있으니 관측 번호와 모델 진척은 다른 값이다. 패딩을 세는지, 배치를 어떻게 누적하는지, 분산 작업자 사이의 중복 집계를 어떻게 처리하는지 규칙을 고정하고, 보고할 때 목표와 실제 관측의 차이도 함께 적는다.</p></div><ContentBoundary article="learning-curve-tracking" /></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. 곡선의 같은 위치가 같은 뜻인지 확인했을까</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            갱신마다 1,000토큰과 4,000토큰이라면 100만토큰까지 각각 몇 번 갱신했을까? (답: 3절)
          </p><p>
            목표 100만에서 A 102만과 B 98만을 견준 0.03은 토큰 수가 정확히 같을 때의 손실 차이일까? (답: 8절)
          </p><p>오래된 체크포인트에서 다시 시작한 실행을 원래의 증가 곡선에 덮어써도 될까? (답: 11절)</p></div></section></div>; }
