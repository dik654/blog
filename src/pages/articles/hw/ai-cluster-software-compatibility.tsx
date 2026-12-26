import ShortExplainer from "@/components/viz/ShortExplainer";
import CloudCertificationArticle from "../cloud/CloudCertificationArticle";
import CompatibilityExecutionMap from "../cloud/CompatibilityExecutionMap";
import { softwareCompatibilityData } from "./ai-infrastructure-study/data";
import OfedLineageViz from "./ai-cluster-software-compatibility/viz/OfedLineageViz";
import ReleaseSnapshotViz from "./ai-cluster-software-compatibility/viz/ReleaseSnapshotViz";
import { COMPAT_COUNT_SHORT } from "./ai-cluster-software-compatibility/viz/count.shorts";
import { COMPAT_HOST_SHORT } from "./ai-cluster-software-compatibility/viz/host.shorts";
import { COMPAT_LAYER_SHORT } from "./ai-cluster-software-compatibility/viz/layer.shorts";
import { COMPAT_LEDGER_SHORT } from "./ai-cluster-software-compatibility/viz/ledger.shorts";
import { COMPAT_LIMIT_SHORT } from "./ai-cluster-software-compatibility/viz/limit.shorts";
import { COMPAT_NAMES_SHORT } from "./ai-cluster-software-compatibility/viz/names.shorts";
import { COMPAT_PROFILE_SHORT } from "./ai-cluster-software-compatibility/viz/profile.shorts";
import { COMPAT_STOP_SHORT } from "./ai-cluster-software-compatibility/viz/stop.shorts";

// 실행 경로 지도는 black-box 절 머리에 두려고 공용 렌더러의 자리(문단 뒤)에서 빼서 sectionLead로 넘긴다.
const { compatibilityMap, ...data } = softwareCompatibilityData;

export default function SoftwareCompatibilityArticle() {
  return (
    <CloudCertificationArticle
      data={data}
      sectionLead={{
        overview: <ShortExplainer spec={COMPAT_STOP_SHORT} />,
        "black-box": compatibilityMap ? <CompatibilityExecutionMap data={compatibilityMap} /> : null,
        case: <ShortExplainer spec={COMPAT_COUNT_SHORT} />,
        picture: <ShortExplainer spec={COMPAT_LAYER_SHORT} />,
        need: <ShortExplainer spec={COMPAT_HOST_SHORT} />,
        names: <ShortExplainer spec={COMPAT_NAMES_SHORT} />,
        mechanism: <ShortExplainer spec={COMPAT_LEDGER_SHORT} />,
        comparison: <ShortExplainer spec={COMPAT_PROFILE_SHORT} />,
        limits: <ShortExplainer spec={COMPAT_LIMIT_SHORT} />,
      }}
      paragraphLead={{
        names: { 2: <OfedLineageViz /> },
        source: { 0: <ReleaseSnapshotViz /> },
      }}
    />
  );
}
