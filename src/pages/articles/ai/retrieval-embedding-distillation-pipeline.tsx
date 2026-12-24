import Ablation from "./retrieval-embedding-distillation-pipeline/Ablation";
import DataBoundary from "./retrieval-embedding-distillation-pipeline/DataBoundary";
import Distillation from "./retrieval-embedding-distillation-pipeline/Distillation";
import Evaluation from "./retrieval-embedding-distillation-pipeline/Evaluation";
import HardNegatives from "./retrieval-embedding-distillation-pipeline/HardNegatives";
import Overview from "./retrieval-embedding-distillation-pipeline/Overview";
import QueryGeneration from "./retrieval-embedding-distillation-pipeline/QueryGeneration";
import { EmbeddingMapReturn } from "./sentence-embeddings/EmbeddingPathLocator";

export default function RetrievalEmbeddingDistillationPipelineArticle() {
  return (
    <div className="space-y-12">
      <Overview />
      <DataBoundary />
      <QueryGeneration />
      <HardNegatives />
      <Distillation />
      <Ablation />
      <Evaluation />
      <EmbeddingMapReturn current="retrieval-pipeline" />
    </div>
  );
}
