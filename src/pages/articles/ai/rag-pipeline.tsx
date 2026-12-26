import Overview from "./rag-pipeline/Overview";
import Chunking from "./rag-pipeline/Chunking";
import Embedding from "./rag-pipeline/Embedding";
import { Link } from "react-router-dom";
import Generation from "./rag-pipeline/Generation";
import Eval from "./rag-pipeline/Eval";
import { RagPipelineReturn } from "./rag-pipeline/RagPipelineLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RETRIEVAL_SHORT } from "./rag-pipeline/viz/retrieval.shorts";

export default function RagPipelineArticle() {
  return (
    <div className="space-y-12">
      <Overview />
      <Chunking />
      <Embedding />
      <section id="retrieval" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">후보 선택</h2>
      <ShortExplainer spec={RETRIEVAL_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            여기서는 검색 단계가 무엇을 받아 무엇을 넘기는지만 전체 경로에 잇는다. BM25·HNSW·RRF·cross-encoder가 후보를 만들고 줄이는 속사정은 별도 글에서 요청 하나를 따라가며 본다.
          </p>
          <p>
            <Link to="/cs/ai/retrieval-ranking-funnel">
              Retrieval ranking funnel 글로 이동 →
            </Link>
          </p>
        </div>
      </section>
      <Generation />
      <Eval />
      <RagPipelineReturn />
    </div>
  );
}
