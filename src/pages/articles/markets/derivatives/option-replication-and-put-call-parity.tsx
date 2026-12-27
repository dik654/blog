import ShortExplainer from "@/components/viz/ShortExplainer";
import { COPY_OVERVI, COPY_PICTUR, COPY_NEED, COPY_SOURCE, COPY_COMPAR, COPY_LIMITS } from "./option-replication-and-put-call-parity/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { replicationData } from "./derivative-data";
import ArbitrageCashflowViz from "./option-replication-and-put-call-parity/viz/ArbitrageCashflowViz";
import BackwardTreeViz from "./option-replication-and-put-call-parity/viz/BackwardTreeViz";
import PutCallParityViz from "./option-replication-and-put-call-parity/viz/PutCallParityViz";
import ReplicationMatchViz from "./option-replication-and-put-call-parity/viz/ReplicationMatchViz";

export default function OptionReplicationArticle() {
  return (
    <DerivativeDeepArticle
      data={replicationData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={COPY_OVERVI} /> },
        "black-box": { 0: <ReplicationMatchViz /> },
        "case": { 0: <ArbitrageCashflowViz /> },
        "picture": { 0: <ShortExplainer spec={COPY_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={COPY_NEED} /> },
        "names": { 0: <PutCallParityViz /> },
        "mechanism": { 0: <BackwardTreeViz /> },
        "source": { 0: <ShortExplainer spec={COPY_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={COPY_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={COPY_LIMITS} /> },
      }}
    />
  );
}
