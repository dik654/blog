import ShortExplainer from "@/components/viz/ShortExplainer";
import { OWN, ROLES, BLOCK } from "./viz/sectionHeads.shorts";
import VendorTeeArticle from "../vendor-tee-article";
import GranuleDelegateViz from "./viz/GranuleDelegateViz";
import TokenAppraisalViz from "./viz/TokenAppraisalViz";

export default function ModernArmCcaArticle() {
  const sections = {
    overviewViz: <ShortExplainer spec={OWN} />,
    architectureViz: <ShortExplainer spec={ROLES} />,
    releaseViz: <ShortExplainer spec={BLOCK} />,
  };
  return (
    <VendorTeeArticle
      vendor="arm-cca"
      {...sections}
      lifecycleViz={<GranuleDelegateViz />}
      measurementViz={<TokenAppraisalViz />}
    />
  );
}
