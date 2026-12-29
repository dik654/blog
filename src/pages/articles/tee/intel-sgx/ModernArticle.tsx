import ShortExplainer from "@/components/viz/ShortExplainer";
import { INLET, PAGES, TRIAL } from "./viz/sectionHeads.shorts";
import VendorTeeArticle from "../vendor-tee-article";
import EnclaveCallOrderViz from "./viz/EnclaveCallOrderViz";
import MrenclaveReleaseViz from "./viz/MrenclaveReleaseViz";

export default function ModernIntelSgxArticle() {
  const sections = {
    overviewViz: <ShortExplainer spec={INLET} />,
    architectureViz: <ShortExplainer spec={PAGES} />,
    releaseViz: <ShortExplainer spec={TRIAL} />,
  };
  return (
    <VendorTeeArticle
      vendor="intel-sgx"
      {...sections}
      lifecycleViz={<EnclaveCallOrderViz />}
      measurementViz={<MrenclaveReleaseViz />}
    />
  );
}
