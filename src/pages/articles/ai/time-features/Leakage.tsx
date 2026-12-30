import ExplainedFormula from "@/components/ui/explained-formula";
import LeakageViz from "./viz/LeakageViz";
import PurgeGapViz from "./viz/PurgeGapViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TF_EVAL } from "./viz/section-flows.shorts";

export default function Leakage() {
  return (
    <section id="leakage" className="mb-16 scroll-mt-20" data-teach-level="3">
      <h2 className="mb-6 text-2xl font-bold">
        과거의 forecast origin을 한 칸씩 전진시키는 평가
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={TF_EVAL} />
      </div>

      <div className="not-prose my-8">
        <LeakageViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Random K-fold를 쓰면 미래 row로 학습한 model이 과거 row를 맞히는 일이
          생겨 실제 배포 순서가 재현되지 않는다. Rolling-origin evaluation은 origin
          c₁&lt;c₂&lt;…를 정한 뒤, 각 origin보다 앞에서 available했던 data만
          학습하고 그다음 horizon을 평가한다. Model refit 주기와 feature state
          update 주기도 production에 맞춰야 한다.
        </p>
      </div>

      <div className="not-prose my-8">
        <PurgeGapViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Label horizon이 길거나 entity가 겹치면 train label interval과 validation
          input 시점이 겹칠 수 있다. 이때는 업무 의존성에 따라 gap·purge·group
          boundary를 더한다. 일정 간격을 무조건 비우기 전에, 어떤 information
          path를 끊으려는 것인지부터 적는다.
        </p>
      </div>

      <ExplainedFormula
        question="Rolling-origin fold에서 training과 validation의 시간 방향을 어떻게 고정할까?"
        idea={
          <>
            j번째 origin cⱼ에서는 cutoff보다 충분히 앞선 row만 training에 두고, origin
            부터 horizon H까지의 row를 validation에 둔다. Gap g는 label 확정이나
            겹치는 window가 경계를 넘지 못하게 하는 선택적 간격이다.
          </>
        }
        formula={String.raw`\mathcal D^{(j)}_{\mathrm{train}}=\{r:t_r<c_j-g\},\qquad \mathcal D^{(j)}_{\mathrm{val}}=\{r:c_j\le t_r<c_j+H\}`}
        annotatedFormula={String.raw`\mathcal D^{(j)}_{\mathrm{train}}=\underbrace{\{r:t_r<c_j-g\}}_{\text{gap 앞의 과거 rows}},\qquad \mathcal D^{(j)}_{\mathrm{val}}=\underbrace{\{r:c_j\le t_r<c_j+H\}}_{\text{origin 뒤 H 구간}}`} mobileFormula={String.raw`\begin{gathered}\mathcal D^{(j)}_{\mathrm{train}}=\underbrace{\{r:t_r<c_j-g\}}_{\text{gap 앞의 과거 rows}},\\[8pt]\mathcal D^{(j)}_{\mathrm{val}}\\[8pt]=\underbrace{\{r:c_j\le t_r<c_j+H\}}_{\text{origin 뒤 H 구간}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`\{r:t_r<c_j-g\}`,
            annotation: [
              "origin cⱼ보다 gap g만큼 더 앞선 rows만",
              "training에 넣는다",
              "g는 label 확정·window overlap을 끊는 폭",
            ],
          },
          {
            expression: String.raw`\{r:c_j\le t_r<c_j+H\}`,
            annotation: [
              "origin cⱼ부터 cⱼ+H 직전까지가 평가 구간",
              "다음 fold는 origin을 한 칸 전진시켜",
              "같은 과거→미래 방향을 반복한다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "c_j",
            name: "forecast origin",
            description:
              "j번째 backtest에서 실제 prediction을 내는 것처럼 취급할 cutoff다.",
          },
          {
            symbol: "g",
            name: "gap · purge width",
            description:
              "Training label이나 feature window가 validation 구간과 정보를 공유하지 않도록 비우는 폭이다.",
          },
          {
            symbol: "H",
            name: "validation horizon",
            description: "각 origin에서 평가할 미래 기간 또는 step 수다.",
          },
        ]}
        assumptions={[
          "Row timestamp가 input cutoff인지 label end인지 분명하다.",
          "Gap은 label delay·window overlap·entity dependence에 맞춰 정한다.",
          "Hyperparameter 선택 folds와 마지막 untouched test period를 분리한다.",
        ]}
        interpretation="어느 fold든 방향은 과거에서 미래다. 더 최근 fold의 학습 window를 expanding으로 늘릴지 fixed-width rolling으로 둘지는 regime 가설에 따라 따로 정한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Feature의 실제 정답지는 point-in-time replay</h3>
        <p>
          전체 기간 aggregation, centered rolling, split 이전의 target encoding은
          코드는 간단해도 미래를 섞는다. Feature job을 과거 cutoff로 replay해서
          그때의 source snapshot에서 나와야 할 값과 비교한다. Batch와 online
          path가 같은 cutoff에서 같은 값·missing·freshness를 내는지 보는 golden
          fixture도 유지한다.
        </p>
        <p>
          Score나 importance가 비정상적으로 높으면 누출의 신호일 수 있지만 증거는
          아니다. 어떤 source version이 어느 timestamp 조건을 통과했는지 lineage를
          추적하고, late-arriving event를 넣기 전과 후의 backtest 차이로 원인을
          확인한다.
        </p>
        <div
          id="paper-forecast-evaluation"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">
            논문 읽기 · Out-of-sample forecast evaluation
          </p>
          <p className="mt-2 text-sm font-semibold">
            Out-of-sample Tests of Forecasting Accuracy: an Analysis and Review
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Tashman은 forecast origin·lead time·estimation window를 이동시키는
            out-of-sample evaluation design을 정리했다.
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            여기서 얻을 근거는 실제 예측
            상황에 맞는 origin·horizon·window를 밝히고 그 조건 아래에서 accuracy
            estimate를 해석하라는 것이다. 특정 rolling-origin scheme 하나가 모든
            nonstationary series에 최선이라는 주장은 논문에 없다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://doi.org/10.1016/S0169-2070(00)00065-0"
            target="_blank"
            rel="noreferrer"
          >
            원 논문의 evaluation design과 해석 범위 보기
          </a>
        </div>
      </div>
    </section>
  );
}
