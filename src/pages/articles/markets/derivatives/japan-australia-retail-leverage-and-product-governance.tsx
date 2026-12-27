import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEV_OVERVI, LEV_BLACK, LEV_PICTUR, LEV_NEED, LEV_NAMES, LEV_MECHAN, LEV_SOURCE, LEV_COMPAR, LEV_LIMITS } from "./japan-australia-retail-leverage-and-product-governance/viz/sectionHeads.shorts";
import DerivativeDeepArticle from "./DerivativeDeepArticle";
import { japanAustraliaLeverageData } from "./derivative-jurisdiction-data";
import ExposureLossViz from "./japan-australia-retail-leverage-and-product-governance/viz/ExposureLossViz";

export default function JapanAustraliaRetailLeverageArticle() {
  return (
    <DerivativeDeepArticle
      data={japanAustraliaLeverageData}
      vizBefore={{
        "overview": { 0: <ShortExplainer spec={LEV_OVERVI} /> },
        "black-box": { 0: <ShortExplainer spec={LEV_BLACK} /> },
        "case": { 0: <ExposureLossViz /> },
        "picture": { 0: <ShortExplainer spec={LEV_PICTUR} /> },
        "need": { 0: <ShortExplainer spec={LEV_NEED} /> },
        "names": { 0: <ShortExplainer spec={LEV_NAMES} /> },
        "mechanism": { 0: <ShortExplainer spec={LEV_MECHAN} /> },
        "source": { 0: <ShortExplainer spec={LEV_SOURCE} /> },
        "comparison": { 0: <ShortExplainer spec={LEV_COMPAR} /> },
        "limits": { 0: <ShortExplainer spec={LEV_LIMITS} /> },
      }}
    />
  );
}
