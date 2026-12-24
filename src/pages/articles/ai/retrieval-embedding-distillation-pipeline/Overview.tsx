import ContentBoundary from "@/components/articles/content-boundary";
import EmbeddingPathLocator from "../sentence-embeddings/EmbeddingPathLocator";
import PipelineViz from "./viz/PipelineViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <EmbeddingPathLocator current="retrieval-pipeline" />
      <h2 className="mb-6 text-2xl font-bold">
        평균 점수 하나로는 견고한 검색 임베딩을 만들 수 없습니다
      </h2>
      <div className="not-prose mb-8">
        <PipelineViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-sm leading-6 text-muted-foreground">
          그림의 0.86·0.05·0.82·0.76은 positive-aware mining의 경계를 설명하려고
          넣은 설명용 가정값이며 특정 모델이나 논문의 측정값이 아닙니다.
        </p>
        <p className="leading-7">
          이 글이 다루는 목표는 언어·도메인·쿼리 형태·문서 길이가 달라져도 관련
          지식에 닿는 견고한 검색 임베딩입니다. 여기서 견고함은 모든 문제를
          해결했다는 선언이 아니라 배포 환경에서 달라질 조건을 학습과 평가의 같은
          축으로 기록하겠다는 설계 목표입니다.
        </p>
        <ContentBoundary article="retrieval-embedding-distillation-pipeline" />

        <h3 className="mt-6 mb-3 text-xl font-semibold">
          Artifact chain
        </h3>
        <p className="leading-7">
          파이프라인은 한 장의 그림으로 끝나지 않습니다. 각 단계가 다음 단계에
          넘기는 artifact를 고정해야 새 코퍼스, teacher, loss를 추가해도 나머지
          흐름을 따로 검증할 수 있습니다.
        </p>
        <p className="leading-7">
          근거도 단계마다 구분해 읽습니다. 합성 query, hard negative mining,
          지식 증류는 공개 논문이 뒷받침하는 기법이고, 후보 목록 단위의 scalar
          cache와 slice 평가 배치는 이 글이 그 기법들을 이어 붙인 설계입니다.
        </p>
      </div>
    </section>
  );
}
