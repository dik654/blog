import { CitationBlock } from "@/components/ui/citation";
import ContentBoundary from "@/components/articles/content-boundary";
import EdaCaseViz from "./viz/EdaCaseViz";
import GroupSplitViz from "./viz/GroupSplitViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        EDA는 그래프를 많이 그리는 단계가 아니라 데이터 가정을 검증하는 단계다
      </h2>
      <div className="not-prose my-8"><EdaCaseViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          고정 예제는 배송 1,000건이다. 한 행은 주문 한 건이고 target은 배송이 끝난 뒤 계산한 지연 시간이며, 같은 고객의 반복 주문과 날짜를 보존해 split한다. 센서 값 100건이 비었다면 전체 결측률은 10%지만, 특정 장비 200건 중 80건이 비었다면 그 slice의 결측률은 40%다. 전체 평균 하나가 이런 구조를 숨기기 때문에 뒤의 단계마다 다시 모집단과 slice로 돌아간다.
        </p>
        <h3>세 가지를 먼저 짐작해 보기</h3>
        <ol>
          <li>전체 결측률이 10%이면 특정 장비 slice도 약 10%일까?</li>
          <li>같은 고객의 반복 주문을 random row split하면 고객 정보 누출을 막을 수 있을까?</li>
          <li>장비 slice의 결측률이 40%라면 그 행을 바로 지우거나 평균으로 채워도 될까?</li>
        </ol>
      </div>
      <div className="not-prose my-8"><GroupSplitViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          세 답은 모두 <strong>아니요</strong>다. 전체 평균은 slice 집중을 숨길 수 있고, 반복 entity는 group boundary를 지켜야 한다. 결측은 삭제 규칙이 아니라 수집 원인과 target 관계를 조사하라는 신호다.
        </p>
      </div>
      <ContentBoundary article="eda-workflow" />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          데이터를 처음 받으면 행 수와 평균보다 먼저 한 행이 무엇을 뜻하는지, target이 언제 생겼는지, 같은 대상이 여러 행에 반복되는지부터 확인해야 한다. 이 정의가 틀리면 뒤의 분포와 상관관계도 잘못 읽힌다.
        </p>
        <p>
          EDA는 schema와 품질, target·split, 단변량 분포, 피처 관계, 결측 패턴을 차례로 확인한 뒤 모델링 가설로 잇는다. 시각화는 이상값과 구조를 찾는 도구일 뿐 그 자체가 결론은 아니다.
        </p>
        <p>
          이어지는 절에서는 분포, 상관관계, 결측 패턴, 가설을 차례로 본다. 발견마다 데이터 slice와 재현 가능한 집계 코드를 남겨야 나중에 모델 성능 변화와 다시 연결할 수 있다.
        </p>
      </div>

      <div id="paper-nist-eda" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">근거 읽기 · NIST/SEMATECH EDA handbook</p>
        <CitationBlock source="NIST/SEMATECH e-Handbook — Exploratory Data Analysis" citeKey={1} type="paper" href="https://www.itl.nist.gov/div898/handbook/eda/eda.htm">
          <div className="space-y-2 font-sans text-sm leading-6">
            <p><strong>문제:</strong> Data에 맞는 model을 고르기 전에 structure·outlier·가정과 적합성을 체계적으로 살펴야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Graphical·quantitative technique로 distribution, model assumptions, anomaly를 탐색하는 공개 handbook이다.</p>
            <p><strong>전제·조건:</strong> Handbook의 통계 model·measurement 맥락이며 기법마다 sample·independence 가정을 따로 확인해야 한다.</p>
            <p><strong>근거 범위:</strong> EDA를 chart collection이 아니라 가정과 data-generating process를 조사하는 단계로 보는 근거다.</p>
            <p><strong>비주장:</strong> Handbook의 plot 하나가 causal conclusion, production split 적합성이나 preprocessing 우위를 보장한다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div id="paper-sklearn-pitfalls" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">공식 문서 읽기 · scikit-learn common pitfalls</p>
        <CitationBlock source="scikit-learn — Common pitfalls and recommended practices" citeKey={2} type="paper" href="https://scikit-learn.org/stable/common_pitfalls.html">
          <div className="space-y-2 font-sans text-sm leading-6">
            <p><strong>문제:</strong> Preprocessing을 split 밖에서 fit하거나 train·test에 다르게 적용하면 leakage와 inconsistent transform이 생긴다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Pipeline과 train-only fitting으로 transform 경계를 지키는 공식 예제다.</p>
            <p><strong>전제·조건:</strong> 확인한 scikit-learn release의 estimator·Pipeline API와 예제 data 조건이다.</p>
            <p><strong>근거 범위:</strong> Imputer·scaler·feature selection statistic을 training fold에서만 추정하는 경계를 뒷받침한다.</p>
            <p><strong>비주장:</strong> Pipeline을 쓴다고 entity·time leakage와 target availability 문제가 저절로 풀린다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>
    </section>
  );
}
