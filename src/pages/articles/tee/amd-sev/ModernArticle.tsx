import ShortExplainer from "@/components/viz/ShortExplainer";
import { LAYERS, TABLES, RESUME } from "./viz/sectionHeads.shorts";
import VendorTeeArticle from "../vendor-tee-article";
import ReportAppraisalViz from "./viz/ReportAppraisalViz";
import RmpOwnershipCheckViz from "./viz/RmpOwnershipCheckViz";
import SharedPrivateCommitViz from "./viz/SharedPrivateCommitViz";

export default function ModernAmdSevArticle() {
  const sections = {
    overviewViz: <ShortExplainer spec={LAYERS} />,
    architectureViz: <ShortExplainer spec={TABLES} />,
    releaseViz: <ShortExplainer spec={RESUME} />,
  };
  return (
    <VendorTeeArticle
      vendor="amd-sev"
      {...sections}
      lifecycleViz={<RmpOwnershipCheckViz />}
      commitViz={<SharedPrivateCommitViz />}
      measurementViz={<ReportAppraisalViz />}
    />
  );
}
