import ExplainedFormula from "@/components/ui/explained-formula";
import NdcgViz from "./viz/NdcgViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RD_SLICE } from "./viz/sections.shorts";

const slices = [
  ["언어·도메인", "한국어/영어, 법률/의료/금융/과학/코드 등"],
  ["query style", "factoid, 분석형, 리뷰형, code retrieval"],
  ["문서 길이", "짧은 passage부터 long document bucket"],
  ["answer position", "앞·중간·뒤 및 근거가 여러 곳인 문서"],
  ["mapping", "1:1, 1:N, N:1과 positive 수 bucket"],
] as const;

export default function Evaluation() {
  return (
    <section id="evaluation" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Robustness slice
      </h2>
      <ShortExplainer spec={RD_SLICE} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          NDCG@10은 상위 10개 결과의 relevance와 순서를 반영하며 1에 가까울수록
          좋다. 하지만 전체 평균 하나만 보면 특정 언어·짧은 문서가 개선을
          독점해도 알 수 없다. 그래서 평가 artifact에는 종합 점수와 다음 slice를
          함께 저장한다.
        </p>
        <ExplainedFormula
          question="관련 문서를 상위에 놓았는지 query마다 어떻게 정규화해 비교할까?"
          idea={
            <p>
              Rank가 뒤로 갈수록 relevance gain을 할인해 DCG를 계산한다. 같은 judged 문서를 이상적으로 정렬한 IDCG로 나누면 query별 난이도와
              positive 수 차이가 일부 정규화된다.
            </p>
          }
          formula={String.raw`\mathrm{NDCG}@k=\frac{\sum_{i=1}^{k}\frac{2^{r_i}-1}{\log_2(i+1)}}{\mathrm{IDCG}@k}`}
          annotatedFormula={String.raw`\mathrm{NDCG}@k=\frac{\sum_{i=1}^{k}\frac{\underbrace{2^{r_i}-1}_{\text{relevance gain}}}{\underbrace{\log_2(i+1)}_{\text{순위 할인}}}}{\underbrace{\mathrm{IDCG}@k}_{\text{이상적 정렬의 DCG}}}`}
          operations={[
            { expression: String.raw`2^{r_i}-1`, annotation: ["relevance 등급이 높을수록","gain이 지수적으로 커짐"] },
            { expression: String.raw`\log_2(i+1)`, annotation: ["rank i가 뒤로 갈수록 gain을 할인","1위는 log₂2 = 1이라 그대로"] },
            { expression: String.raw`\mathrm{IDCG}@k`, annotation: ["같은 judged 문서를 이상적으로 정렬한","DCG로 나눠 query마다 0~1로 맞춤","NDCG@10이면 상위 10개 기준"] },
          ]}
          terms={[
            { symbol: "r_i", name: "rank i의 relevance", description: "평가 label이 부여한 i번째 결과의 graded relevance다." },
            { symbol: "k", name: "cutoff", description: "평가에 넣는 상위 결과 수이며 이 글에서는 10이다." },
            { symbol: "\\log_2(i+1)", name: "rank discount", description: "같은 relevance라도 뒤쪽 결과의 기여를 줄인다." },
            { symbol: "\\mathrm{IDCG}@k", name: "ideal DCG", description: "같은 judged 결과를 relevance 내림차순으로 둔, 가능한 최대 DCG다." },
          ]}
          assumptions={[
            "Query별 relevance judgment와 cutoff가 비교 모델 사이에서 같다.",
            "Judgment가 없는 문서를 non-relevant로 취급하는지 따로 명시한다.",
            "전체 평균과 언어·길이·position slice를 함께 보고한다.",
          ]}
          interpretation="NDCG@10이 높으면 judged relevant 문서를 상위에 잘 놓았다는 뜻이다. 관련 문서가 누락된 incomplete judgment나 특정 slice의 실패까지 평균 하나가 보여 주지는 않는다."
        />
        <div className="not-prose my-6">
          <NdcgViz />
        </div>
        <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {slices.map(([name, detail]) => (
            <div key={name} className="rounded-xl border bg-card p-4">
              <strong className="text-sm">{name}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                {detail}
              </p>
            </div>
          ))}
        </div>
        <p className="leading-7">
          공개 benchmark는 비교 가능성을, 배포 분포를 닮은 OOD set은 실제 환경의 변화를
          본다. 둘은 같은 표에 넣더라도 source와 version을 분리한다.
        </p>
        <p className="rounded-xl border-l-4 border-emerald-400 bg-emerald-500/5 p-4 text-sm leading-6">
          <strong>확장 규칙:</strong> 새 언어·도메인은 corpus source → query
          recipe → label graph → mining snapshot → teacher scores → evaluation
          slice를 한 묶음으로 추가한다. 데이터만 늘고 검증 축이 빠지는
          일을 막기 위해서다.
        </p>
      </div>
    </section>
  );
}
