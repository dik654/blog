import ShortExplainer from "@/components/viz/ShortExplainer";
import { READ_REQUEST, CHECK_SIGNING, TRACE_PAYMENT, TEST_RECOVERY } from "./vasp-wallet-security/viz/sectionHeads.shorts";
import VaspOperationsArticle from "./vasp-operations-article";

// Static shared-template anchors: id="overview" id="key-signing-boundary" id="withdrawal-operations" id="wallet-release" id="paper-fsc-vasp-wallet" id="paper-fatf-vasp-wallet"

export default function VaspWalletSecurity() {
  return (
    <VaspOperationsArticle
      article="vasp-wallet-security"
      overviewViz={<ShortExplainer spec={READ_REQUEST} />}
      firstViz={<ShortExplainer spec={CHECK_SIGNING} />}
      secondViz={<ShortExplainer spec={TRACE_PAYMENT} />}
      releaseViz={<ShortExplainer spec={TEST_RECOVERY} />}
    />
  );
}
