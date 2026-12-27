import ShortExplainer from "@/components/viz/ShortExplainer";
import { CFD_OVERVI, CFD_BLACK, CFD_CASE, CFD_NEED, CFD_NAMES, CFD_MECHAN, CFD_SOURCE, CFD_COMPAR, CFD_LIMITS } from "./eu-uk-cfd-appropriateness-leverage-and-negative-balance/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { euUkCfdData } from "./derivative-jurisdiction-data";
import LeverageCloseoutViz from "./eu-uk-cfd-appropriateness-leverage-and-negative-balance/viz/LeverageCloseoutViz";

export default function EuUkCfdProtectionArticle() {
  return (
    <DerivativeDeepArticle
      data={euUkCfdData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={CFD_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={CFD_BLACK} /> },
        "case": { 0: <ShortExplainer spec={CFD_CASE} /> },
        "picture": { 0: <LeverageCloseoutViz /> },
        "need": { 0: <ShortExplainer spec={CFD_NEED} /> },
        "names": { 0: <ShortExplainer spec={CFD_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={CFD_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={CFD_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={CFD_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={CFD_LIMITS} /> },
      }}
    />
  );
}
