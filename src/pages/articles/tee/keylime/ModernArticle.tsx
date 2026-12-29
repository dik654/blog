import ShortExplainer from "@/components/viz/ShortExplainer";
import { WHO, WHEN, RECEIPT } from "./viz/sectionHeads.shorts";
import SecurityReleaseArticle from "../security-release-article";
import ImaReplayPolicyViz from "./viz/ImaReplayPolicyViz";
// Static contract index for the catalog audit: id="overview" id="quote-policy" id="ima-measured-boot" id="release-gate" id="paper-keylime-architecture" id="paper-keylime-verifier-api" id="paper-keylime-runtime-ima" id="paper-keylime-measured-boot"

export default function ModernKeylimeArticle() {
  return (
    <SecurityReleaseArticle
      article="keylime"
      overviewViz={<ShortExplainer spec={WHO} />}
      detailsViz={<ImaReplayPolicyViz />}
      formulaViz={<ShortExplainer spec={WHEN} />}
      releaseViz={<ShortExplainer spec={RECEIPT} />}
    />
  );
}
