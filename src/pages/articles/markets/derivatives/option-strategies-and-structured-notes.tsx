import ShortExplainer from "@/components/viz/ShortExplainer";
import { NOTE_OVERVI, NOTE_BLACK, NOTE_PICTUR, NOTE_NEED, NOTE_NAMES, NOTE_SOURCE, NOTE_COMPAR, NOTE_LIMITS } from "./option-strategies-and-structured-notes/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { structuredProductData } from "./derivative-risk-data";
import BarrierPathViz from "./option-strategies-and-structured-notes/viz/BarrierPathViz";
import CallSpreadLegsViz from "./option-strategies-and-structured-notes/viz/CallSpreadLegsViz";
import NoteMaturityViz from "./option-strategies-and-structured-notes/viz/NoteMaturityViz";

export default function StructuredProductArticle() {
  return (
    <DerivativeDeepArticle
      data={structuredProductData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={NOTE_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={NOTE_BLACK} /> },
        "case": { 0: <NoteMaturityViz />, 1: <BarrierPathViz /> },
        "picture": { 0: <ShortExplainer spec={NOTE_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={NOTE_NEED} /> },
        "names": { 0: <ShortExplainer spec={NOTE_NAMES} /> },
        "mechanism": { 0: <CallSpreadLegsViz /> },
        "source": { 0: <ShortExplainer spec={NOTE_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={NOTE_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={NOTE_LIMITS} /> },
      }}
    />
  );
}
